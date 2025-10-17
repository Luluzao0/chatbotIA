/* ========================================
   CHATBOT DE SUPORTE TÉCNICO - VERSÃO 2.0
   
   Sistema de diagnóstico inteligente com:
   - 8 fluxos de resolução de problemas
   - Diagnóstico por palavra-chave
   - Submenus interativos
   - Escalonamento para atendente humano
   - Histórico de conversas
   ======================================== */

// ========================================
// CONFIGURATION & STATE
// ========================================

const CONFIG_KEYS = {
    TICKETS: 'chatbot_tickets',
    HISTORY: 'chatbot_history',
    TICKET_COUNTER: 'chatbot_ticket_counter'
};

let currentState = {
    messages: [],
    isTyping: false,
    conversationId: null,
    currentFlow: null,
    flowStep: 0,
    userInfo: {
        name: '',
        department: '',
        problemType: '',
        attemptedSolutions: [],
        conversationSummary: []
    },
    waitingForInput: false,
    expectingAnswer: null
};

// ========================================
// DOM ELEMENTS
// ========================================

const elements = {
    messagesContainer: document.getElementById('messagesContainer'),
    messageInput: document.getElementById('messageInput'),
    sendBtn: document.getElementById('sendBtn'),
    quickActions: document.getElementById('quickActions'),
    historyBtn: document.getElementById('historyBtn'),
    historyModal: document.getElementById('historyModal'),
    closeModalBtn: document.getElementById('closeModalBtn'),
    historyList: document.getElementById('historyList'),
    clearHistoryBtn: document.getElementById('clearHistoryBtn'),
    exportHistoryBtn: document.getElementById('exportHistoryBtn')
};

// ========================================
// DIAGNOSTIC FLOWS - 8 REGRAS PRINCIPAIS
// ========================================

const DIAGNOSTIC_FLOWS = {
    WIFI: 'wifi',
    SLOW_PC: 'slow_pc',
    PRINTER: 'printer',
    BLUE_SCREEN: 'blue_screen',
    WINDOWS_UPDATE: 'windows_update',
    PERIPHERALS: 'peripherals',
    TASK_MANAGER: 'task_manager',
    RESTART: 'restart'
};

// ========================================
// INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    setupEventListeners();
    startNewConversation();
});

function initializeApp() {
    console.log('🤖 Chatbot de Suporte Técnico inicializando...');
    console.log('📋 8 fluxos de diagnóstico carregados');
    
    // Initialize ticket counter if not exists
    if (!loadFromStorage(CONFIG_KEYS.TICKET_COUNTER)) {
        saveToStorage(CONFIG_KEYS.TICKET_COUNTER, 1000);
    }
}

function setupEventListeners() {
    // Send message
    elements.sendBtn.addEventListener('click', handleSendMessage);
    elements.messageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    });

    // Quick actions
    document.querySelectorAll('.quick-action-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const action = btn.dataset.action;
            handleQuickAction(action);
        });
    });

    // History modal
    elements.historyBtn.addEventListener('click', openHistoryModal);
    elements.closeModalBtn.addEventListener('click', closeHistoryModal);
    elements.clearHistoryBtn.addEventListener('click', clearHistory);
    elements.exportHistoryBtn.addEventListener('click', exportHistory);

    // Click outside modal to close
    elements.historyModal.addEventListener('click', (e) => {
        if (e.target === elements.historyModal) {
            closeHistoryModal();
        }
    });
}

// ========================================
// MESSAGE HANDLING
// ========================================

async function handleSendMessage() {
    const text = elements.messageInput.value.trim();
    if (!text || currentState.isTyping) return;

    // Add user message
    addMessage(text, false);
    currentState.userInfo.conversationSummary.push({ role: 'user', text: text });
    elements.messageInput.value = '';
    hideQuickActions();

    // Show typing indicator
    showTypingIndicator();

    // Process message based on current state
    await new Promise(resolve => setTimeout(resolve, 800)); // Simulate thinking
    
    try {
        await processUserMessage(text);
    } catch (error) {
        removeTypingIndicator();
        addMessage(`Desculpe, ocorreu um erro. Tente novamente.`, true);
    }
}

async function processUserMessage(text) {
    const lowerText = text.toLowerCase();

    // Check if collecting user info for escalation
    if (currentState.expectingAnswer === 'user_info') {
        await collectUserInfo(text);
        return;
    }

    // If we're in a flow, continue it
    if (currentState.currentFlow) {
        await continueFlow(text);
        return;
    }

    // Detect problem type from keywords
    const detectedFlow = detectProblemType(lowerText);
    
    if (detectedFlow) {
        currentState.currentFlow = detectedFlow;
        currentState.flowStep = 0;
        await startDiagnosticFlow(detectedFlow);
    } else {
        // Ask for clarification
        removeTypingIndicator();
        addMessage(`Entendo que você precisa de ajuda. Poderia me dizer qual é o problema? 

Posso ajudar com:
🌐 Problemas de Wi-Fi/Internet
💻 Computador lento ou travando
🖨️ Impressora não funciona
🔵 Tela azul (erro do Windows)
🔄 Problemas com Windows Update
⌨️ Teclado ou mouse não responde
📊 Como abrir o Gerenciador de Tarefas
🔄 Reiniciar o computador com segurança

**Ou digite "atendente" para falar com um humano.**`, true);
    }
}

function handleQuickAction(action) {
    const messages = {
        internet: 'Estou com problemas na internet, a conexão não funciona',
        lento: 'Meu computador está muito lento e travando',
        impressora: 'A impressora não está imprimindo',
        senha: 'Como abrir o gerenciador de tarefas?'
    };

    const text = messages[action];
    if (text) {
        elements.messageInput.value = text;
        handleSendMessage();
    }
}

// ========================================
// PROBLEM DETECTION
// ========================================

