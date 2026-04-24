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