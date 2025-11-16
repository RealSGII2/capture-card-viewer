/** @type {HTMLVideoElement} */
const video = document.querySelector('video');

(async () => {
    const source = await navigator.mediaDevices.getUserMedia({
        video: {
            width: { ideal: 1920 },
            height: { ideal: 1080 },
            frameRate: { ideal: 30 },
        },
        audio: {
            noiseSuppression: false,
            echoCancellation: false,
            autoGainControl: false
        },
    });

    video.srcObject = source;
})();
