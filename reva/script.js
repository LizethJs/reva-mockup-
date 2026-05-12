const videoElement = document.getElementById('input_video');
const canvasElement = document.getElementById('output_canvas');
const canvasCtx = canvasElement.getContext('2d');

let clothImg = new Image();
// Carga inicial
clothImg.src = window.location.pathname.includes('pages') ? '../img/ropa1.png' : 'img/ropa1.png';

window.changeCloth = function(file) {
    const path = window.location.pathname.includes('pages') ? '../img/' : 'img/';
    clothImg.src = path + file;
    console.log("RËVA: Cambiando a " + file);
};

const pose = new Pose({
    locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`
});

pose.setOptions({ modelComplexity: 1, smoothLandmarks: true, minDetectionConfidence: 0.5 });

pose.onResults((results) => {
    canvasElement.width = videoElement.videoWidth;
    canvasElement.height = videoElement.videoHeight;
    canvasCtx.save();
    canvasCtx.clearRect(0, 0, canvasElement.width, canvasElement.height);
    
    // Efecto Espejo
    canvasCtx.translate(canvasElement.width, 0);
    canvasCtx.scale(-1, 1);
    
    // Dibujar video
    canvasCtx.drawImage(results.image, 0, 0, canvasElement.width, canvasElement.height);

    if (results.poseLandmarks) {
        const landmarks = results.poseLandmarks;
        const leftS = landmarks[11];
        const rightS = landmarks[12];

        const width = Math.abs(leftS.x - rightS.x) * canvasElement.width * 2.8;
        const height = width * 1.3;
        const midX = ((leftS.x + rightS.x) / 2) * canvasElement.width;
        const midY = ((leftS.y + rightS.y) / 2) * canvasElement.height;

        canvasCtx.globalAlpha = 0.9;
        canvasCtx.drawImage(clothImg, midX - width/2, midY - (height * 0.15), width, height);
    }
    canvasCtx.restore();
});

const camera = new Camera(videoElement, {
    onFrame: async () => { await pose.send({image: videoElement}); },
    width: 1280, height: 720
});
camera.start();