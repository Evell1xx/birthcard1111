document.querySelector('.gift-button').addEventListener('click', () => {
    document.getElementById('start-screen').classList.add('hidden');
    document.getElementById('card-screen').classList.remove('hidden');
    launchBalloons();
});

function launchBalloons() {
    const canvas = document.getElementById('balloons');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const balloons = [];
    for (let i = 0; i < 30; i++) {
        balloons.push({
            x: Math.random() * canvas.width,
            y: canvas.height + Math.random() * 200,
            radius: 15 + Math.random() * 10,
            color: `hsl(${Math.random() * 360}, 100%, 50%)`,
            speed: 1 + Math.random() * 3
        });
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let b of balloons) {
            ctx.beginPath();
            ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
            ctx.fillStyle = b.color;
            ctx.fill();
            b.y -= b.speed;
        }
        requestAnimationFrame(animate);
    }

    animate();
}
