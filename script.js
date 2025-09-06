document.addEventListener('DOMContentLoaded', function() {
    // Элементы страницы
    const coverSection = document.getElementById('cover');
    const congratsSection = document.getElementById('congrats');
    const finalSection = document.getElementById('final');
    const openBtn = document.getElementById('open-btn');
    const nextBtn = document.getElementById('next-btn');
    const restartBtn = document.getElementById('restart-btn');
    const secretMessage = document.querySelector('.secret-message');
    
    // Функция переключения секций
    function showSection(sectionToShow) {
        // Скрыть все секции
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });
        
        // Показать нужную секцию
        sectionToShow.classList.add('active');
        
        // Если показываем финальную секцию, запускаем дополнительные анимации
        if (sectionToShow.id === 'final') {
            animateFinalSection();
        }
    }
    
    // Обработчики кнопок
    openBtn.addEventListener('click', () => showSection(congratsSection));
    nextBtn.addEventListener('click', () => showSection(finalSection));
    restartBtn.addEventListener('click', () => showSection(coverSection));
    
    // Дополнительные анимации для финальной секции
    function animateFinalSection() {
        const cells = document.querySelectorAll('.cell');
        cells.forEach(cell => {
            cell.style.animation = 'pulse 3s infinite ease-in-out';
        });
        
        // Создать эффект конфетти
        createConfetti();
        
        // Показать секретное сообщение через 3 секунды
        setTimeout(() => {
            secretMessage.classList.add('show');
        }, 3000);
    }
    
    // Создать эффект конфетти
    function createConfetti() {
        const confettiContainer = document.createElement('div');
        confettiContainer.style.position = 'fixed';
        confettiContainer.style.top = '0';
        confettiContainer.style.left = '0';
        confettiContainer.style.width = '100%';
        confettiContainer.style.height = '100%';
        confettiContainer.style.pointerEvents = 'none';
        confettiContainer.style.zIndex = '9999';
        document.body.appendChild(confettiContainer);
        
        // Цвета конфетти в научном стиле
        const colors = ['#7209b7', '#4361ee', '#4cc9f0', '#f72585', '#38b000', '#ffeb3b', '#ff4081'];
        
        // Создать частицы конфетти
        for (let i = 0; i < 150; i++) {
            const confetti = document.createElement('div');
            const size = Math.floor(Math.random() * 12) + 5;
            const color = colors[Math.floor(Math.random() * colors.length)];
            
            confetti.style.position = 'absolute';
            confetti.style.width = `${size}px`;
            confetti.style.height = `${size}px`;
            confetti.style.backgroundColor = color;
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            
            // Начальная позиция
            confetti.style.left = `${Math.random() * 100}%`;
            confetti.style.top = '-10px';
            
            // Анимация
            const animationDuration = Math.random() * 3 + 2;
            confetti.style.animation = `fall ${animationDuration}s linear forwards`;
            
            // Добавить в контейнер
            confettiContainer.appendChild(confetti);
            
            // Удалить после завершения анимации
            setTimeout(() => {
                confetti.remove();
            }, animationDuration * 1000);
        }
        
        // Удалить контейнер после завершения анимации
        setTimeout(() => {
            confettiContainer.remove();
        }, 5000);
    }
    
    // Добавить стили для анимации конфетти
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fall {
            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: translateY(100vh) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Добавить интерактивность элементам
    document.querySelectorAll('.molecule, .cell, .element-box').forEach(element => {
        element.addEventListener('mouseover', function() {
            this.style.transform = 'scale(1.2)';
        });
        
        element.addEventListener('mouseout', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // Добавить анимацию при загрузке страницы
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 500);
});