function detectProblemType(text) {
    // Wi-Fi / Internet
    if (text.includes('wifi') || text.includes('wi-fi') || text.includes('internet') || 
        text.includes('conexão') || text.includes('conexao') || text.includes('rede')) {
        currentState.userInfo.problemType = 'Wi-Fi/Internet';
        return DIAGNOSTIC_FLOWS.WIFI;
    }

    // Computador lento/travando
    if (text.includes('lento') || text.includes('travando') || text.includes('trava') || 
        text.includes('lentidão') || text.includes('lentidao') || text.includes('devagar')) {
        currentState.userInfo.problemType = 'Computador Lento';
        return DIAGNOSTIC_FLOWS.SLOW_PC;
    }

    // Impressora
    if (text.includes('impressora') || text.includes('imprimir') || text.includes('print')) {
        currentState.userInfo.problemType = 'Impressora';
        return DIAGNOSTIC_FLOWS.PRINTER;
    }

    // Tela azul
    if (text.includes('tela azul') || text.includes('blue screen') || text.includes('bsod') || 
        text.includes('erro azul')) {
        currentState.userInfo.problemType = 'Tela Azul (BSOD)';
        return DIAGNOSTIC_FLOWS.BLUE_SCREEN;
    }

    // Windows Update
    if (text.includes('atualização') || text.includes('atualizacao') || text.includes('update') || 
        text.includes('windows update')) {
        currentState.userInfo.problemType = 'Windows Update';
        return DIAGNOSTIC_FLOWS.WINDOWS_UPDATE;
    }

    // Teclado/Mouse
    if (text.includes('teclado') || text.includes('mouse') || text.includes('não responde') || 
        text.includes('nao responde') || text.includes('não funciona')) {
        currentState.userInfo.problemType = 'Teclado/Mouse';
        return DIAGNOSTIC_FLOWS.PERIPHERALS;
    }

    // Gerenciador de Tarefas
    if (text.includes('gerenciador') || text.includes('tarefas') || text.includes('task manager')) {
        currentState.userInfo.problemType = 'Gerenciador de Tarefas';
        return DIAGNOSTIC_FLOWS.TASK_MANAGER;
    }

    // Reiniciar
    if (text.includes('reiniciar') || text.includes('restart') || text.includes('reboot')) {
        currentState.userInfo.problemType = 'Reiniciar Computador';
        return DIAGNOSTIC_FLOWS.RESTART;
    }

    return null;
}

// ========================================
// DIAGNOSTIC FLOW HANDLER
// ========================================

async function startDiagnosticFlow(flowType) {
    currentState.flowStep = 0;
    
    switch (flowType) {
        case DIAGNOSTIC_FLOWS.WIFI:
            await wifiFlow(0);
            break;
        case DIAGNOSTIC_FLOWS.SLOW_PC:
            await slowPcFlow(0);
            break;
        case DIAGNOSTIC_FLOWS.PRINTER:
            await printerFlow(0);
            break;
        case DIAGNOSTIC_FLOWS.BLUE_SCREEN:
            await blueScreenFlow(0);
            break;
        case DIAGNOSTIC_FLOWS.WINDOWS_UPDATE:
            await windowsUpdateFlow(0);
            break;
        case DIAGNOSTIC_FLOWS.PERIPHERALS:
            await peripheralsFlow(0);
            break;
        case DIAGNOSTIC_FLOWS.TASK_MANAGER:
            await taskManagerFlow(0);
            break;
        case DIAGNOSTIC_FLOWS.RESTART:
            await restartFlow(0);
            break;
    }
}

async function continueFlow(userResponse) {
    const lowerResponse = userResponse.toLowerCase();
    
    // Check if user wants to escalate
    if (lowerResponse.includes('atendente') || lowerResponse.includes('humano') || 
        lowerResponse.includes('pessoa') || lowerResponse.includes('falar com alguém')) {
        await escalateToHuman();
        return;
    }

    currentState.flowStep++;
    
    switch (currentState.currentFlow) {
        case DIAGNOSTIC_FLOWS.WIFI:
            await wifiFlow(currentState.flowStep, lowerResponse);
            break;
        case DIAGNOSTIC_FLOWS.SLOW_PC:
            await slowPcFlow(currentState.flowStep, lowerResponse);
            break;
        case DIAGNOSTIC_FLOWS.PRINTER:
            await printerFlow(currentState.flowStep, lowerResponse);
            break;
        case DIAGNOSTIC_FLOWS.BLUE_SCREEN:
            await blueScreenFlow(currentState.flowStep, lowerResponse);
            break;
        case DIAGNOSTIC_FLOWS.WINDOWS_UPDATE:
            await windowsUpdateFlow(currentState.flowStep, lowerResponse);
            break;
        case DIAGNOSTIC_FLOWS.PERIPHERALS:
            await peripheralsFlow(currentState.flowStep, lowerResponse);
            break;
        case DIAGNOSTIC_FLOWS.TASK_MANAGER:
            await taskManagerFlow(currentState.flowStep, lowerResponse);
            break;
        case DIAGNOSTIC_FLOWS.RESTART:
            await restartFlow(currentState.flowStep, lowerResponse);
            break;
    }
}

// ========================================
// FLUXO 1: WI-FI / INTERNET
// ========================================

async function wifiFlow(step, userResponse) {
    removeTypingIndicator();
    
    switch (step) {
        case 0:
            addMessage(`Vou ajudá-lo com o problema de internet! 🌐

Primeiro, me diga: **seu Wi-Fi está ligado?** (Sim/Não)`, true);
            currentState.userInfo.attemptedSolutions.push('Iniciado diagnóstico de Wi-Fi');
            break;

        case 1:
            if (userResponse.includes('não') || userResponse.includes('nao')) {
                addMessage(`Por favor, ligue o Wi-Fi:
1. Clique no ícone de rede na barra de tarefas
2. Ative o Wi-Fi
3. Selecione sua rede

**Conseguiu ligar o Wi-Fi?** (Sim/Não)`, true);
                currentState.userInfo.attemptedSolutions.push('Orientado a ligar Wi-Fi');
            } else {
                addMessage(`Ótimo! O Wi-Fi está ligado. 

**Você está vendo sua rede Wi-Fi na lista de redes disponíveis?** (Sim/Não)`, true);
                currentState.userInfo.attemptedSolutions.push('Wi-Fi estava ligado');
            }
            break;

        case 2:
            if (userResponse.includes('sim')) {
                addMessage(`Perfeito! **Você consegue se conectar à rede?** (Sim/Não)`, true);
            } else {
                addMessage(`Vou sugerir reiniciar o roteador:

**Passo a passo:**
1. Desligue o roteador da tomada
2. Aguarde 30 segundos
3. Ligue novamente
4. Aguarde 2 minutos para estabilizar

**Isso resolveu o problema?** (Sim/Não)`, true);
                currentState.userInfo.attemptedSolutions.push('Sugerido reiniciar roteador');
            }
            break;

        case 3:
            if (userResponse.includes('sim')) {
                addMessage(`🎉 Excelente! Problema resolvido com sucesso!

Seu Wi-Fi está funcionando. Se precisar de mais ajuda, estou aqui!

**Há algo mais em que posso ajudar?** (Sim/Não)`, true);
                currentState.userInfo.attemptedSolutions.push('Problema resolvido - Wi-Fi funcionando');
                currentState.currentFlow = null;
            } else {
                addMessage(`Entendo. Vou encaminhar seu caso para um técnico especializado. 

**Vou transferir você para um atendente humano agora. Ok?** (Sim)`, true);
                currentState.userInfo.attemptedSolutions.push('Não resolvido - necessita atendente');
            }
            break;

        case 4:
            await escalateToHuman();
            break;
    }
}

