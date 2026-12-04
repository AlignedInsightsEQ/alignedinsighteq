document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. STAR CANVAS ---
    const canvas = document.getElementById('stardust-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;
        window.addEventListener('resize', () => { width = canvas.width = window.innerWidth; height = canvas.height = window.innerHeight; });
        const particles = [];
        for (let i = 0; i < 48; i++) {
            particles.push({ x: Math.random() * width, y: Math.random() * height, size: Math.random() * 2 + 0.5, speedX: Math.random() * 0.5 - 0.25, speedY: Math.random() * 0.5 - 0.25, opacity: Math.random() * 0.5 + 0.2 });
        }
        function animate() {
            ctx.clearRect(0, 0, width, height);
            particles.forEach(p => {
                p.x += p.speedX; p.y += p.speedY;
                if (p.x > width) p.x = 0; if (p.x < 0) p.x = width;
                if (p.y > height) p.y = 0; if (p.y < 0) p.y = height;
                ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(253, 226, 138, ${p.opacity})`; ctx.fill();
            });
            requestAnimationFrame(animate);
        }
        animate();
    }

    // --- 2. FREQUENCY SLIDER & SPOTLIGHT ---
    const track = document.getElementById("spectrumTrack");
    const notch = document.getElementById("spectrumNotch");
    const labels = document.querySelectorAll(".spectrum-label");
    const cards = document.querySelectorAll(".codex-card");
    
    if (track && notch) {
        let isDragging = false;
        const totalSteps = labels.length - 1;

        function setActiveIndex(index) {
            index = Math.max(0, Math.min(index, totalSteps));
            const percentage = (index / totalSteps) * 100;
            
            // Move the glowing star slider
            notch.style.left = `${percentage}%`;
            
            // Highlight the active text label
            labels.forEach((label, i) => label.classList.toggle("active", i === index));
            
            // THIS CREATES THE SPOTLIGHT EFFECT ON THE PRODUCT CARDS
            cards.forEach((card, i) => {
                card.classList.toggle("active-card", i === index);
            });
        }

        // Click on text labels to move slider
        labels.forEach((label, index) => {
            label.addEventListener("click", () => setActiveIndex(index));
        });
        
        // Drag the star slider
        notch.addEventListener("mousedown", () => isDragging = true);
        notch.addEventListener("touchstart", () => isDragging = true);
        window.addEventListener("mouseup", () => isDragging = false);
        window.addEventListener("touchend", () => isDragging = false);
        
        window.addEventListener("mousemove", (e) => { if (isDragging) updateNotch(e.clientX); });
        window.addEventListener("touchmove", (e) => { if (isDragging) updateNotch(e.touches[0].clientX); });

        function updateNotch(clientX) {
            const rect = track.getBoundingClientRect();
            let x = clientX - rect.left;
            if (x < 0) x = 0; 
            if (x > rect.width) x = rect.width;
            const index = Math.round((x / rect.width) * totalSteps);
            setActiveIndex(index);
        }
        
        // Set initial state
        setActiveIndex(0);
    }
});
