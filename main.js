const { app, BrowserWindow, Tray, Menu, globalShortcut, nativeImage } = require('electron');
const path = require('path');

// ---- Settings ----
const INTERVAL_SECONDS = 20 * 60; // 20 minutes between reminders
const LOOK_DURATION = 20;         // seconds of actual eye-rest countdown
const NOTICE_DELAY = 3;           // seconds of "get ready" before countdown starts
const HOTKEY = 'Control+Alt+P';   // pause / resume (use this before gaming)

let tray = null;
let overlayWindow = null;
let secondsElapsed = 0;
let paused = false;
let tickInterval = null;

function createTray() {
  console.log('STEP 1: createTray() function started');
  const iconPath = path.join(__dirname, 'icon.png');
  console.log('STEP 2: icon path is', iconPath);
  const icon = nativeImage.createFromPath(iconPath).resize({ width: 16, height: 16 });
  console.log('STEP 3: icon loaded, isEmpty =', icon.isEmpty());
  tray = new Tray(icon);
  console.log('STEP 4: tray object created successfully');
  updateTrayMenu();
  console.log('STEP 5: tray menu set, createTray() finished');
}

function updateTrayMenu() {
  const status = paused ? 'STANDBY' : 'PATROLLING';
  tray.setToolTip(`OPERATION 20-20-20 :: HQ STATUS - ${status}`);
  const menu = Menu.buildFromTemplate([
    { label: `HQ Status: ${status}`, enabled: false },
    { label: 'Pause / Resume Mission (Ctrl+Alt+P)', click: togglePause },
    { type: 'separator' },
    { label: 'Abort Operation', click: () => app.quit() },
  ]);
  tray.setContextMenu(menu);
}

function togglePause() {
  paused = !paused;
  updateTrayMenu();
}

function startTimerLoop() {
  tickInterval = setInterval(() => {
    if (paused) return;
    secondsElapsed += 1;
    if (secondsElapsed >= INTERVAL_SECONDS) {
      secondsElapsed = 0;
      showOverlay();
    }
  }, 1000);
}

function showOverlay() {
  if (overlayWindow) return; // already showing

  overlayWindow = new BrowserWindow({
    fullscreen: true,
    alwaysOnTop: true,
    frame: false,
    skipTaskbar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
    },
  });

  overlayWindow.loadFile('overlay.html');

  overlayWindow.webContents.on('did-finish-load', () => {
    overlayWindow.webContents.send('start-countdown', {
      noticeDelay: NOTICE_DELAY,
      lookDuration: LOOK_DURATION,
    });
  });

  overlayWindow.on('closed', () => {
    overlayWindow = null;
  });
}

function closeOverlay() {
  if (overlayWindow) {
    overlayWindow.close();
  }
}

app.whenReady().then(() => {
  createTray();

  globalShortcut.register(HOTKEY, togglePause);

  startTimerLoop();

  // Listen for the overlay telling us it's done (ESC or countdown finished)
  const { ipcMain } = require('electron');
  ipcMain.on('overlay-done', closeOverlay);
});

app.on('window-all-closed', (e) => {
  e.preventDefault(); // keep running in tray even with no windows open
});

app.on('will-quit', () => {
  globalShortcut.unregisterAll();
});