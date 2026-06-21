const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('eyeReminder', {
  onStartCountdown: (callback) => ipcRenderer.on('start-countdown', (event, data) => callback(data)),
  notifyDone: () => ipcRenderer.send('overlay-done'),
});