// ========================================
// FLUXO 2: COMPUTADOR LENTO/TRAVANDO
// ========================================

async function slowPcFlow(step, userResponse) {
    removeTypingIndicator();
    
    switch (step) {
        case 0:
            addMessage(`Vou ajudá-lo a melhorar o desempenho do seu computador! 💻

Primeiro, **há quanto tempo seu PC está lento?** (Horas/Dias/Semanas)`, true);
            currentState.userInfo.attemptedSolutions.push('Iniciado diagnóstico de PC lento');
            break;

        case 1:
            addMessage(`Entendi. Vamos verificar alguns pontos:

**Você tem muitos programas abertos agora?** (Sim/Não)`, true);
            currentState.userInfo.attemptedSolutions.push(`Duração do problema: ${userResponse}`);
            break;

        case 2:
            if (userResponse.includes('sim')) {
                addMessage(`Vou ensinar a fechar programas desnecessários:

**Como abrir o Gerenciador de Tarefas:**
1. Pressione **Ctrl + Shift + Esc**
2. Na aba "Processos", veja o uso de CPU e Memória
3. Selecione programas que você não está usando
4. Clique em "Finalizar tarefa"

**Isso melhorou o desempenho?** (Sim/Não)`, true);
                currentState.userInfo.attemptedSolutions.push('Orientado a fechar programas via Gerenciador de Tarefas');
            } else {
                addMessage(`**Seu computador reiniciou recentemente?** (Sim/Não)`, true);
            }
            break;

        case 3:
            if (userResponse.includes('sim')) {
                addMessage(`🎉 Ótimo! Problema resolvido!

**Dicas para manter o PC rápido:**
• Feche programas não utilizados
• Limpe arquivos temporários regularmente
• Mantenha o Windows atualizado

**Posso ajudar com mais alguma coisa?** (Sim/Não)`, true);
                currentState.userInfo.attemptedSolutions.push('Problema resolvido');
                currentState.currentFlow = null;
            } else {
                addMessage(`Vamos tentar reiniciar o computador:

**Um reinício pode resolver problemas de lentidão.**

Deseja que eu te oriente a reiniciar com segurança? (Sim/Não)`, true);
                currentState.userInfo.attemptedSolutions.push('Sugerido reiniciar');
            }
            break;

        case 4:
            if (userResponse.includes('sim')) {
                await restartFlow(0);
                currentState.currentFlow = DIAGNOSTIC_FLOWS.RESTART;
            } else {
                await escalateToHuman();
            }
            break;
    }
}

// ========================================
// FLUXO 3: IMPRESSORA
// ========================================

async function printerFlow(step, userResponse) {
    removeTypingIndicator();
    
    switch (step) {
        case 0:
            addMessage(`Vou ajudá-lo com a impressora! 🖨️

**A impressora está ligada e conectada ao computador?** (Sim/Não)`, true);
            currentState.userInfo.attemptedSolutions.push('Iniciado diagnóstico de impressora');
            break;

        case 1:
            if (userResponse.includes('não') || userResponse.includes('nao')) {
                addMessage(`Por favor, verifique:
1. A impressora está plugada na tomada?
2. O botão de ligar está pressionado?
3. O cabo USB está conectado ao PC?

**Agora está tudo conectado?** (Sim/Não)`, true);
                currentState.userInfo.attemptedSolutions.push('Orientado a verificar conexões');
            } else {
                addMessage(`Ótimo! **A impressora tem papel e tinta/toner?** (Sim/Não)`, true);
                currentState.userInfo.attemptedSolutions.push('Impressora está ligada e conectada');
            }
            break;

        case 2:
            if (userResponse.includes('não') || userResponse.includes('nao')) {
                addMessage(`Por favor, adicione papel na bandeja e verifique o nível de tinta/toner.

**Agora está tudo ok?** (Sim/Não)`, true);
                currentState.userInfo.attemptedSolutions.push('Orientado a verificar papel e tinta');
            } else {
                addMessage(`Vamos limpar a fila de impressão:

**Passos:**
1. Digite "impressoras" na busca do Windows
2. Abra "Impressoras e scanners"
3. Selecione sua impressora
4. Clique em "Abrir fila de impressão"
5. Clique em "Impressora" → "Cancelar todos os documentos"

**Conseguiu fazer isso?** (Sim/Não)`, true);
                currentState.userInfo.attemptedSolutions.push('Orientado a limpar fila de impressão');
            }
            break;

        case 3:
            if (userResponse.includes('sim')) {
                addMessage(`Agora tente imprimir uma página de teste:

1. Vá em "Impressoras e scanners"
2. Selecione sua impressora
3. Clique em "Gerenciar"
4. Clique em "Imprimir página de teste"

**A impressora imprimiu?** (Sim/Não)`, true);
                currentState.userInfo.attemptedSolutions.push('Orientado a imprimir página de teste');
            } else {
                addMessage(`Vou transferir você para um técnico que pode ajudar melhor.

**Prosseguir com atendente humano?** (Sim)`, true);
            }
            break;

        case 4:
            if (userResponse.includes('sim')) {
                addMessage(`🎉 Perfeito! Impressora funcionando!

Se precisar de mais ajuda, estou aqui!

**Posso ajudar com mais algo?** (Sim/Não)`, true);
                currentState.userInfo.attemptedSolutions.push('Problema resolvido - Impressora funcionando');
                currentState.currentFlow = null;
            } else {
                await escalateToHuman();
            }
            break;

        case 5:
            await escalateToHuman();
            break;
    }
}

