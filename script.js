document.addEventListener('DOMContentLoaded', () => {
    const flame = document.querySelector('.flame');
    const blowBtn = document.getElementById('blowBtn');
    const relightBtn = document.getElementById('relightBtn');
    const container = document.querySelector('.container');
    
    let isLit = true;

    // Blow out the candle
    blowBtn.addEventListener('click', () => {
        if (!isLit) return;
        
        // Create blow effect
        const blow = document.createElement('div');
        blow.className = 'blow-effect';
        container.appendChild(blow);
        
        // Position blow effect near the flame
        const rect = flame.getBoundingClientRect();
        const containerRect = container.getBoundingClientRect();
        blow.style.left = (rect.left - containerRect.left + rect.width/2 - 50) + 'px';
        blow.style.top = (rect.top - containerRect.top - 50) + 'px';
        
        // Animate blow
        setTimeout(() => {
            blow.style.transition = 'transform 0.5s ease-out';
            blow.style.transform = 'scale(1.5)';
            blow.style.opacity = '0';
            
            // Extinguish flame
            flame.style.display = 'none';
            isLit = false;
            
            // Create smoke
            createSmoke(rect.left + rect.width/2, rect.top);
            
            // Create confetti
            createConfetti();
            
            // Remove blow effect after animation
            setTimeout(() => {
                blow.remove();
            }, 1000);
        }, 100);
    });
    
    // Relight the candle
    relightBtn.addEventListener('click', () => {
        if (isLit) return;
        
        flame.style.display = 'block';
        flame.style.animation = 'flicker 1s infinite alternate';
        isLit = true;
    });
    
    // Create smoke effect
    function createSmoke(x, y) {
        const smoke = document.createElement('div');
        smoke.className = 'smoke';
        smoke.style.cssText = `
            position: absolute;
            left: ${x}px;
            top: ${y}px;
            width: 10px;
            height: 10px;
            background: #aaa;
            border-radius: 50%;
            opacity: 0.8;
            z-index: 5;
        `;
        
        document.body.appendChild(smoke);
        
        // Animate smoke
        const animation = smoke.animate([
            { transform: 'translateY(0) scale(1)', opacity: 0.8 },
            { transform: 'translateY(-50px) translateX(20px) scale(3)', opacity: 0 }
        ], {
            duration: 2000,
            easing: 'ease-out'
        });
        
        animation.onfinish = () => smoke.remove();
    }
    
    // Create confetti effect
    function createConfetti() {
        const colors = ['#ff9a9e', '#fad0c4', '#f8a5c2', '#f8e1f4', '#ffde7d'];
        const container = document.querySelector('.container');
        
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.cssText = `
                background-color: ${colors[Math.floor(Math.random() * colors.length)]};
                width: ${Math.random() * 10 + 5}px;
                height: ${Math.random() * 10 + 5}px;
                position: absolute;
                left: ${Math.random() * 100}%;
                top: 0;
                opacity: 1;
                transform: rotate(${Math.random() * 360}deg);
                z-index: 1000;
            `;
            
            container.appendChild(confetti);
            
            // Animate confetti
            const animation = confetti.animate([
                { transform: `translateY(0) rotate(${Math.random() * 360}deg)` },
                { 
                    transform: `translateY(${window.innerHeight}px) rotate(${Math.random() * 360}deg)`,
                    opacity: 0
                }
            ], {
                duration: Math.random() * 3000 + 2000,
                easing: 'cubic-bezier(0.1, 0.5, 0.8, 1)',
                delay: Math.random() * 1000
            });
            
            animation.onfinish = () => confetti.remove();
        }
    }
    
    // Add subtle animation to the cake
    const cake = document.querySelector('.cake');
    setInterval(() => {
        if (isLit) {
            cake.style.transform = `translateY(${Math.sin(Date.now() / 500) * 2}px)`;
        }
    }, 50);
});
