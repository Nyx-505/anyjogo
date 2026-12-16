// Estado inicial do jogo
let tempoSegundos = 15 * 60; // 15 minutos
let tensao = 75;
let credibilidade = 80;
let pistasDescobertas = {
  satelite: false,
  financeiro: false
};

// Atualiza o relógio a cada segundo
const relogioInterval = setInterval(() => {
  if (tempoSegundos > 0) {
    tempoSegundos--;
    atualizarHUD();
  } else {
    clearInterval(relogioInterval);
    tomarDecisao('tempo_esgotado');
  }
}, 1000);

function atualizarHUD() {
  const min = Math.floor(tempoSegundos / 60).toString().padStart(2, '0');
  const seg = (tempoSegundos % 60).toString().padStart(2, '0');
  document.getElementById('timer').textContent = `${min}:${seg}`;
  document.getElementById('tension').textContent = `${tensao}%`;
  document.getElementById('credibility').textContent = `${credibilidade}%`;
}

// Alternar entre abas de dados
function openTab(tabId, btnElement) {
  document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  
  document.getElementById(tabId).classList.add('active');
  btnElement.classList.add('active');
}

// Gastar tempo para aprofundar investigação com Kaelen Ross
function investigar(tipo) {
  if (tipo === 'satelite' && !pistasDescobertas.satelite) {
    tempoSegundos = Math.max(0, tempoSegundos - 180); // -3 minutos
    pistasDescobertas.satelite = true;
    document.getElementById('extra-satelite').classList.remove('hidden');
    document.getElementById('btn-inv-sat').disabled = true;
    document.getElementById('btn-inv-sat').textContent = "✔ Dados cruzados com sucesso";
    credibilidade += 5;
  }

  if (tipo === 'financeiro' && !pistasDescobertas.financeiro) {
    tempoSegundos = Math.max(0, tempoSegundos - 240); // -4 minutos
    pistasDescobertas.financeiro = true;
    document.getElementById('extra-financeiro').classList.remove('hidden');
    document.getElementById('btn-inv-fin').disabled = true;
    document.getElementById('btn-inv-fin').textContent = "✔ Manifesto rastreado";
    credibilidade += 10;
  }

  atualizarHUD();
}

// Lógica das decisões finais
function tomarDecisao(escolha) {
  clearInterval(relogioInterval);
  const modal = document.getElementById('result-modal');
  const title = document.getElementById('result-title');
  const text = document.getElementById('result-text');
  const stats = document.getElementById('result-stats');

  modal.classList.remove('hidden');

  if (escolha === 'tempo_esgotado') {
    tensao = 100;
    credibilidade -= 40;
    title.textContent = "⏰ TEMPO ESGOTADO — CRISE FORA DE CONTROLE";
    text.textContent = "Você demorou demais para apresentar um parecer. Sem dados concretos, o Almirante Thorne autorizou um bloqueio naval e um destróier de Valéria abriu fogo. A guerra no Ártico começou.";
  } 
  else if (escolha === 'guerra') {
    tensao = 100;
    credibilidade -= 35;
    title.textContent = "💥 ERRO DE ANÁLISE — ESCALADA MILITAR";
    text.textContent = "Você caiu na armadilha de Valéria. Ao mobilizar a frota da AAN sem checar os dados acústicos, deu ao Embaixador Volkov o pretexto perfeito para declarar legítima defesa. Dias depois, a imprensa descobriu que o Nautilus IV se autodestruiu.";
  } 
  else if (escolha === 'expor') {
    tensao = 40;
    credibilidade += 15;
    title.textContent = "🌐 VITÓRIA DIPLOMÁTICA — VERDADE REVELADA";
    text.textContent = pistasDescobertas.financeiro 
      ? "Brilhante, Clara! Você apresentou os áudios, os dados acústicos e a prova da venda da arma PEM. Valéria foi humilhada no Conselho de Segurança e a AetherCorp sofreu sanções globais."
      : "Você provou que o naufrágio foi sabotagem interna e evitou a guerra! Porém, como não rastreou a carga financeira antes da reunião, a AetherCorp escapou sem punição e continua operando nas sombras.";
  } 
  else if (escolha === 'chantagem') {
    tensao = 30;
    credibilidade -= 5;
    title.textContent = "🕵️ JOGO DE BASTIDORES — PAZ SILENCIOSA";
    text.textContent = "Você confrontou Viktor Volkov a portas fechadas com as gravações VHF. Sem saída, ele recuou a frota valeriana alegando 'falha mecânica' no Nautilus IV. A guerra foi evitada, mas o Secretário Lindqvist desconfia que você escondeu informações do Conselho.";
  } 
  else if (escolha === 'acordo') {
    tensao = 35;
    credibilidade += 5;
    title.textContent = "🤝 ALIANÇA SOMBRIA — O PACTO COM A AETHERCORP";
    text.textContent = "Você culpou apenas o governo de Valéria pelo incidente e omitiu as lanchas da AetherCorp. A crise foi encerrada e a Dra. Evelyn Zhao cumpriu a palavra, liberando acesso aos satélites privados da corporação para o próximo caso.";
  }

  stats.innerHTML = `
    <strong>Relatório Final da Missão:</strong><br>
    • Tensão Global Final: ${tensao}%<br>
    • Credibilidade da Diretora Clara: ${credibilidade}%<br>
    • Pistas Profundas Coletadas: ${(pistasDescobertas.satelite ? 1 : 0) + (pistasDescobertas.financeiro ? 1 : 0)} de 2
  `;
}