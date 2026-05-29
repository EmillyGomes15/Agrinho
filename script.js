// Dados simulados para representar sensores IoT na estufa
const sensores = {
    temperatura: { atual: 24, min: 18, max: 28 },
    umidade: { atual: 65, ideal: 70 },
    aguaConsumida: 120,
    saude: 98
};

// Função para atualizar os dados na tela
function atualizarDashboard() {
    // 1. Simular variação de temperatura (-1°C a +1°C)
    sensores.temperatura.atual += (Math.random() * 2 - 1);
    
    // 2. Simular variação de umidade
    sensores.umidade.atual += (Math.random() * 4 - 2);

    // 3. Simular consumo de água (acumulativo)
    sensores.aguaConsumida += Math.random() * 0.5;

    // Atualizar o DOM (HTML) com os novos valores
    document.querySelector('.card:nth-child(1) .value').innerHTML = 
        `${sensores.temperatura.atual.toFixed(1)}<span class="unit">°C</span>`;

    document.querySelector('.card:nth-child(2) .value').innerHTML = 
        `${Math.min(100, Math.max(0, sensores.umidade.atual)).toFixed(0)}<span class="unit">%</span>`;

    document.querySelector('.card:nth-child(3) .value').innerHTML = 
        `${sensores.aguaConsumida.toFixed(1)}<span class="unit">L</span>`;

    // Lógica de alerta visual: Se a temperatura subir muito, muda a cor
    const tempCard = document.querySelector('.card:nth-child(1)');
    if (sensores.temperatura.atual > sensores.temperatura.max) {
        tempCard.style.borderTopColor = "#e63946"; // Alerta Vermelho
        tempCard.querySelector('p').innerText = "● Alerta: Alta Temperatura";
        tempCard.querySelector('p').className = ""; 
    } else {
        tempCard.style.borderTopColor = "#2d5a27"; // Normal Verde
        tempCard.querySelector('p').innerText = "● Ideal";
        tempCard.querySelector('p').className = "status-ok";
    }
}

// Inicia a atualização a cada 3 segundos
setInterval(atualizarDashboard, 3000);

// Log de inicialização para o console
console.log("Sistema AgroForte Ativo: Monitorando equilíbrio ambiental...");
// Configuração das fases de crescimento do tomateiro
const fasesDoTomate = [
    {
        nome: "Germinação / Semente",
        icone: "🌱",
        desc: "Necessita de solo úmido e temperatura constante.",
        agua: "1.2 L/dia",
        nutrientes: "Fósforo (P) Alto",
        dias: "10-14 dias",
        progresso: 15,
        tempIdeal: 22
    },
    {
        nome: "Crescimento Vegetativo",
        icone: "🌿",
        desc: "Desenvolvimento de folhas e caules fortes. Fotossíntese ativa.",
        agua: "2.5 L/dia",
        nutrientes: "Nitrogênio (N) Alto",
        dias: "25-35 dias",
        progresso: 45,
        tempIdeal: 24
    },
    {
        nome: "Floração",
        icone: "🌼",
        desc: "Surgimento das flores. Momento crítico para polinização e manejo hídrico.",
        agua: "3.8 L/dia",
        nutrientes: "Potássio (K) Médio",
        dias: "15-20 dias",
        progresso: 75,
        tempIdeal: 25
    },
    {
        nome: "Frutificação e Colheita",
        icone: "🍅",
        desc: "Tomates maduros! Máxima eficiência e prontos para o mercado.",
        agua: "4.5 L/dia",
        nutrientes: "Potássio (K) Alto",
        dias: "20-30 dias",
        progresso: 100,
        tempIdeal: 23
    }
];

let faseAtualIndex = 0;
let aguaTotalConsumida = 0;

function atualizarCiclo() {
    const fase = fasesDoTomate[faseAtualIndex];

    // 1. Atualiza os elementos estruturais da fase atual
    document.getElementById('plant-icon').innerText = fase.icone;
    document.getElementById('stage-name').innerText = fase.nome;
    document.getElementById('stage-desc').innerText = fase.desc;
    document.getElementById('water-demand').innerText = fase.agua;
    document.getElementById('nutrients-mix').innerText = fase.nutrientes;
    document.getElementById('stage-days').innerText = fase.dias;
    document.getElementById('lifecycle-progress').style.width = fase.progresso + '%';

    // Efeito visual de transição suave no ícone da planta
    const plantIcon = document.getElementById('plant-icon');
    plantIcon.style.transform = 'scale(1.2)';
    setTimeout(() => {
        plantIcon.style.transform = 'scale(1)';
    }, 300);

    // Avança para a próxima fase do ciclo
    faseAtualIndex = (faseAtualIndex + 1) % fasesDoTomate.length;
}

// Simulação de micro-variações dos sensores (executada mais rápido para dar realismo)
function simularSensoresTempoReal() {
    if (fasesDoTomate[faseAtualIndex - 1] || fasesDoTomate[3]) {
        // P