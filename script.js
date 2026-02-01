const flashcards = [
    { q: "Qual é o objetivo principal da unidade curricular 'Arquitetura de Redes com IoT'?", a: "Desenvolver capacidades para utilizar serviços de redes locais e industriais, para aplicações em nuvens públicas e privadas." },
    { q: "Qual capacidade básica se refere à identificação das diferentes estruturas e arranjos de uma rede de computadores?", a: "Identificar as topologias empregadas nas redes de computadores." },
    { q: "Qual capacidade básica envolve a compreensão do modelo TCP/IP e sua função na comunicação entre sistemas?", a: "Identificar modelos e protocolo TCP/IP de rede e suas aplicações na comunicação entre sistemas computacionais." },
    { q: "A capacidade de 'Utilizar ativos e passivos' refere-se aos componentes que compõem o quê?", a: "Uma rede de computadores." },
    { q: "No contexto da Internet das Coisas, qual capacidade básica é necessária para ser aplicada?", a: "Aplicar arquitetura de hardware em IoT." },
    { q: "Qual capacidade básica é desenvolvida para configurar serviços como FTP, HTTP e RDP?", a: "Configurar os tipos de serviços fundamentais de redes." },
    { q: "Cite uma das capacidades socioemocionais a serem desenvolvidas no curso, relacionada ao gerenciamento pessoal.", a: "Demonstrar autogestão." },
    { q: "Qual capacidade socioemocional está relacionada à habilidade de analisar e interpretar informações de forma lógica?", a: "Demonstrar pensamento analítico." },
    { q: "A capacidade de reconhecer e gerir as próprias emoções e as dos outros é chamada de _____.", a: "Demonstrar inteligência emocional." },
    { q: "Qual capacidade socioemocional se refere à iniciativa e capacidade de realizar tarefas de forma independente?", a: "Demonstrar autonomia." },
    { q: "Que tipo de arquitetura de rede é caracterizada por um servidor central que atende às requisições de múltiplos clientes?", a: "Rede Cliente-Servidor." },
    { q: "Como é chamada a arquitetura de rede onde todos os computadores são iguais (pares) e podem atuar tanto como cliente quanto como servidor?", a: "Rede Peer-to-Peer (P2P)." },
    { q: "Qual arquitetura de rede é organizada de forma hierárquica, também sendo conhecida como 'Rede em Árvore'?", a: "Rede em Árvore (Hierárquica)." },
    { q: "Em qual tipo de arquitetura de rede os nós são conectados em um circuito fechado, passando os dados em uma única direção?", a: "Rede em Anel (Ring)." },
    { q: "Qual topologia de rede oferece alta redundância conectando cada nó a vários outros nós na rede?", a: "Rede em Malha (Mesh)." },
    { q: "Cite os dois principais meios de transmissão de dados listados no plano de curso.", a: "Cabeado e sem fio." },
    { q: "Além do endereçamento IPv4, qual outra versão do protocolo de endereçamento de internet é abordada no curso?", a: "Endereçamento de IPv6." },
    { q: "No contexto do protocolo TCP/IP, o que é utilizado para identificar os diferentes serviços e aplicações em execução em um dispositivo de rede?", a: "Portas." },
    { q: "O que significa a sigla MQTT?", a: "Message Queuing Telemetry Transport." },
    { q: "Qual é a principal aplicação do protocolo MQTT, conforme o plano de curso?", a: "É um protocolo de mensagens leve, ideal para aplicações de IoT (Internet das Coisas)." },
    { q: "Qual equipamento de rede é usado para interconectar diferentes redes e encaminhar pacotes de dados entre elas?", a: "Roteador." },
    { q: "Que equipamento de rede opera na camada de enlace de dados para conectar dispositivos na mesma rede local (LAN)?", a: "Switch." },
    { q: "Qual dispositivo é utilizado para fornecer conectividade a uma rede sem fio?", a: "Access Point." },
    { q: "Que equipamento de rede atua como um ponto de conexão entre uma rede local e uma rede externa, como a internet?", a: "Gateway." },
    { q: "Um _____ é um dispositivo de segurança de rede que monitora e filtra o tráfego de rede com base em um conjunto de regras de segurança.", a: "Firewall." },
    { q: "O que significa o termo I/O no contexto de arquitetura de hardware IoT?", a: "Inputs e Outputs (Entradas e Saídas)." },
    { q: "Quais componentes de hardware em um dispositivo IoT são responsáveis por coletar dados do ambiente físico?", a: "Sensores." },
    { q: "Qual componente da arquitetura de hardware IoT é considerado o 'cérebro' do dispositivo, executando as instruções?", a: "Processadores." },
    { q: "No hardware IoT, qual a diferença entre 'Memórias' e 'Armazenamento'?", a: "Memórias são tipicamente para armazenamento volátil (temporário), enquanto Armazenamento é para dados não voláteis (permanentes)." },
    { q: "Qual protocolo de serviço de rede é especificamente projetado para a transferência de arquivos?", a: "FTP (File Transfer Protocol)." },
    { q: "Qual protocolo é a base para a navegação na web e possui uma versão segura que criptografa os dados?", a: "HTTP/HTTPS (Hypertext Transfer Protocol/Seguro)." },
    { q: "Que protocolo permite que um usuário acesse e controle a área de trabalho de um computador remotamente?", a: "RDP (Remote Desktop Protocol)." },
    { q: "Qual estratégia de aprendizagem é recomendada para a trilha de Jogos e Dev nesta unidade curricular?", a: "Construir uma situação de aprendizagem que aborde implementar protocolos, resolver problemas de segurança, otimizar desempenho e conectar redes." },
    { q: "Qual o propósito de propor situações desafiadoras de modo gradativo durante o curso?", a: "Permitir que o aluno aplique o conhecimento adquirido de forma autônoma." },
    { q: "A qual módulo do curso de Técnico em Desenvolvimento de Sistemas pertence a unidade 'Arquitetura de Redes com IoT'?", a: "Módulo Básico." },
    { q: "Qual a carga horária total da unidade curricular 'Arquitetura de Redes com IoT'?", a: "75 horas." }
];