// ========================================
// FLUXO 4: TELA AZUL (BSOD)
// ========================================

async function blueScreenFlow(step, userResponse) {
    removeTypingIndicator();
    
    switch (step) {
        case 0:
            addMessage(`Vou ajudá-lo com o erro de tela azul! 🔵

**Você conseguiu anotar o código de erro que apareceu?** (Sim/Não)

Exemplo: SYSTEM_THREAD_EXCEPTION_NOT_HANDLED`, true);
            currentState.userInfo.attemptedSolutions.push('Iniciado diagnóstico de Tela Azul');
            break;

        case 1:
            if (userResponse.includes('sim') || userResponse.length > 10) {
                addMessage(`Obrigado pela informação: "${userResponse}"

**A tela azul aparece sempre que você faz algo específico?** (Ex: abre um programa, joga, etc.)`, true);
                currentState.userInfo.attemptedSolutions.push(`Código de erro: ${userResponse}`);
            } else {
                addMessage(`Sem problemas. **A tela azul aparece com frequência ou foi só uma vez?** (Frequente/Uma vez)`, true);
            }
            break;

        case 2:
            addMessage(`Entendi. Vamos tentar algumas soluções básicas:

**Você instalou algum programa novo recentemente?** (Sim/Não)`, true);
            currentState.userInfo.attemptedSolutions.push(`Frequência: ${userResponse}`);
            break;

        case 3:
            if (userResponse.includes('sim')) {
                addMessage(`O novo programa pode estar causando o problema.

**Recomendo desinstalá-lo:**
1. Abra "Configurações" do Windows
2. Vá em "Aplicativos"
3. Encontre o programa recente
4. Clique em "Desinstalar"

**Conseguiu desinstalar?** (Sim/Não)`, true);
                currentState.userInfo.attemptedSolutions.push('Orientado a desinstalar programa recente');
            } else {
                addMessage(`Vamos verificar atualizações do Windows:

1. Abra "Configurações"
2. Vá em "Windows Update"
3. Clique em "Verificar atualizações"
4. Instale todas as atualizações disponíveis

**O Windows está atualizado?** (Sim/Não)`, true);
                currentState.userInfo.attemptedSolutions.push('Orientado a verificar atualizações');
            }
            break;

        case 4:
            addMessage(`A tela azul é um problema complexo que pode ter várias causas (drivers, hardware, sistema).

**Recomendo que um técnico especializado analise seu computador.**

Vou transferir você agora. **Ok?** (Sim)`, true);
            currentState.userInfo.attemptedSolutions.push('Caso complexo - necessita técnico especializado');
            break;

        case 5:
            await escalateToHuman();
            break;
    }
}

// ========================================
// FLUXO 5: WINDOWS UPDATE
// ========================================

async function windowsUpdateFlow(step, userResponse) {
    removeTypingIndicator();
    
    switch (step) {
        case 0:
            addMessage(`Vou ajudá-lo com o Windows Update! 🔄

**Qual é o problema específico?**
1. Atualização não inicia
2. Atualização travada
3. Erro ao instalar
4. Outro

Digite o número ou descreva o problema.`, true);
            currentState.userInfo.attemptedSolutions.push('Iniciado diagnóstico de Windows Update');
            break;

        case 1:
            currentState.userInfo.attemptedSolutions.push(`Problema: ${userResponse}`);
            addMessage(`Entendi o problema. Vamos tentar soluções básicas:

**Primeiro, reinicie o serviço do Windows Update:**

1. Pressione **Win + R**
2. Digite: **services.msc**
3. Encontre "Windows Update"
4. Clique com botão direito → "Reiniciar"

**Conseguiu fazer isso?** (Sim/Não)`, true);
            currentState.userInfo.attemptedSolutions.push('Orientado a reiniciar serviço Windows Update');
            break;

        case 2:
            if (userResponse.includes('sim')) {
                addMessage(`Ótimo! Agora tente verificar atualizações novamente:

1. Abra "Configurações"
2. Vá em "Windows Update"
3. Clique em "Verificar atualizações"

**O Windows Update está funcionando agora?** (Sim/Não)`, true);
            } else {
                addMessage(`Vamos tentar executar a ferramenta de solução de problemas:

1. Abra "Configurações"
2. Vá em "Sistema" → "Solução de problemas"
3. Clique em "Windows Update"
4. Execute a solução de problemas

**Isso resolveu?** (Sim/Não)`, true);
                currentState.userInfo.attemptedSolutions.push('Orientado a usar solucionador de problemas');
            }
            break;

        case 3:
            if (userResponse.includes('sim')) {
                addMessage(`🎉 Excelente! Windows Update funcionando!

**Lembre-se de manter seu Windows sempre atualizado para segurança e estabilidade.**

Posso ajudar com mais algo? (Sim/Não)`, true);
                currentState.userInfo.attemptedSolutions.push('Problema resolvido');
                currentState.currentFlow = null;
            } else {
                addMessage(`O Windows Update pode ter problemas mais complexos.

**Vou transferir você para um técnico especializado que pode fazer uma análise mais profunda.**

Prosseguir? (Sim)`, true);
            }
            break;

        case 4:
            await escalateToHuman();
            break;
    }
}

// ========================================
// FLUXO 6: TECLADO/MOUSE
// ========================================

