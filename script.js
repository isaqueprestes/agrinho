// Variáveis de Estado da Fazenda (Modelagem Matemática)
let fazenda = {
    dia: 1,
    caixa: 1000,
    creditosCarbono: 0,
    saudeSolo: 80,
    reservaAgua: 70,
    emissoesGEE: 20,
    modificadores: {
        agrofloresta: false,
        gotejamento: false
    }
};

// Configurações das Estações do Ano
const estacoes = ["Primavera", "Verão", "Outono", "Inverno"];

// Loop Principal de Tempo (Roda automaticamente a cada 3 segundos)
const clockInterval = setInterval(() => {
    fazenda.dia++;
    processarCicloNatural();
    atualizarPainel();
}, 3000);

function processarCicloNatural() {
    let estacaoAtual = estacoes[Math.floor((fazenda.dia % 360) / 90)];
    
    // 1. Desgaste e consumo natural padrão do ecossistema
    let consumoAgua = estacaoAtual === "Verão" ? 3 : 1;
    let desgasteSolo = 0.5;

    // 2. Aplicação do impacto dos modificadores tecnológicos/estruturais
    if (fazenda.modificadores.gotejamento) {
        consumoAgua *= 0.4; // Reduz o desperdício de água em 60%
    }
    if (fazenda.modificadores.agrofloresta) {
        desgasteSolo -= 0.8; // Transforma o desgaste em regeneração de solo
        fazenda.creditosCarbono += 1.5; // Absorve carbono ativamente
        if (fazenda.emissoesGEE > 0) fazenda.emissoesGEE -= 1;
    }

    // Aplicar alterações no modelo
    fazenda.reservaAgua -= consumoAgua;
    fazenda.saudeSolo -= desgasteSolo;

    // Critérios de desastre ou bonificação por equilíbrio ecológico
    checarGargalosCriticos();
}

function checarGargalosCriticos() {
    let msg = "O ecossistema segue estável.";

    if (fazenda.saudeSolo < 30) {
        msg = "🚨 Alerta: O solo está virando deserto! Lucros reduzidos pela metade.";
        fazenda.caixa += 5; // Rendimento de crise pífio
    }
    if (fazenda.reservaAgua < 20) {
        msg = "🍂 Alerta Crítico: Seca extrema detectada no lençol freático.";
    }
    if (fazenda.emissoesGEE > 70) {
        msg = "⚠️ Multa Ecológica: Suas emissões de GEE ultrapassaram o teto legal. -R$50/dia.";
        fazenda.caixa -= 50;
    }

    document.getElementById("txt-alerta").innerText = msg;
}

// Lógica de Tomada de Decisão: Cultivos
function acaoCultivar(tipo) {
    if (tipo === 'monocultura') {
        if (fazenda.reservaAgua < 15) return alert("Sem água suficiente para irrigar a monocultura!");
        
        fazenda.caixa += 350; // Retorno financeiro alto a curto prazo
        fazenda.saudeSolo -= 20; // Degradação violenta do solo
        fazenda.reservaAgua -= 15;
        fazenda.emissoesGEE += 15; // Logística pesada e química poluem
        document.getElementById("txt-alerta").innerText = "Monocultura colhida. Lucro alto, mas o solo sofreu forte impacto.";
    } 
    else if (tipo === 'rotabio') {
        if (fazenda.reservaAgua < 8) return alert("Água insuficiente para a rotação biológica!");
        
        fazenda.caixa += 180; // Lucro menor, porém constante
        fazenda.saudeSolo += 10; // Recupera o nitrogênio do solo
        fazenda.reservaAgua -= 8;
        fazenda.creditosCarbono += 5;
        document.getElementById("txt-alerta").innerText = "Colheita orgânica realizada com rotação de leguminosas. O solo se regenerou.";
    }
    atualizarPainel();
}

// Lógica de Tomada de Decisão: Infraestrutura (Investimentos de Longo Prazo)
function acaoInfra(tipo) {
    if (tipo === 'agrofloresta' && !fazenda.modificadores.agrofloresta) {
        if (fazenda.caixa < 600) return alert("Saldo insuficiente (R$ 600 necessário).");
        fazenda.caixa -= 600;
        fazenda.modificadores.agrofloresta = true;
        document.getElementById("txt-alerta").innerText = "Sistema Agroflorestal implantado! Solo e créditos de carbono subindo de forma contínua.";
    } 
    else if (tipo === 'gotejamento' && !fazenda.modificadores.gotejamento) {
        if (fazenda.caixa < 400) return alert("Saldo insuficiente (R$ 400 necessário).");
        fazenda.caixa -= 400;
        fazenda.modificadores.gotejamento = true;
        document.getElementById("txt-alerta").innerText = "Irrigação automatizada por gotejamento ativa. Economia de água drástica ativada.";
    } else {
        alert("Esta melhoria de infraestrutura já está ativa na sua propriedade.");
    }
    atualizarPainel();
}

// Atualização Dinâmica da Interface (DOM)
function atualizarPainel() {
    // Normalização das variáveis entre limites matemáticos de 0 a 100
    fazenda.saudeSolo = Math.max(0, Math.min(100, fazenda.saudeSolo));
    fazenda.reservaAgua = Math.max(0, Math.min(100, fazenda.reservaAgua));
    fazenda.emissoesGEE = Math.max(0, Math.min(100, fazenda.emissoesGEE));

    // Injeção de valores na tela
    document.getElementById("txt-dia").innerText = fazenda.dia;
    document.getElementById("txt-estacao").innerText = "Estação: " + estacoes[Math.floor((fazenda.dia % 360) / 90)];
    document.getElementById("txt-moeda").innerText = Math.floor(fazenda.caixa);
    document.getElementById("txt-carbono").innerText = fazenda.creditosCarbono.toFixed(1);

    document.getElementById("val-solo").innerText = Math.floor(fazenda.saudeSolo) + "%";
    document.getElementById("val-agua").innerText = Math.floor(fazenda.reservaAgua) + "%";
    document.getElementById("val-gee").innerText = Math.floor(fazenda.emissoesGEE) + "%";

    // Modificação das larguras das barras CSS via JS
    document.getElementById("bar-solo").style.width = fazenda.saudeSolo + "%";
    document.getElementById("bar-agua").style.width = fazenda.reservaAgua + "%";
    document.getElementById("bar-gee").style.width = fazenda.emissoesGEE + "%";
}

// Inicialização da primeira renderização
atualizarPainel();