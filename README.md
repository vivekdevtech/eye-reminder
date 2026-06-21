# 🎯 Operation 20-20-20

A military-themed desktop eye-care reminder app built with **Electron**.

Every 20 minutes, your "Field Agent" is deployed for a 20-second mission — look at something 20 feet away to rest your eyes, following the doctor-recommended **20-20-20 rule**.

![Eye Break Protocol](screenshots/active-duty.png)
![Agent Down](screenshots/agent-down.png)

## 💡 Why I built this

My eye doctor recommended the 20-20-20 rule (every 20 min, look 20 feet away for 20 sec) to reduce digital eye strain. I kept forgetting to follow it — so instead of relying on memory, I built a system-wide reminder that works no matter what app I'm using (VS Code, browser, VLC, WhatsApp, Telegram, etc.).

I also play games sometimes, so I added a global hotkey to pause/resume the reminder without closing the app.

## ✨ Features

- 🖥️ **System-wide overlay** — works across every app, not tied to a browser extension
- ⏱️ **20 min / 20 sec cycle** — fullscreen reminder with a clean countdown
- ⌨️ **Global hotkey** (`Ctrl+Alt+P`) — pause before gaming, resume after
- 🎮 **Military HUD theme** — "Agent Down / Press F to Pay Respects" easter egg
- 🛰️ **System tray icon** — runs quietly in the background

## 🛠️ Tech Stack

- [Electron](https://www.electronjs.org/) — desktop app framework
- HTML / CSS / JavaScript — overlay UI
- [electron-builder](https://www.electron.build/) — packaging into a standalone `.exe`

## 🚀 Getting Started

### Run from source
```bash
git clone https://github.com/vivekdevtech/eye-reminder.git
cd eye-reminder
npm install
npm start
```

### Build your own `.exe`
```bash
npm run build
```
The packaged app will be in the `dist/` folder.

## ⚙️ Customize

Open `main.js` and tweak these constants at the top:
```js
const INTERVAL_SECONDS = 20 * 60; // time between reminders
const LOOK_DURATION = 20;         // seconds of eye-rest countdown
const NOTICE_DELAY = 3;           // "get ready" buffer before countdown
const HOTKEY = 'Control+Alt+P';   // pause/resume hotkey
```

## 📂 Project Structure
## 📜 License

Free to use and modify.

---

Built while learning full-stack development — Second Electron project! 🙌