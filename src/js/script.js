// 1. Configuração do Canvas Inteligente
const canvas = document.getElementById('matrixCanvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    columns = Math.floor(canvas.width / fontSize);
    rainDrops.length = 0; 
    for (let x = 0; x < columns; x++) {
        rainDrops[x] = Math.floor(Math.random() * -100); 
    }
}

// 2. Configurações dos Caracteres e Paleta Neon
const chars = "ｦｧｨｩｪｫｬｭｮｯｰｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ1234567890";
const charArray = chars.split("");
const fontSize = 16;
let columns = 0;
const rainDrops = [];

// Cores Neon potentes
const VERDE_NEON_BASE = '#39FF14';  
const VERDE_NEON_AURA = 'rgba(57, 255, 20, 0.45)'; // Aumentada a opacidade do brilho lateral

resizeCanvas();

let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(resizeCanvas, 200);
});

// Controladores de Tempo
let lastTime = 0;
const fpsInterval = 1000 / 16; 

// 3. Função de Renderização com Brilho Máximo
function drawMatrix(timestamp) {
    requestAnimationFrame(drawMatrix);

    const elapsed = timestamp - lastTime;
    if (elapsed < fpsInterval) return;
    lastTime = timestamp - (elapsed % fpsInterval);

    // MÁGICA DO BRILHO: Diminuído para 0.03 para o rastro demorar para apagar.
    // Isso faz as letras ficarem muito mais visíveis, longas e intensas na tela.
    ctx.fillStyle = 'rgba(0, 0, 0, 0.03)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = 'bold ' + fontSize + 'px monospace';

    for (let i = 0; i < columns; i++) {
        const text = charArray[Math.floor(Math.random() * charArray.length)];
        const x = i * fontSize;
        const y = rainDrops[i] * fontSize;

        if (y > 0 && y < canvas.height + fontSize) {
            
            // ─── LÍDER DA LINHA (Ponta Branca) ───
            ctx.fillStyle = '#FFFFFF';
            ctx.fillText(text, x, y);

            // ─── CORPO DA LINHA (Verde Neon Intenso) ───
            const caudaText = charArray[Math.floor(Math.random() * charArray.length)];
            const caudaY = y - fontSize;

            // Desenha a Aura de brilho reforçada
            ctx.fillStyle = VERDE_NEON_AURA;
            ctx.fillText(caudaText, x - 1, caudaY);
            ctx.fillText(caudaText, x + 1, caudaY);
            
            // Desenha o centro aceso
            ctx.fillStyle = VERDE_NEON_BASE;
            ctx.fillText(caudaText, x, caudaY);
        }

        if (y > canvas.height && Math.random() > 0.98) {
            rainDrops[i] = 0;
        } else {
            rainDrops[i]++;
        }
    }
}

requestAnimationFrame(drawMatrix);
