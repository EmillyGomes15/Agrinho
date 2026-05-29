<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AgroForte - Gestão Inteligente de Estufa</title>
    <style>
        /* --- ESTILIZAÇÃO (CSS) --- */
        :root {
            --primary: #2d5a27;       /* Verde Agro Sustentável */
            --accent: #e63946;        /* Vermelho Tomate / Alerta */
            --water: #457b9d;         /* Azul Irrigação */
            --bg: #f4f7f6;
            --card-bg: #ffffff;
            --text: #2b2d42;
            --text-light: #6c757d;
        }

        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
            transition: all 0.3s ease;
        }

        body {
            font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
            background-color: var(--bg);
            color: var(--text);
            padding: 20px;
            min-height: 100vh;
            display: flex;
            flex-direction: column;
        }

        header {
            text-align: center;
            padding: 2.5rem 1.5rem;
            background: linear-gradient(135deg, var(--primary), #3a7533);
            color: white;
            border-radius: 12px;
            box-shadow: 0 6px 15px rgba(45, 90, 39, 0.2);
            margin-bottom: 25px;
        }

        header h1 {
            font-size: 2.2rem;
            margin-bottom: 8px;
        }

        header p {
            font-size: 1rem;
            opacity: 0.9;
            font-weight: 300;
        }

        /* Container do Dashboard */
        .dashboard {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
            gap: 20px;
            max-width: 1200px;
            margin: 0 auto;
            width: 100%;
        }

        .card {
            background: var(--card-bg);
            padding: 25px;
            border-radius: 14px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.05);
            text-align: center;
            border-top: 6px solid var(--primary);
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            min-height: 220px;
        }

        .card:hover {
            transform: translateY(-5px);
            box-shadow: 0 8px 20px rgba(0,0,0,0.1);
        }

        .card h3 {
            font-size: 0.85rem;
            color: var(--text-light);
            text-transform: uppercase;
            letter-spacing: 1px;
            margin-bottom: 10px;
        }

        .value {
            font-size: 2.8rem;
            font-weight: 800;
            color: var(--text);
            margin: 10px 0;
        }

        .unit {
            font-size: 1.2rem;
            color: var(--text-light);
            font-weight: 400;
        }

        /* Etiquetas de Status */
        .status {
            font-size: 0.9rem;
            font-weight: 600;
            padding: 6px 12px;
            border-radius: 20px;
            background: #f0f0f0;
            display: inline-block;
            margin: 0 auto;
        }

        .status-ok { color: #2a9d8f; background: #e8f5e9; }
        .status-alert { color: var(--accent); background: #ffebee; }
        .status-action { color: var(--water); background: #e3f2fd; }

        .tomato-icon {
            font-size: 3rem;
            margin-bottom: 5px;
            display: block;
        }

        footer {
            margin-top: auto;
            padding: 30px 0 10px 0;
            text-align: center;
            font-size: 0.85rem;
            color: var(--text-light);
            border-top: 1px solid rgba(0, 0, 0, 0.05);
        }

        @media (max-width: 600px) {
            header h1 { font-size: 1.6rem; }
            .value { font-size: 2.2rem; }
        }
    </style>
</head>
<body>

    <header>
        <h1>🍅 AgroForte: Automação de Estufas</h1>
        <p>Projeto Futuro Sustentável — Equilíbrio entre Produção e Meio Ambiente</p>
    </header>

    <main class="dashboard">
        <div class="card" id="card-temp">
            <h3>Temperatura Interna</h3>
            <div class="value" id="temp-val">24.5<span class="unit">°C</span></div>
            <p class="status status-ok" id="temp-status">● Clima Ideal</p>
        </div>

        <div class="card" id="card-umidade">
            <h3>Umidade do Solo</h3>
            <div class="value" id="umidade-val">68<span class="unit">%</span></div>
            <p class="status status-ok" id="umidade-status">● Umidade Ideal</p>
        </div>

        <div class="card" style="border-top-color: var(--water);">
            <h3>Consumo de Água (Hoje)</h3>
            <div class="value" id="agua-val">120.0<span class="unit">L</span></div>
            <p class="status status-action">● Gotejamento de Precisão</p>
        </div>

        <div class="card" style="border-top-color: var(--accent);">
            <h3>Qualidade Biológica</h3>
            <span class="tomato-icon">🍅</span>
            <div class="value" id="saude-val">98<span class="unit">%</span></div>
            <p class="status status-ok">● Livre de Pragas</p>
        </div>
    </main>

    <footer>
        <p><strong>Painel de Controle Eco-Eficiente</strong><br>
        Uso de dados para redução do impacto ambiental e maximização da safra © 2026</p>
    </footer>

    <script>
        // Estado inicial simulado da estufa
        const estufa = {
            temperatura: 24.5,
            umidadeSolo: 68.0,
            aguaConsumida: 120.0,
            saudeCultura: 98,
            
            // Parâmetros técnicos de controle
            maxTemperatura: 28.0,
            minUmidadeSolo: 60.0
        };

        function monitorarEstufa() {
            // 1. Simulação da variação da temperatura ambiente
            estufa.temperatura += (Math.random() * 0.8 - 0.4);
            document.getElementById('temp-val').innerHTML = `${estufa.temperatura.toFixed(1)}<span class="unit">°C</span>`;

            // Controle dinâmico da temperatura
            const cardTemp = document.getElementById('card-temp');
            const statusTemp = document.getElementById('temp-status');
            
            if (estufa.temperatura > estufa.maxTemperatura) {
                cardTemp.style.borderTopColor = "var(--accent)";
                statusTemp.innerText = "● Alerta: Ventilação Ativada";
                statusTemp.className = "status status-alert";
                estufa.temperatura -= 0.6; // Simula o efeito de resfriamento
            } else {
                cardTemp.style.borderTopColor = "var(--primary)";
                statusTemp.innerText = "● Clima Sob Controle";
                statusTemp.className = "status status-ok";
            }

            // 2. Simulação da perda natural de umidade do solo
            estufa.umidadeSolo -= (Math.random() * 0.4);
            
            // Controle dinâmico de irrigação inteligente
            const cardUmidade = document.getElementById('card-umidade');
            const statusUmidade = document.getElementById('umidade-status');
            
            if (estufa.umidadeSolo < estufa.minUmidadeSolo) {
                cardUmidade.style.borderTopColor = "var(--water)";
                statusUmidade.innerText = "● Gotejamento Ativado";
                statusUmidade.className = "status status-action";
                
                estufa.umidadeSolo += 6.0;     // Restaura a umidade do solo
                estufa.aguaConsumida += 1.5;   // Incrementa o uso medido de recursos hídricos
            } else {
                cardUmidade.style.borderTopColor = "var(--primary)";
                statusUmidade.innerText = "● Solo Equilibrado";
                statusUmidade.className = "status status-ok";
            }
            
            document.getElementById('umidade-val').innerHTML = `${estufa.umidadeSolo.toFixed(0)}<span class="unit">%</span>`;
            document.getElementById('agua-val').innerHTML = `${estufa.aguaConsumida.toFixed(1)}<span class="unit">L</span>`;

            // 3. Monitoramento da estabilidade biológica da planta
            if (estufa.temperatura > 29 || estufa.umidadeSolo < 55) {
                estufa.saudeCultura = Math.max(85, estufa.saudeCultura - 1);
            } else {
                estufa.saudeCultura = Math.min(100, estufa.saudeCultura + 1);
            }
            document.getElementById('saude-val').innerHTML = `${estufa.saudeCultura}<span class="unit">%</span>`;
        }

        // Executa a leitura e ajuste dos sensores a cada 2 segundos
        setInterval(monitorarEstufa, 2000);
    </script>
</body>
</html>