let clickedFlag = false;

const button = document.querySelector(".snowy-button");
button.addEventListener("click", (e) => {
  if (!clickedFlag) {
    const target = e.target;
    styleButton(target);
    setFlag(true);
    const title = getTitle();
    styleTitle(title);
    const canvas = getCanvas();
    render(canvas);
  }
});

function styleButton(target){
    target.classList.add('active');
    target.textContent = "Поздравляю!";
}

function styleTitle(target){
    console.log(`🔥 styleTitle:`, );
    target.classList.add('active');
}

function setFlag(value){
    clickedFlag = value;
}

function getTitle(){
    const element = document.querySelector('.greeting-text');
    return element;
}

function getCanvas(){
    const element = document.querySelector('canvas.snow');
    return element;
}

function render(canvas){
    const context = canvas.getContext('2d');
    let width = canvas.clientWidth;
    let height = canvas.clientHeight;

    function resizeCanvas(){
        width = canvas.clientWidth;
        height = canvas.clientHeight;
        canvas.width = width;
        canvas.height = height;
    }

    function createFlake(fromTop = false){
        return {
            x: Math.random() * width,
            y: fromTop ? -10 : Math.random() * height,
            radius: 1.5 + Math.random() * 3,
            speed: 0.8 + Math.random() * 1.8,
            drift: (Math.random() - 0.5) * 0.6,
            phase: Math.random() * Math.PI * 2,
            opacity: 0.4 + Math.random() * 0.6
        };
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const flakes = Array.from({ length: 180 }, () => createFlake());
    context.fillStyle = '#ffffff';

    function tick(){
        context.clearRect(0, 0, width, height);

        for (let i = 0; i < flakes.length; i++){
            const flake = flakes[i];
            flake.phase += 0.015;
            flake.y += flake.speed;
            flake.x += flake.drift + Math.sin(flake.phase) * 0.5;

            if (flake.y - flake.radius > height){
                flakes[i] = createFlake(true);
                continue;
            }

            if (flake.x < -flake.radius){
                flake.x = width + flake.radius;
            } else if (flake.x > width + flake.radius){
                flake.x = -flake.radius;
            }

            context.globalAlpha = flake.opacity;
            context.beginPath();
            context.arc(flake.x, flake.y, flake.radius, 0, 2 * Math.PI);
            context.fill();
        }

        context.globalAlpha = 1;
        requestAnimationFrame(tick);
    }

    tick();
}
