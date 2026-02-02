// Hide the default cursor
document.body.style.cursor = 'none';

// Select the cursor element and the audio element
const cursor = document.createElement('div');
cursor.id = 'customCursor';
cursor.textContent = '卍';
document.body.appendChild(cursor);

const clickSound = document.createElement('audio');
clickSound.id = 'clickSound';
clickSound.src = 'https://res.cloudinary.com/dylwzjra2/video/upload/ScreenRecording_02-01-2026_17-40-49_1_xsycm3.mp3';
clickSound.preload = 'auto';
document.body.appendChild(clickSound);

// Apply styles to the cursor element
Object.assign(cursor.style, {
  position: 'fixed',
  top: '0px',
  left: '0px',
  fontSize: '32px',
  pointerEvents: 'none',
  zIndex: 999999,
  userSelect: 'none',
  transformOrigin: 'center',
  animation: 'rainbowFlash 4s linear infinite, spin 2s linear infinite',
});

// Add CSS animations to the document
const styleSheet = document.createElement('style');
styleSheet.textContent = `
@keyframes rainbowFlash {
  0% { color: red; text-shadow: 0 0 10px red; }
  5% { color: #FF7F00; text-shadow: 0 0 10px #FF7F00; }
  10% { color: yellow; text-shadow: 0 0 10px yellow; }
  15% { color: #7FFF00; text-shadow: 0 0 10px #7FFF00; }
  20% { color: green; text-shadow: 0 0 10px green; }
  25% { color: #00FF7F; text-shadow: 0 0 10px #00FF7F; }
  30% { color: cyan; text-shadow: 0 0 10px cyan; }
  35% { color: #007FFF; text-shadow: 0 0 10px #007FFF; }
  40% { color: blue; text-shadow: 0 0 10px blue; }
  45% { color: #8A2BE2; text-shadow: 0 0 10px #8A2BE2; }
  50% { color: violet; text-shadow: 0 0 10px violet; }
  55% { color: #FF1493; text-shadow: 0 0 10px #FF1493; }
  60% { color: pink; text-shadow: 0 0 10px pink; }
  65% { color: #FF69B4; text-shadow: 0 0 10px #FF69B4; }
  70% { color: #FF4500; text-shadow: 0 0 10px #FF4500; }
  75% { color: coral; text-shadow: 0 0 10px coral; }
  80% { color: #ADFF2F; text-shadow: 0 0 10px #ADFF2F; }
  85% { color: lime; text-shadow: 0 0 10px lime; }
  90% { color: #FFA500; text-shadow: 0 0 10px #FFA500; }
  95% { color: gold; text-shadow: 0 0 10px gold; }
  100% { color: red; text-shadow: 0 0 10px red; }
}
@keyframes spin {
  from { transform: translate(-50%, -50%) rotate(0deg); }
  to { transform: translate(-50%, -50%) rotate(360deg); }
}
`;
document.head.appendChild(styleSheet);

// Track mouse position
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

// Play sound on click
document.addEventListener('click', () => {
  clickSound.currentTime = 0;
  clickSound.play();
});

// Animate cursor to follow mouse
function animate() {
  cursor.style.top = mouseY + 'px';
  cursor.style.left = mouseX + 'px';
  cursor.style.transform = `translate(-50%, -50%)`;
  requestAnimationFrame(animate);
}
animate();
