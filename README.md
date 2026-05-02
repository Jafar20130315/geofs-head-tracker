# ✈️ GeoFS Head Tracker

> Control the cockpit camera in [GeoFS](https://www.geo-fs.com) with your head — no extra hardware needed!

![GeoFS](https://img.shields.io/badge/GeoFS-3.9-blue?style=flat-square)
![Tampermonkey](https://img.shields.io/badge/Tampermonkey-Required-orange?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## 🎥 How It Works

This userscript uses your **webcam** and **MediaPipe Face Detection** to track your head position in real time. When you turn your head left or right, the cockpit camera follows — just like a real pilot looking around the cockpit.

No TrackIR. No VR headset. Just your webcam.

---

## ✨ Features

- 🔴 **Zero hardware** — works with any webcam
- 👁️ **Real-time face tracking** via MediaPipe
- 🎯 **Dead zone** in center — camera stays still when your head is steady
- ↔️ **Asymmetric sensitivity** — wider range to the right (pilot sits on the left)
- 🔄 **Smooth interpolation** — no jitter or snapping
- ⌨️ **Toggle on/off** with a single key press

---

## 📦 Installation

1. Install [Tampermonkey](https://www.tampermonkey.net/) for your browser
2. Click **"Create new script"** in Tampermonkey
3. Paste the contents of `geofs-head-tracker.user.js`
4. Save and go to [GeoFS](https://www.geo-fs.com)

---

## 🕹️ Usage

1. Load GeoFS and select any aircraft
2. Switch to **Cockpit view** (press `C`)
3. Press **`Ё`** (or change the key in the script) to toggle head tracking
4. Allow webcam access when prompted
5. Move your head — the camera follows!

> Press `Ё` again to turn off tracking and return to normal camera control.

---

## ⚙️ Configuration

At the top of the script you can tune these settings:

```javascript
const SENSITIVITY_LEFT  = 700;  // Horizontal sensitivity (left)
const SENSITIVITY_RIGHT = 1000; // Horizontal sensitivity (right — wider for cockpit)
const SENSITIVITY_Y     = 150;  // Vertical sensitivity
const SMOOTHING         = 0.08; // 0.1 = smooth, 0.5 = instant
const DEADZONE          = 0.08; // Dead zone size (higher = more stable center)
```

| Setting | Description |
|---|---|
| `SENSITIVITY_LEFT/RIGHT` | How far the camera turns per head movement |
| `SMOOTHING` | Lower = smoother but slower. Higher = faster but may shake |
| `DEADZONE` | How much your head can move before the camera reacts |

---

## 🌐 Browser Support

| Browser | Status |
|---|---|
| Chrome | ✅ Works |
| Edge | ✅ Works |
| Firefox | ⚠️ Tampermonkey required |
| Safari | ❌ Not supported |

---

## 📋 Requirements

- A working **webcam**
- **Tampermonkey** browser extension
- Good **lighting** on your face for best tracking

---

## 💡 Tips

- Sit in front of your webcam so your face is centered
- Good lighting improves tracking significantly
- If camera shakes — increase `DEADZONE` to `0.12`
- If camera is too slow — increase `SMOOTHING` to `0.15`
- Works best in **cockpit view** (mode 1 in GeoFS)

---

## 🛠️ How It's Built

- **[MediaPipe Face Detection](https://google.github.io/mediapipe/solutions/face_detection)** — real-time face bounding box
- **[Cesium.js](https://cesium.com/)** — GeoFS uses Cesium for 3D rendering; we hook into `geofs.camera.update` to apply head rotation
- **Tampermonkey** — userscript manager to inject the code into GeoFS

---

## 📄 License

MIT — free to use, modify and share.

---

*Made with ❤️ for the GeoFS community. First head tracking userscript for GeoFS!*
