(function() {
    let timeLeft = 300; // 5 минут (300 секунд)
    
    // Создаем визуальный таймер
    const timerElement = document.createElement('div');
    Object.assign(timerElement.style, {
        position: 'fixed',
        top: '10px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: '2147483647',
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        color: '#00ff00',
        padding: '8px 20px',
        borderRadius: '15px',
        fontSize: '18px',
        fontFamily: 'monospace',
        fontWeight: 'bold',
        border: '2px solid #00ff00',
        pointerEvents: 'none'
    });
    document.body.appendChild(timerElement);

    function clickNext() {
        // 1. Пытаемся найти кнопку по вашему селектору (action="next")
        const nextActionBtn = document.querySelector('a[action="next"]');
        
        // 2. Если не нашли, ищем любой элемент с текстом "Дальше"
        const allElements = document.querySelectorAll('a, button, div.btn, span');
        const textBtn = Array.from(allElements).find(el => 
            el.textContent.trim().toLowerCase() === "дальше"
        );

        const target = nextActionBtn || textBtn;

        if (target) {
            console.log("Кнопка найдена! Применяю усиленное нажатие...");
            
            // Эмуляция реального клика мыши (для защиты от блокировок)
            const clickEvent = new MouseEvent('click', {
                view: window,
                bubbles: true,
                cancelable: true
            });
            target.dispatchEvent(clickEvent);
            
            // На всякий случай обычный клик
            target.click();
            return true;
        }
        return false;
    }

    const interval = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            const m = Math.floor(timeLeft / 60);
            const s = timeLeft % 60;
            timerElement.textContent = `⏳ ${m}:${s < 10 ? '0' : ''}${s}`;
        } else {
            const success = clickNext();
            if (success) {
                clearInterval(interval);
                timerElement.style.borderColor = "#00ff00";
                timerElement.textContent = "✅ ПЕРЕХОД...";
            } else {
                timerElement.style.borderColor = "red";
                timerElement.style.color = "red";
                timerElement.textContent = "⚠️ КНОПКА НЕ НАЙДЕНА";
            }
        }
    }, 1000);
})();