async function peripheralsFlow(step, userResponse) {
    removeTypingIndicator();
    
    switch (step) {
        case 0:
            addMessage(`Vou ajudá-lo com teclado/mouse! ⌨️🖱️

**Qual dispositivo não está respondendo?**
1. Teclado
2. Mouse
3. Ambos

Digite o número.`, true);
            currentState.userInfo.attemptedSolutions.push('Iniciado diagnóstico de periféricos');
            break;

        case 1:
            const device = userResponse.includes('1') ? 'teclado' : userResponse.includes('2') ? 'mouse' : 'ambos';
            currentState.userInfo.attemptedSolutions.push(`Dispositivo: ${device}`);
            
            addMessage(`**O ${device} é com fio (USB) ou sem fio (wireless)?** (Fio/Sem fio)`, true);
            break;

        case 2:
            if (userResponse.includes('sem fio') || userResponse.includes('wireless')) {
                addMessage(`Para dispositivos sem fio, verifique:

1. **As pilhas/bateria estão carregadas?**
2. **O receptor USB está conectado ao PC?**
3. **O dispositivo está ligado?**

**Tudo está ok?** (Sim/Não)`, true);
                currentState.userInfo.attemptedSolutions.push('Dispositivo sem fio - verificando bateria e conexão');
            } else {
                addMessage(`Para dispositivos com fio:

**Tente reconectar o cabo USB:**
1. Remova o cabo USB
2. Aguarde 10 segundos
3. Conecte em outra porta USB

**Funcionou?** (Sim/Não)`, true);
                currentState.userInfo.attemptedSolutions.push('Dispositivo com fio - reconectando USB');
            }
            break;

        case 3:
            if (userResponse.includes('sim')) {
                addMessage(`🎉 Ótimo! Dispositivo funcionando!

**Dica:** Se for sem fio, mantenha sempre pilhas extras disponíveis.

Posso ajudar com mais algo? (Sim/Não)`, true);
                currentState.userInfo.attemptedSolutions.push('Problema resolvido');
                currentState.currentFlow = null;
            } else {
                addMessage(`Vamos tentar atualizar os drivers:

1. Pressione **Win + X**
2. Selecione "Gerenciador de Dispositivos"
3. Expanda "Teclados" ou "Mouses"
4. Clique com botão direito no dispositivo
5. Selecione "Atualizar driver"

**Isso resolveu?** (Sim/Não)`, true);
                currentState.userInfo.attemptedSolutions.push('Orientado a atualizar drivers');
            }
            break;

        case 4:
            if (userResponse.includes('sim')) {
                addMessage(`🎉 Perfeito! Funcionando agora!

Qualquer problema, estou aqui! 

Mais alguma coisa? (Sim/Não)`, true);
                currentState.userInfo.attemptedSolutions.push('Problema resolvido após atualizar drivers');
                currentState.currentFlow = null;
            } else {
                addMessage(`Pode ser um problema de hardware.

**Vou transferir você para um técnico que pode testar o dispositivo.**

Ok? (Sim)`, true);
            }
            break;

        case 5:
            await escalateToHuman();
            break;
    }
}

// ========================================
// FLUXO 7: GERENCIADOR DE TAREFAS
// ========================================

async function taskManagerFlow(step, userResponse) {
    removeTypingIndicator();
    
    switch (step) {
        case 0:
            addMessage(`Vou ensinar como abrir o Gerenciador de Tarefas! 📊

**Existem 3 maneiras fáceis:**

**Método 1 (Mais rápido):**
Pressione: **Ctrl + Shift + Esc**

**Método 2:**
Pressione: **Ctrl + Alt + Delete**
Depois selecione "Gerenciador de Tarefas"

**Método 3:**
Clique com botão direito na barra de tarefas
Selecione "Gerenciador de Tarefas"

**Conseguiu abrir?** (Sim/Não)`, true);
            currentState.userInfo.attemptedSolutions.push('Orientado métodos de abrir Gerenciador de Tarefas');
            break;

        case 1:
            if (userResponse.includes('sim')) {
                addMessage(`🎉 Perfeito!

**O Gerenciador de Tarefas permite:**
• Ver uso de CPU, Memória e Disco
• Fechar programas travados
• Ver programas que iniciam com o Windows
• Monitorar desempenho do sistema

**Quer saber como usar alguma dessas funções?** (Sim/Não)`, true);
                currentState.userInfo.attemptedSolutions.push('Gerenciador de Tarefas aberto com sucesso');
            } else {
                addMessage(`Sem problemas. **Qual método você tentou?** (1, 2 ou 3)`, true);
            }
            break;

        case 2:
            if (userResponse.includes('sim')) {
                addMessage(`**O que você quer fazer?**
1. Fechar programa travado
2. Ver o que está consumindo recursos
3. Desabilitar programas da inicialização
4. Nada específico, só queria saber abrir

Digite o número.`, true);
            } else {
                addMessage(`Entendido! Você já sabe abrir o Gerenciador de Tarefas agora! ✅

Se precisar de ajuda com outra coisa, me avise!

**Posso ajudar com mais algo?** (Sim/Não)`, true);
                currentState.currentFlow = null;
            }
            break;

        case 3:
            const option = userResponse.includes('1') ? 'fechar' : userResponse.includes('2') ? 'recursos' : userResponse.includes('3') ? 'inicializacao' : 'nada';
            
            if (option === 'fechar') {
                addMessage(`**Para fechar programa travado:**
1. Na aba "Processos"
2. Encontre o programa travado
3. Clique nele
4. Clique em "Finalizar tarefa"

Pronto! ✅ Posso ajudar com mais algo? (Sim/Não)`, true);
            } else if (option === 'recursos') {
                addMessage(`**Para ver uso de recursos:**
1. Vá na aba "Desempenho"
2. Veja gráficos de CPU, Memória, Disco e Rede
3. Na aba "Processos", ordene por "CPU" ou "Memória"

Assim você vê o que está consumindo mais! ✅ 

Mais alguma coisa? (Sim/Não)`, true);
            } else if (option === 'inicializacao') {
                addMessage(`**Para gerenciar inicialização:**
1. Vá na aba "Inicializar"
2. Veja programas que abrem com o Windows
3. Clique no programa que quer desabilitar
4. Clique em "Desabilitar"

Isso acelera a inicialização do PC! ✅

Posso ajudar com mais algo? (Sim/Não)`, true);
            } else {
                addMessage(`Ok! Agora você sabe abrir o Gerenciador de Tarefas! 📊✅

Qualquer dúvida, estou aqui!

**Mais alguma coisa?** (Sim/Não)`, true);
            }
            currentState.currentFlow = null;
            break;

        case 4:
            if (userResponse.includes('sim')) {
                currentState.currentFlow = null;
                currentState.flowStep = 0;
                addMessage(`Claro! **O que você precisa?** Descreva seu problema.`, true);
            } else {
                addMessage(`Perfeito! Até logo! 👋`, true);
                currentState.currentFlow = null;
            }
            break;
    }
}

