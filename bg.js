const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');

let width, height;
let stars = [];
let floatingItems = [];
let shootingStars = [];
let nebulas = [];
let mouseParticles = [];

let mouseX = 0;
let mouseY = 0;
let targetMouseX = 0;
let targetMouseY = 0;

// Configuration
const STAR_COUNT = 1500; // Increased even more
const FLOATING_ITEM_COUNT = 90; // Increased
const NEBULA_COUNT = 12; // Increased
const COMET_COUNT = 8;
const DUST_PARTICLE_COUNT = 200;
const NEBULA_PARTICLE_COUNT = 60;

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}

window.addEventListener('resize', resize);
window.addEventListener('mousemove', (e) => {
    // targetMouseX = (e.clientX - width / 2) / (width / 2); // Disabled parallax
    // targetMouseY = (e.clientY - height / 2) / (height / 2); // Disabled parallax

    // Add trail particles
    for (let i = 0; i < 2; i++) {
        mouseParticles.push(new MouseParticle(e.clientX, e.clientY));
    }
});

// Touch support
window.addEventListener('touchmove', (e) => {
    const touch = e.touches[0];
    // targetMouseX = (touch.clientX - width / 2) / (width / 2); // Disabled parallax
    // targetMouseY = (touch.clientY - height / 2) / (height / 2); // Disabled parallax
    for (let i = 0; i < 2; i++) {
        mouseParticles.push(new MouseParticle(touch.clientX, touch.clientY));
    }
});

resize();

class MouseParticle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 3 + 1;
        this.vx = (Math.random() - 0.5) * 2;
        this.vy = (Math.random() - 0.5) * 2;
        this.life = 1.0;
        this.decay = Math.random() * 0.02 + 0.01;
        this.color = Math.random() > 0.5 ? '#00e5ff' : '#ffd700';
    }
    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life -= this.decay;
    }
    draw() {
        ctx.globalAlpha = this.life;
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
    }
}

class Nebula {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.radius = Math.random() * 600 + 400; // Larger
        this.color = [
            `rgba(0, 229, 255, 0.08)`, // Cyan
            `rgba(255, 0, 234, 0.08)`, // Pink/Purple
            `rgba(255, 215, 0, 0.08)`,  // Gold
            `rgba(0, 255, 127, 0.06)`   // Spring Green
        ][Math.floor(Math.random() * 4)];
        this.vx = (Math.random() - 0.5) * 0.1;
        this.vy = (Math.random() - 0.5) * 0.1;
        this.parallaxFactor = 40;
        this.pulse = 0;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.pulse = (Math.sin(Date.now() / 3000 + this.x) + 1) / 2;

        if (this.x < -this.radius) this.x = width + this.radius;
        if (this.x > width + this.radius) this.x = -this.radius;
        if (this.y < -this.radius) this.y = height + this.radius;
        if (this.y > height + this.radius) this.y = -this.radius;
    }

    draw() {
        const offX = this.x;
        const offY = this.y;

        const opacity = 0.04 + this.pulse * 0.06;
        const gradient = ctx.createRadialGradient(offX, offY, 0, offX, offY, this.radius);

        // Multi-layered organic gradient
        gradient.addColorStop(0, this.color.replace('0.08', (opacity * 1.5).toFixed(2)));
        gradient.addColorStop(0.4, this.color.replace('0.08', (opacity).toFixed(2)));
        gradient.addColorStop(0.7, this.color.replace('0.08', (opacity * 0.3).toFixed(2)));
        gradient.addColorStop(1, 'transparent');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(offX, offY, this.radius, 0, Math.PI * 2);
        ctx.fill();
    }
}

class NebulaParticle {
    constructor() {
        this.reset();
    }
    reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 80 + 40;
        this.color = `rgba(0, 229, 255, ${Math.random() * 0.05})`;
        this.life = 1;
        this.decay = Math.random() * 0.005 + 0.002;
    }
    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life -= this.decay;
        if (this.life <= 0) this.reset();
    }
    draw() {
        ctx.globalAlpha = this.life;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
    }
}

let nebulaParticles = [];

class Star {
    constructor() {
        this.reset(true);
    }

    reset(initial = false) {
        this.x = Math.random() * width;
        this.y = initial ? Math.random() * height : height + 10;
        this.size = Math.random() * 2 + 0.1;
        this.alpha = Math.random();
        this.fadeDir = Math.random() * 0.01 + 0.005;
        this.twinkle = Math.random() > 0.8;
        this.speed = this.size * 0.04;
        this.parallaxFactor = this.size * 10;
    }

