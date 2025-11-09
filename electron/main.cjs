const { app, BrowserWindow } = require('electron')
const path = require('path')
const net = require('net')
const fs = require('fs')

const DEV_HOST = 'localhost'
const DEV_PORT = 5173
const DEV_URL = `http://${DEV_HOST}:${DEV_PORT}`
const INDEX_HTML = path.join(__dirname, '..', 'dist', 'index.html')

function createWindow(urlOrPath){
    const win = new BrowserWindow({
        width: 256,
        height: 512,
        webPreferences: {
            contextIsolation: true,
            nodeIntegration: false,
        }
    })
    if (String(urlOrPath).startsWith('http')) {
        win.loadURL(urlOrPath)
    } else {
        win.loadFile(urlOrPath)
    }
}

function waitForServer(host = DEV_HOST, port = DEV_PORT, retries = 80, delayMs = 100) {
    return new Promise((resolve, reject) => {
        let attempts = 0
        const tryConnect = () => {
            const socket = net.connect({ host, port }, () => {
                socket.destroy()
                resolve()
            })
            socket.on('error', () => {
                socket.destroy()
                attempts++
                if (attempts >= retries) {
                    reject(new Error('Server did not appear'))
                } else {
                    setTimeout(tryConnect, delayMs)
                }
            })
        }
        tryConnect()
    })
}

app.whenReady().then(async () => {
    if (fs.existsSync(INDEX_HTML)) {
        createWindow(INDEX_HTML)
    } else {
        try {
            await waitForServer()
            createWindow(DEV_URL)
        } catch (err) {
            createWindow(DEV_URL)
        }
    }

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow(fs.existsSync(INDEX_HTML) ? INDEX_HTML : DEV_URL)
        }
    })
})

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit()
})