// ========================================
// FLUXO 8: REINICIAR COMPUTADOR
// ========================================

async function restartFlow(step, userResponse) {
    removeTypingIndicator();
    
    switch (step) {
        case 0:
            addMessage(`Vou orientá-lo a reiniciar o computador com segurança! 🔄

**IMPORTANTE:** Salve todos os arquivos abertos antes de reiniciar!

**Você já salvou tudo?** (Sim/Não)`, true);
            currentState.userInfo.attemptedSolutions.push('Iniciado processo de reinicialização');
            break;

        case 1:
            if (userResponse.includes('sim')) {
                addMessage(`Perfeito! Agora vamos reiniciar:

**Método 1 (Recomendado):**
1. Clique no botão Iniciar (Windows)
2. Clique no ícone de energia ⚡
3. Selecione "Reiniciar"

**Método 2 (Alternativo):**
1. Pressione **Alt + F4** na área de trabalho
2. Selecione "Reiniciar" no menu
3. Clique em "OK"

**Método 3 (Teclado):**
1. Pressione **Ctrl + Alt + Delete**
2. Clique no ícone de energia no canto inferior direito
3. Selecione "Reiniciar"

**Qual método você vai usar?** (1, 2 ou 3)`, true);
                currentState.userInfo.attemptedSolutions.push('Arquivos salvos - orientando reinicialização');
            } else {
                addMessage(`**Por favor, salve seus arquivos primeiro!**

Feche todos os programas e salve documentos, planilhas, etc.

**Quando terminar, me avise!** (Pronto)`, true);
            }
            break;

        case 2:
            if (userResponse.includes('pronto')) {
                addMessage(`Ótimo! Agora siga os passos que enviei anteriormente para reiniciar.

**Escolha um dos 3 métodos.** Qual vai usar? (1, 2 ou 3)`, true);
            } else {
                addMessage(`Perfeito! O computador vai reiniciar agora. ⏳

**Aguarde o Windows reiniciar completamente** (pode levar 2-5 minutos).

Quando voltar, teste se o problema foi resolvido!

**Se precisar de mais ajuda depois, é só me chamar!** 👋`, true);
                currentState.userInfo.attemptedSolutions.push('Computador reiniciado');
                currentState.currentFlow = null;
            }
            break;

        case 3:
            addMessage(`O computador vai reiniciar agora! ⚡

**Após reiniciar, teste se o problema foi resolvido.**

Se precisar de mais ajuda, estarei aqui! 👋`, true);
            currentState.userInfo.attemptedSolutions.push('Processo de reinicialização concluído');
            currentState.currentFlow = null;
            break;
    }
}

// ========================================
// ESCALATION TO HUMAN AGENT
// ========================================

async function escalateToHuman() {
    removeTypingIndicator();
    
    addMessage(`Entendo que não conseguimos resolver seu problema. 😔

Vou transferir você para um **atendente humano** que terá acesso a todo nosso histórico de conversa e poderá ajudá-lo melhor.

**Por favor, me informe seu nome e departamento para o chamado:**

Exemplo: "João Silva - TI"`, true);
    
    currentState.expectingAnswer = 'user_info';
    currentState.currentFlow = 'escalation';
    currentState.flowStep = 0;
}

async function collectUserInfo(text) {
    if (currentState.flowStep === 0) {
        // Collect name and department
        currentState.userInfo.name = text;
        currentState.flowStep++;
        
        removeTypingIndicator();
        addMessage(`Obrigado, ${text.split('-')[0].trim()}! 

Vou gerar um chamado agora com todas as informações da nossa conversa.

**✅ Chamado criado!** Um técnico entrará em contato em breve.

Você pode acompanhar o status do chamado na **página do atendente**.`, true);
        
        // Create ticket
        await createTicket();
        
        // Reset state
        setTimeout(() => {
            addMessage(`Posso ajudar com mais alguma coisa? (Sim/Não)`, true);
            currentState.currentFlow = null;
            currentState.expectingAnswer = null;
        }, 2000);
    }
}

async function createTicket() {
    const ticketCounter = loadFromStorage(CONFIG_KEYS.TICKET_COUNTER) || 1000;
    const newTicketNumber = ticketCounter + 1;
    
    const ticket = {
        id: newTicketNumber,
        timestamp: new Date().toISOString(),
        date: new Date().toLocaleString('pt-BR'),
        userInfo: currentState.userInfo,
        messages: currentState.messages,
        status: 'Pendente',
        priority: determinePriority(currentState.userInfo.problemType),
        conversationSummary: generateConversationSummary()
    };
    
    // Save ticket
    const tickets = loadFromStorage(CONFIG_KEYS.TICKETS) || [];
    tickets.unshift(ticket);
    saveToStorage(CONFIG_KEYS.TICKETS, tickets);
    
    // Update counter
    saveToStorage(CONFIG_KEYS.TICKET_COUNTER, newTicketNumber);
    
    console.log(`✅ Ticket #${newTicketNumber} criado:`, ticket);
    
    return ticket;
}

function determinePriority(problemType) {
    const highPriority = ['Tela Azul (BSOD)', 'Computador Lento'];
    const mediumPriority = ['Wi-Fi/Internet', 'Impressora', 'Windows Update'];
    
    if (highPriority.includes(problemType)) return 'Alta';
    if (mediumPriority.includes(problemType)) return 'Média';
    return 'Baixa';
}

function generateConversationSummary() {
    return {
        problemType: currentState.userInfo.problemType,
        attemptedSolutions: currentState.userInfo.attemptedSolutions,
        totalMessages: currentState.messages.length,
        resolved: false,
        escalationReason: 'Não resolvido pelo chatbot'
    };
}