    update() {
        this.alpha += this.fadeDir;
        if (this.alpha > 1 || this.alpha < 0.1) this.fadeDir *= -1;
        this.y -= this.speed;
        if (this.y < -10) this.reset();
    }

    draw() {
        const offX = this.x;
        const offY = this.y;

        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = "#ffffff";

        // Larger stars get a glow aura with dynamic pulse
        if (this.size > 1.8) {
            const glowSize = this.size * (1.5 + Math.sin(Date.now() / 1000) * 0.2);
            ctx.shadowBlur = 15;
            ctx.shadowColor = "rgba(255, 255, 255, 0.4)";
            ctx.beginPath();
            ctx.arc(offX, offY, glowSize, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(255, 255, 255, 0.1)";
            ctx.fill();
            ctx.fillStyle = "#ffffff";
        }

        ctx.beginPath();
        ctx.arc(offX, offY, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
    }
}

class ShootingStar {
    constructor() {
        this.reset();
    }

    reset() {
        this.active = false;
        this.wait = Math.random() * 600 + 100;
    }

    start() {
        this.startX = Math.random() * width;
        this.startY = Math.random() * (height / 2);
        this.x = this.startX;
        this.y = this.startY;
        this.len = Math.random() * 120 + 60;
        this.speed = Math.random() * 15 + 12;
        this.active = true;
    }

    update() {
        if (!this.active) {
            this.wait--;
            if (this.wait <= 0) this.start();
            return;
        }
        this.x -= this.speed;
        this.y += this.speed;
        if (this.x < -200 || this.y > height + 200) this.reset();
    }

    draw() {
        if (!this.active) return;
        const grad = ctx.createLinearGradient(this.x, this.y, this.x + this.len, this.y - this.len);
        grad.addColorStop(0, "rgba(255, 255, 255, 1)");
        grad.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x + this.len, this.y - this.len);
        ctx.stroke();
    }
}

class Comet {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * width;
        this.y = -100;
        this.size = Math.random() * 2 + 1;
        this.speedX = (Math.random() - 0.5) * 1;
        this.speedY = Math.random() * 0.5 + 0.2;
        this.opacity = 0;
        this.maxOpacity = Math.random() * 0.5 + 0.2;
        this.trail = [];
        this.trailLength = 40;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.opacity < this.maxOpacity) this.opacity += 0.005;

        this.trail.push({ x: this.x, y: this.y, opacity: this.opacity });
        if (this.trail.length > this.trailLength) {
            this.trail.shift();
        }

        if (this.y > height + 100) {
            this.reset();
        }
    }

    draw() {
        const offX = this.x - mouseX * 15;
        const offY = this.y - mouseY * 15;

        ctx.beginPath();
        for (let i = 0; i < this.trail.length; i++) {
            const p = this.trail[i];
            const pOffX = p.x - mouseX * 15;
            const pOffY = p.y - mouseY * 15;
            const alpha = (i / this.trail.length) * p.opacity;

            ctx.globalAlpha = alpha;
            ctx.fillStyle = "#00e5ff";
            ctx.arc(pOffX, pOffY, this.size * (i / this.trail.length), 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 1;
    }
}

let comets = [];

const emojis = ["🕌", "🧑‍🚀", "🚀", "🪐", "🌙", "🛸", "⭐", "☄️", "🌌", "🏮", "🔭", "✨", "🕌", "💠", "☪️", "🕋", "📖", "📜", "🪐", "🛰️", "🛸", "🌍", "🌞", "🔭"];

class FloatingItem {
    constructor() {
        this.reset(true);
    }

    reset(initial = false) {
        this.x = Math.random() * width;
        this.y = initial ? Math.random() * height : height + 100;
        this.size = 20 + Math.random() * 40;
        this.speed = 0.5 + Math.random() * 1;
        this.swaySpeed = 0.002 + Math.random() * 0.005;
        this.swayOffset = Math.random() * 1000;
        this.emoji = emojis[Math.floor(Math.random() * emojis.length)];
        this.rotation = Math.random() * 360;
        this.rotSpeed = (Math.random() - 0.5) * 0.4;
        this.opacity = 0.1 + Math.random() * 0.2;
        this.parallaxFactor = (this.size / 40) * 40;
    }

    update() {
        this.y -= this.speed;
        this.x += Math.sin(this.y * this.swaySpeed + this.swayOffset) * 1.5;
        this.rotation += this.rotSpeed;
        if (this.y < -150) this.reset();
    }

    draw() {
        const offX = this.x;
        const offY = this.y;

        ctx.save();
        ctx.translate(offX, offY);
        ctx.rotate(this.rotation * Math.PI / 180);
        ctx.font = `${this.size}px Arial`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.globalAlpha = this.opacity;
        ctx.shadowBlur = 25;
        ctx.shadowColor = "rgba(0, 229, 255, 0.4)";
        ctx.fillText(this.emoji, 0, 0);
        ctx.restore();
        ctx.globalAlpha = 1;
    }
}

class SpaceDust {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 1.5 + 0.5;
        this.speedX = (Math.random() + 0.2) * 5; // Horizontal drift
        this.opacity = Math.random() * 0.3;
    }

    update() {
        this.x += this.speedX;
        if (this.x > width + 10) {
            this.x = -10;
            this.y = Math.random() * height;
        }
    }

    draw() {
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = "#00e5ff";
        ctx.fillRect(this.x, this.y, this.size * 5, 0.5); // Stretched dust
        ctx.globalAlpha = 1;
    }
}

