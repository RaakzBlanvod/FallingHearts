const container = document.querySelector('#container');
const button = document.querySelector('#toggle');

if (!container || !button) {
    console.warn('Не найдены #container или #toggle в DOM. Проверьте index.html.');
}

let raining = false;
let intervalId = null;
const EMOJIS = ['❤️','💙','💚','💛','💜','💖'];

const createHeart = () => {
    const heart = document.createElement('span');
    heart.className = 'heart';
    
    const randomEmoji = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
    const left = Math.random() * 100;
    const size = 12 + Math.random() * 20;
    const duration = 3 + Math.random() * 3;
    const drift = -10 + Math.random() * 20;

    heart.style.setProperty('--duration', `${duration}s`);
    heart.style.setProperty('--start-left', `${left}vw`);
    heart.style.setProperty('--drift', `${drift}vw`);
    heart.style.setProperty('--size', `${size}px`);
    heart.textContent = randomEmoji;
    
    container.appendChild(heart);
    
    heart.addEventListener('animationend', (e) => e.animationName === 'fall' && heart.remove());
}

button.addEventListener('click', () => {
    raining = !raining;
    
    if (raining) {
        button.textContent = '💔 Остановить';
        createHeart();
        intervalId = setInterval(createHeart, 1000);
    } else {
        button.textContent = '💖 Запустить';
        clearInterval(intervalId);
    }
});