let currentIndex = 0;
let cards = [...flashcards];

const landingPage = document.getElementById('landing-page');
const mainContent = document.getElementById('main-content');
const bottomBar = document.getElementById('bottom-bar');
const startBtn = document.getElementById('start-btn');

const cardElement = document.getElementById('flashcard');
const questionText = document.getElementById('question-text');
const answerText = document.getElementById('answer-text');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const shuffleBtn = document.getElementById('shuffle-btn');
const downloadBtn = document.getElementById('download-btn');
const progressFill = document.getElementById('progress-fill');
const counterText = document.getElementById('counter');

function updateCard() {
    // Basic animation
    cardElement.classList.remove('flipped');
    cardElement.classList.add('card-anim');

    setTimeout(() => {
        questionText.textContent = cards[currentIndex].q;
        answerText.textContent = cards[currentIndex].a;
        cardElement.classList.remove('card-anim');
    }, 200);

    const progress = ((currentIndex + 1) / cards.length) * 100;
    progressFill.style.width = `${progress}%`;
    counterText.textContent = `${currentIndex + 1} / ${cards.length} cartões`;
}

function nextCard() {
    if (currentIndex < cards.length - 1) {
        currentIndex++;
        updateCard();
    }
}

function prevCard() {
    if (currentIndex > 0) {
        currentIndex--;
        updateCard();
    }
}

function shuffleCards() {
    cards = [...flashcards].sort(() => Math.random() - 0.5);
    currentIndex = 0;
    updateCard();
}

// Event Listeners
cardElement.addEventListener('click', () => {
    cardElement.classList.toggle('flipped');
});

const explainBtn = document.querySelector('.btn-explain');
explainBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const question = cards[currentIndex].q;
    const answer = cards[currentIndex].a;
    const query = encodeURIComponent(`Explique detalhadamente sobre: ${question}. Resposta esperada: ${answer}`);
    window.open(`https://www.google.com/search?q=${query}`, '_blank');
});

downloadBtn.addEventListener('click', (e) => {
    e.stopPropagation();

    // Ensure the card is showing the back (answer) for the download
    const wasFlipped = cardElement.classList.contains('flipped');
    if (!wasFlipped) {
        cardElement.classList.add('flipped');
    }

    // Wait for the flip animation if it wasn't flipped
    const delay = wasFlipped ? 0 : 600;

    setTimeout(() => {
        const cardToCapture = document.querySelector('.card-inner');

        html2canvas(cardToCapture, {
            backgroundColor: null,
            borderRadius: 48, // 3rem
            scale: 2, // Higher quality
            useCORS: true,
            logging: false
        }).then(canvas => {
            const link = document.createElement('a');
            link.download = `flashcard-${currentIndex + 1}.png`;
            link.href = canvas.toDataURL('image/png');
            link.click();
        });
    }, delay);
});

nextBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    nextCard();
});

prevBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    prevCard();
});

shuffleBtn.addEventListener('click', shuffleCards);

startBtn.addEventListener('click', () => {
    landingPage.classList.add('fade-out');
    setTimeout(() => {
        landingPage.classList.add('hidden');
        mainContent.classList.remove('hidden');
        bottomBar.classList.remove('hidden');
        updateCard(); // Refresh layout if needed
    }, 600);
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') nextCard();
    if (e.key === 'ArrowLeft') prevCard();
    if (e.key === ' ' || e.key === 'Enter') cardElement.classList.toggle('flipped');
});

// Initialize Lucide icons
lucide.createIcons();

// Initial load
updateCard();