let spaceDust = [];

function initBG() {
    nebulas = Array.from({ length: NEBULA_COUNT }, () => new Nebula());
    nebulaParticles = Array.from({ length: NEBULA_PARTICLE_COUNT }, () => new NebulaParticle());
    stars = Array.from({ length: STAR_COUNT }, () => new Star());
    spaceDust = Array.from({ length: DUST_PARTICLE_COUNT }, () => new SpaceDust());
    floatingItems = Array.from({ length: FLOATING_ITEM_COUNT }, () => new FloatingItem());
    shootingStars = Array.from({ length: 3 }, () => new ShootingStar());
    comets = Array.from({ length: COMET_COUNT }, () => new Comet());
    loop();
}

function loop() {
    ctx.clearRect(0, 0, width, height);

    // Smooth mouse follow
    mouseX += (targetMouseX - mouseX) * 0.05;
    mouseY += (targetMouseY - mouseY) * 0.05;

    // Draw Nebulas First
    nebulas.forEach(n => { n.update(); n.draw(); });
    nebulaParticles.forEach(np => { np.update(); np.draw(); });

    spaceDust.forEach(d => { d.update(); d.draw(); });
    stars.forEach(s => { s.update(); s.draw(); });

    // Draw constellations (connect close stars)
    ctx.shadowBlur = 0;
    const constellationPulse = (Math.sin(Date.now() / 1500) + 1) / 2;
    for (let i = 0; i < stars.length; i += 8) { // Optimized performance
        for (let j = i + 1; j < i + 15 && j < stars.length; j++) {
            const s1 = stars[i];
            const s2 = stars[j];
            const dx = (s1.x - mouseX * s1.parallaxFactor) - (s2.x - mouseX * s2.parallaxFactor);
            const dy = (s1.y - mouseY * s1.parallaxFactor) - (s2.y - mouseY * s2.parallaxFactor);
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 120) {
                const opacity = 0.2 * (1 - dist / 120) * constellationPulse;
                const grad = ctx.createLinearGradient(
                    s1.x - mouseX * s1.parallaxFactor, s1.y - mouseY * s1.parallaxFactor,
                    s2.x - mouseX * s2.parallaxFactor, s2.y - mouseY * s2.parallaxFactor
                );
                grad.addColorStop(0, `rgba(0, 229, 255, ${opacity})`);
                grad.addColorStop(1, `rgba(255, 215, 0, ${opacity * 0.5})`);

                ctx.beginPath();
                ctx.strokeStyle = grad;
                ctx.lineWidth = 0.8;
                ctx.moveTo(s1.x - mouseX * s1.parallaxFactor, s1.y - mouseY * s1.parallaxFactor);
                ctx.lineTo(s2.x - mouseX * s2.parallaxFactor, s2.y - mouseY * s2.parallaxFactor);
                ctx.stroke();
            }
        }
    }

    shootingStars.forEach(ss => { ss.update(); ss.draw(); });
    comets.forEach(c => { c.update(); c.draw(); });
    floatingItems.forEach(item => { item.update(); item.draw(); });

    // Mouse trail particles
    mouseParticles.forEach((p, idx) => {
        p.update();
        p.draw();
        if (p.life <= 0) mouseParticles.splice(idx, 1);
    });

    requestAnimationFrame(loop);
}

initBG();