// ========================================
// UI FUNCTIONS (KEEPING EXISTING)
// ========================================
async function getOpenAIResponse_OLD_REMOVED(userMessage, context) {
    const apiKey = currentState.apiConfig.apiKey;
    const model = currentState.apiConfig.model;

    const systemPrompt = {
        role: 'system',
        content: `Você é um assistente de suporte técnico de TI especializado em resolver problemas comuns de informática. 
        Seja empático, claro e forneça soluções passo a passo. Use uma linguagem amigável e acessível.
        Sempre pergunte se o usuário conseguiu resolver o problema após dar uma solução.`
    };

    const messages = [systemPrompt, ...context, { role: 'user', content: userMessage }];

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            model: model,
            messages: messages,
            temperature: 0.7,
            max_tokens: 500
        })
    });

    if (!response.ok) {
        throw new Error(`OpenAI API error: ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
}

// Anthropic (Claude) Integration
async function getAnthropicResponse(userMessage, context) {
    const apiKey = currentState.apiConfig.apiKey;

    const systemPrompt = `Você é um assistente de suporte técnico de TI especializado em resolver problemas comuns de informática. 
    Seja empático, claro e forneça soluções passo a passo. Use uma linguagem amigável e acessível.`;

    const messages = context.map(msg => ({
        role: msg.role,
        content: msg.content
    }));
    messages.push({ role: 'user', content: userMessage });

    const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-api-key': apiKey,
            'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
            model: 'claude-3-sonnet-20240229',
            max_tokens: 1024,
            system: systemPrompt,
            messages: messages
        })
    });

    if (!response.ok) {
        throw new Error(`Anthropic API error: ${response.status}`);
    }

    const data = await response.json();
    return data.content[0].text;
}

// Groq Integration
async function getGroqResponse(userMessage, context) {
    const apiKey = currentState.apiConfig.apiKey;

    const systemPrompt = {
        role: 'system',
        content: `Você é um assistente de suporte técnico de TI especializado em resolver problemas comuns de informática. 
        Seja empático, claro e forneça soluções passo a passo. Use uma linguagem amigável e acessível.`
    };

    const messages = [systemPrompt, ...context, { role: 'user', content: userMessage }];

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            model: 'llama3-70b-8192',
            messages: messages,
            temperature: 0.7,
            max_tokens: 500
        })
    });

    if (!response.ok) {
        throw new Error(`Groq API error: ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
}

// Codehere Integration
async function getCodehereResponse(userMessage, context) {
    const apiKey = currentState.apiConfig.apiKey;

    const systemPrompt = {
        role: 'system',
        content: `Você é um assistente de suporte técnico de TI especializado em resolver problemas comuns de informática. 
        Seja empático, claro e forneça soluções passo a passo. Use uma linguagem amigável e acessível.`
    };

    const messages = [systemPrompt, ...context, { role: 'user', content: userMessage }];

    const response = await fetch('https://api.codehere.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            model: 'gpt-4o-mini',
            messages: messages,
            temperature: 0.7,
            max_tokens: 500
        })
    });

    if (!response.ok) {
        throw new Error(`Codehere API error: ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
}

// Mock Response (quando não há API configurada)
async function getMockResponse(userMessage, context) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000));

    const lowerMessage = userMessage.toLowerCase();

    // Check learning data first
    const learningData = loadFromStorage(CONFIG_KEYS.LEARNING_DATA) || {};
    for (const [key, response] of Object.entries(learningData)) {
        if (lowerMessage.includes(key.toLowerCase())) {
            return response;
        }
    }

    // Default responses based on keywords
    if (lowerMessage.includes('internet') || lowerMessage.includes('conexão') || lowerMessage.includes('wifi')) {
        return `Vou ajudá-lo com o problema de internet! 🌐

Por favor, siga estes passos:

1️⃣ Verifique se o cabo de rede está conectado corretamente
2️⃣ Reinicie o modem/roteador (desligue por 30 segundos)
3️⃣ Verifique se outros dispositivos estão conectados à rede
4️⃣ Tente desabilitar e reabilitar o adaptador de rede

O problema foi resolvido? Me avise se precisar de mais ajuda!`;
    }

    if (lowerMessage.includes('lento') || lowerMessage.includes('travando') || lowerMessage.includes('trava')) {
        return `Entendo sua frustração com o computador lento! 🐌

Vamos tentar resolver:

1️⃣ Feche programas não utilizados (Ctrl+Shift+Esc para abrir o Gerenciador de Tarefas)
2️⃣ Verifique o uso de memória RAM
3️⃣ Execute uma limpeza de disco
4️⃣ Verifique se há atualizações pendentes do Windows
5️⃣ Execute um scan por vírus/malware

Qual desses passos você gostaria que eu explicasse melhor?`;
    }

    if (lowerMessage.includes('impressora') || lowerMessage.includes('imprimir') || lowerMessage.includes('print')) {
        return `Problemas com impressora são bem comuns! 🖨️

Vamos verificar:

1️⃣ A impressora está ligada e conectada?
2️⃣ Há papel e tinta/toner suficientes?
3️⃣ Remova trabalhos de impressão pendentes
4️⃣ Reinicie o serviço de spooler de impressão
5️⃣ Se necessário, reinstale o driver da impressora

Qual é o comportamento específico que está acontecendo?`;
    }

    if (lowerMessage.includes('senha') || lowerMessage.includes('password') || lowerMessage.includes('login')) {
        return `Vou te ajudar a redefinir sua senha! 🔐

Siga estes passos:

1️⃣ Acesse a página de recuperação de senha
2️⃣ Informe seu e-mail corporativo
3️⃣ Verifique o código enviado por e-mail
4️⃣ Crie uma nova senha seguindo os requisitos de segurança

⚠️ Lembre-se: A senha deve ter no mínimo 8 caracteres, incluindo letras maiúsculas, minúsculas, números e símbolos.

Conseguiu acessar o email de recuperação?`;
    }

    if (lowerMessage.includes('sim') || lowerMessage.includes('resolvido') || lowerMessage.includes('funcionou')) {
        return `Ótimo! Fico muito feliz em ter ajudado! 🎉

Se precisar de qualquer outra assistência técnica, estou sempre por aqui. Há algo mais em que posso ajudar?`;
    }

    if (lowerMessage.includes('não') || lowerMessage.includes('nao') || lowerMessage.includes('ainda não')) {
        return `Entendo. Vou escalar seu chamado para um técnico especializado. 👨‍💻

Você receberá um retorno em até 2 horas. Por favor, forneça mais detalhes sobre o problema para que possamos ajudá-lo melhor:

• O que exatamente acontece?
• Quando o problema começou?
• Já tentou alguma solução antes?`;
    }

    if (lowerMessage.includes('obrigado') || lowerMessage.includes('obrigada') || lowerMessage.includes('valeu')) {
        return `Por nada! 😊 Estou aqui para ajudar sempre que precisar.

Se surgir qualquer outra dúvida ou problema técnico, não hesite em me chamar. Tenha um ótimo dia!`;
    }

    // Default response
    return `Entendi sua solicitação! Posso ajudá-lo com: 💻

• Problemas de conexão com internet 🌐
• Computador lento ou travando 🐌
• Erros de impressora 🖨️
• Redefinição de senha 🔐
• Instalação de software 📦
• Problemas com e-mail 📧

Por favor, descreva seu problema com mais detalhes ou escolha uma das opções rápidas acima.`;
}

// ========================================
// UI FUNCTIONS
// ========================================

function addMessage(text, isBot) {
    const timestamp = new Date().toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit'
    });

    const message = {
        id: Date.now().toString(),
        text: text,
        isBot: isBot,
        timestamp: timestamp
    };

    currentState.messages.push(message);

    const messageEl = document.createElement('div');
    messageEl.className = `message ${isBot ? 'bot' : 'user'}`;

    const avatarIcon = isBot ? `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"></circle>
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
            <line x1="12" y1="17" x2="12.01" y2="17"></line>
        </svg>
    ` : `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
        </svg>
    `;

    messageEl.innerHTML = `
        <div class="message-avatar">
            ${avatarIcon}
        </div>
        <div class="message-content">
            <div class="message-bubble">${escapeHtml(text)}</div>
            <div class="message-timestamp">${timestamp}</div>
        </div>
    `;

    elements.messagesContainer.appendChild(messageEl);
    scrollToBottom();
}

function showTypingIndicator() {
    currentState.isTyping = true;
    elements.sendBtn.disabled = true;

    const typingEl = document.createElement('div');
    typingEl.className = 'typing-indicator';
    typingEl.id = 'typingIndicator';

    typingEl.innerHTML = `
        <div class="message-avatar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
                <line x1="12" y1="17" x2="12.01" y2="17"></line>
            </svg>
        </div>
        <div class="typing-dots">
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
        </div>
    `;

    elements.messagesContainer.appendChild(typingEl);
    scrollToBottom();
}

function removeTypingIndicator() {
    currentState.isTyping = false;
    elements.sendBtn.disabled = false;

    const typingEl = document.getElementById('typingIndicator');
    if (typingEl) {
        typingEl.remove();
    }
}

function hideQuickActions() {
    if (currentState.messages.length > 0) {
        elements.quickActions.style.display = 'none';
    }
}

function scrollToBottom() {
    elements.messagesContainer.scrollTop = elements.messagesContainer.scrollHeight;
}

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// ========================================
// HISTORY MANAGEMENT
// ========================================

function startNewConversation() {
    currentState.conversationId = Date.now().toString();
    currentState.messages = [];
    
    // Add welcome message
    setTimeout(() => {
        addMessage('Olá! Sou o assistente de suporte técnico. Como posso ajudá-lo hoje?', true);
    }, 500);
}

function saveConversationToHistory() {
    const history = loadFromStorage(CONFIG_KEYS.HISTORY) || [];
    
    const conversation = {
        id: currentState.conversationId,
        date: new Date().toISOString(),
        messages: currentState.messages,
        summary: currentState.messages[0]?.text.substring(0, 100) || 'Nova conversa'
    };

    // Update or add conversation
    const existingIndex = history.findIndex(h => h.id === currentState.conversationId);
    if (existingIndex >= 0) {
        history[existingIndex] = conversation;
    } else {
        history.unshift(conversation);
    }

    // Keep only last 50 conversations
    if (history.length > 50) {
        history.splice(50);
    }

    saveToStorage(CONFIG_KEYS.HISTORY, history);
}

function openHistoryModal() {
    const history = loadFromStorage(CONFIG_KEYS.HISTORY) || [];
    
    elements.historyList.innerHTML = '';

    if (history.length === 0) {
        elements.historyList.innerHTML = '<div class="empty-history">Nenhuma conversa salva ainda</div>';
    } else {
        history.forEach(conv => {
            const date = new Date(conv.date);
            const dateStr = date.toLocaleDateString('pt-BR') + ' ' + date.toLocaleTimeString('pt-BR');
            
            const item = document.createElement('div');
            item.className = 'history-item';
            item.innerHTML = `
                <div class="history-item-date">${dateStr}</div>
                <div class="history-item-preview">${escapeHtml(conv.summary)}</div>
            `;
            
            item.addEventListener('click', () => {
                loadConversation(conv);
                closeHistoryModal();
            });
            
            elements.historyList.appendChild(item);
        });
    }

    elements.historyModal.classList.add('active');
}

function closeHistoryModal() {
    elements.historyModal.classList.remove('active');
}

function loadConversation(conversation) {
    currentState.conversationId = conversation.id;
    currentState.messages = conversation.messages;
    
    elements.messagesContainer.innerHTML = '';
    
    conversation.messages.forEach(msg => {
        addMessage(msg.text, msg.isBot);
    });
}

function clearHistory() {
    if (confirm('Tem certeza que deseja limpar todo o histórico? Esta ação não pode ser desfeita.')) {
        saveToStorage(CONFIG_KEYS.HISTORY, []);
        closeHistoryModal();
        alert('Histórico limpo com sucesso!');
    }
}

function exportHistory() {
    const history = loadFromStorage(CONFIG_KEYS.HISTORY) || [];
    const dataStr = JSON.stringify(history, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `chatbot-history-${Date.now()}.json`;
    link.click();
    
    URL.revokeObjectURL(url);
}

// ========================================
// STORAGE UTILITIES
// ========================================

function saveToStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.error('Error saving to storage:', error);
    }
}

function loadFromStorage(key) {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
    } catch (error) {
        console.error('Error loading from storage:', error);
        return null;
    }
}

// ========================================
// CONSOLE INFO
// ========================================

console.log('🤖 Chatbot com IA v2.0 inicializado!');
console.log('💡 Recursos: IA, Histórico, Aprendizado');
console.log('🔧 Configure sua API para respostas mais inteligentes!');
