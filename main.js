// main.js
const { app, BrowserWindow } = require("electron");

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    icon: "assets/icon.png",
    resizable: true,
    movable: true,
    fullscreen: false,   // 👈 cámbialo a true si quieres arranque fullscreen
    fullscreenable: true,
    title: "WAI",
    frame: true,
    transparent: false,  // 👈 mejor false si usas fullscreen
    alwaysOnTop: false,
    kiosk: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
      devTools: !app.isPackaged // solo en dev
    },
  });

  mainWindow.loadURL("https://wai-app.vercel.app");

  mainWindow.on("closed", () => {
    mainWindow = null;
  });
}

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

app.on("activate", () => {
  if (mainWindow === null) createWindow();
});
