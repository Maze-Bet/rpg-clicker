// Игровые переменные
let coins = 0;
let coinsPerClick = 1;
let autoClickRate = 0;
let upgrades = {
    dogs: { count: 0, effect: 1, cost: 10 },
    cats: { count: 0, effect: 5, cost: 100 },
    birds: { count: 0, effect: 10, cost: 500 },
    robots: { count: 0, effect: 1, cost: 200 }
};

// DOM элементы
const coinsDisplay = document.getElementById('coins');
const speedDisplay = document.getElementById('speed');
const clickArea = document.getElementById('clickArea');
const dogeImg = document.getElementById('dogeImg');

// Обработчик клика по изображению Doge
clickArea.addEventListener('click', function(e) {
    // Основной клик
    coins += coinsPerClick;
    updateDisplay();
    
    // Анимация при клике
    animateClick(e);
});

// Функция анимации при клике
function animateClick(e) {
    const rect = clickArea.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const clickEffect = document.createElement('div');
    clickEffect.textContent = '+' + coinsPerClick;
    clickEffect.style.position = 'absolute';
    clickEffect.style.left = x + 'px';
    clickEffect.style.top = y + 'px';
    clickEffect.style.color = '#ff6600';
    clickEffect.style.fontWeight = 'bold';
    clickEffect.style.pointerEvents = 'none';
    clickEffect.style.zIndex = '10';
    clickArea.appendChild(clickEffect);
    
    // Анимация исчезновения
    setTimeout(() => {
        clickEffect.style.transition = 'opacity 0.5s, transform 0.5s';
        clickEffect.style.opacity = '0';
        clickEffect.style.transform = 'translateY(-30px)';
        setTimeout(() => {
            clickArea.removeChild(clickEffect);
        }, 500);
    }, 100);
}

// Функция обновления отображения
function updateDisplay() {
    coinsDisplay.textContent = Math.floor(coins);
    speedDisplay.textContent = autoClickRate.toFixed(1);
}

// Автоматический сбор монет
setInterval(() => {
    coins += autoClickRate / 10;
    updateDisplay();
}, 100);

// Инициализация кнопок улучшений
document.querySelectorAll('.buy-btn').forEach(button => {
    button.addEventListener('click', function() {
        const upgradeItem = this.closest('.upgrade-item, .auto-click-item');
        const cost = parseInt(upgradeItem.dataset.cost);
        const effect = parseInt(upgradeItem.dataset.effect);
        
        if (coins >= cost) {
            coins -= cost;
            
            // Обработка разных типов улучшений
            if (upgradeItem.classList.contains('upgrade-item')) {
                // Улучшение за клик
                coinsPerClick += effect;
                
                // Обновляем стоимость следующего уровня (увеличиваем на 50%)
                const newCost = Math.ceil(cost * 1.5);
                upgradeItem.dataset.cost = newCost;
                upgradeItem.querySelector('.cost').textContent = newCost;
            } else if (upgradeItem.classList.contains('auto-click-item')) {
                // Автоматическое получение монет
                autoClickRate += effect;
                
                // Обновляем стоимость следующего уровня
                const newCost = Math.ceil(cost * 1.6);
                upgradeItem.dataset.cost = newCost;
                upgradeItem.querySelector('.cost').textContent = newCost;
            }
            
            updateDisplay();
        }
    });
});

// Сохранение игры
window.addEventListener('beforeunload', () => {
    saveGame();
});

// Загрузка сохраненной игры
window.addEventListener('load', () => {
    loadGame();
});

// Функция сохранения игры
function saveGame() {
    const gameState = {
        coins: coins,
        coinsPerClick: coinsPerClick,
        autoClickRate: autoClickRate
    };
    localStorage.setItem('dogeClickerSave', JSON.stringify(gameState));
}

// Функция загрузки игры
function loadGame() {
    const saved = localStorage.getItem('dogeClickerSave');
    if (saved) {
        const gameState = JSON.parse(saved);
        coins = gameState.coins || 0;
        coinsPerClick = gameState.coinsPerClick || 1;
        autoClickRate = gameState.autoClickRate || 0;
        updateDisplay();
    }
}

// Ежедневная награда
function checkDailyReward() {
    const today = new Date().toDateString();
    const lastLogin = localStorage.getItem('lastLogin');
    
    if (lastLogin !== today) {
        coins += 50; // Бонус за ежедневный вход
        localStorage.setItem('lastLogin', today);
        updateDisplay();
        alert('Ежедневная награда: 50 монет!');
    }
}

// Проверяем ежедневную награду при загрузке
checkDailyReward();