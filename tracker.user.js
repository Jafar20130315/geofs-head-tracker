// ==UserScript==
// @name         GeoFS Head Tracker v13
// @namespace    http://tampermonkey.net/
// @version      13.0
// @description  Head tracking для GeoFS 3.9 — клавиша Ё
// @match        https://www.geo-fs.com/geofs.php*
// @require      https://cdn.jsdelivr.net/npm/@mediapipe/camera_utils/camera_utils.js
// @require      https://cdn.jsdelivr.net/npm/@mediapipe/face_detection/face_detection.js
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const SENSITIVITY_LEFT  = 600;  // влево (пилот уже смотрит чуть влево)
    const SENSITIVITY_RIGHT = 900;  // вправо — больше чтобы дотянуться
    const SENSITIVITY_Y     = 200;
    const SMOOTHING         = 0.1;

    let trackingEnabled = false;
    let targetX = 0, targetY = 0;
    let currentX = 0, currentY = 0;
    let lastValidX = 0, lastValidY = 0; // держим последнюю позицию

    const videoElement = document.createElement('video');
    videoElement.style.display = 'none';
    document.body.appendChild(videoElement);

    const faceDetection = new FaceDetection({
        locateFile: (f) => `https://cdn.jsdelivr.net/npm/@mediapipe/face_detection/${f}`
    });
    faceDetection.setOptions({ model: 'short', minDetectionConfidence: 0.5 });

    faceDetection.onResults((results) => {
        if (!trackingEnabled) return;

        if (results.detections.length > 0) {
            const face = results.detections[0].boundingBox;
            const dx = face.xCenter - 0.5;
            const dy = face.yCenter - 0.5;

            // Разная чувствительность влево и вправо
            const sensX = dx < 0 ? SENSITIVITY_LEFT : SENSITIVITY_RIGHT;

            lastValidX = Math.max(-180, Math.min(180, -dx * sensX));
            lastValidY = Math.max(-90,  Math.min(90,  -dy * SENSITIVITY_Y));
        }
        // Если лицо не видно — держим lastValidX/Y (не сбрасываем в 0!)
        targetX = lastValidX;
        targetY = lastValidY;
    });

    const cam = new Camera(videoElement, {
        onFrame: async () => {
            if (trackingEnabled) await faceDetection.send({ image: videoElement });
        },
        width: 320, height: 240
    });

    function patchCamera() {
        const orig = geofs.camera.update.bind(geofs.camera);

        geofs.camera.update = function (...args) {
            orig(...args);

            if (!trackingEnabled || this.currentMode !== 1) return;

            currentX += (targetX - currentX) * SMOOTHING;
            currentY += (targetY - currentY) * SMOOTHING;

            const cesiumCam = geofs.api.viewer.camera;
            cesiumCam.setView({
                destination: cesiumCam.position.clone(),
                orientation: {
                    heading: cesiumCam.heading + (currentX * Math.PI / 180),
                    pitch:   cesiumCam.pitch   + (currentY * Math.PI / 180),
                    roll:    cesiumCam.roll
                }
            });
        };

        console.log("✈️ Head Tracker v13 готов. Нажми Ё.");
    }

    const initInterval = setInterval(() => {
        if (window.geofs && geofs.camera && geofs.api &&
            typeof geofs.camera.update === 'function' &&
            geofs.api.viewer && geofs.api.viewer.camera) {
            clearInterval(initInterval);
            patchCamera();
        }
    }, 1000);

    window.addEventListener('keydown', (e) => {
        if (e.key === 'ё' || e.key === 'Ё') {
            trackingEnabled = !trackingEnabled;
            currentX = 0; currentY = 0;
            targetX  = 0; targetY  = 0;
            lastValidX = 0; lastValidY = 0;

            if (trackingEnabled) {
                cam.start();
                console.log("HEAD TRACKING: ON");
                if (geofs.api?.watermark) geofs.api.watermark.print("HEAD TRACKING: ON");
            } else {
                cam.stop();
                console.log("HEAD TRACKING: OFF");
                if (geofs.api?.watermark) geofs.api.watermark.print("HEAD TRACKING: OFF");
            }
        }
    });

})();
