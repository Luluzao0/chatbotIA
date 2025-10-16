/* ========================================
   PAINEL DO ATENDENTE
   
   Sistema de gerenciamento de chamados:
   - Visualizar todos os chamados
   - Filtrar por status
   - Ver histórico completo da conversa
   - Atualizar status dos chamados
   ======================================== */

// ========================================
// CONFIGURATION
// ========================================

const CONFIG_KEYS = {
    TICKETS: 'chatbot_tickets'
};

let currentFilter = 'all';
let selectedTicket = null;

// ========================================
// DOM ELEMENTS
// ========================================

const elements = {
    ticketsList: document.getElementById('ticketsList'),
    totalTickets: document.getElementById('totalTickets'),
    pendingTickets: document.getElementById('pendingTickets'),
    inProgressTickets: document.getElementById('inProgressTickets'),
    resolvedTickets: document.getElementById('resolvedTickets'),
    filterButtons: document.querySelectorAll('.filter-btn'),
    ticketModal: document.getElementById('ticketModal'),
    closeTicketModal: document.getElementById('closeTicketModal'),
    modalTicketId: document.getElementById('modalTicketId'),
    modalTicketInfo: document.getElementById('modalTicketInfo'),
    conversationLog: document.getElementById('conversationLog'),
    statusSelect: document.getElementById('statusSelect'),
    updateStatusBtn: document.getElementById('updateStatusBtn')
};

// ========================================
// INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('🎧 Painel do Atendente inicializado');
    loadTickets();
    setupEventListeners();
    
    // Auto-refresh every 30 seconds
    setInterval(loadTickets, 30000);
});

function setupEventListeners() {
    // Filter buttons
    elements.filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            elements.filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            loadTickets();
        });
    });

    // Modal close
    elements.closeTicketModal.addEventListener('click', closeModal);
    elements.ticketModal.addEventListener('click', (e) => {
        if (e.target === elements.ticketModal) {
            closeModal();
        }
    });

    // Update status
    elements.updateStatusBtn.addEventListener('click', updateTicketStatus);
}

// ========================================
// LOAD AND DISPLAY TICKETS
// ========================================

function loadTickets() {
    const tickets = loadFromStorage(CONFIG_KEYS.TICKETS) || [];
    
    // Update statistics
    updateStatistics(tickets);
    
    // Filter tickets
    const filteredTickets = currentFilter === 'all' 
        ? tickets 
        : tickets.filter(t => t.status === currentFilter);
    
    // Display tickets
    displayTickets(filteredTickets);
}

function updateStatistics(tickets) {
    elements.totalTickets.textContent = tickets.length;
    elements.pendingTickets.textContent = tickets.filter(t => t.status === 'Pendente').length;
    elements.inProgressTickets.textContent = tickets.filter(t => t.status === 'Em Andamento').length;
    elements.resolvedTickets.textContent = tickets.filter(t => t.status === 'Resolvido').length;
}

function displayTickets(tickets) {
    if (tickets.length === 0) {
        elements.ticketsList.innerHTML = `
            <div class="empty-state">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
                </svg>
                <p>Nenhum chamado ${currentFilter === 'all' ? 'encontrado' : 'com este status'}</p>
            </div>
        `;
        return;
    }

    elements.ticketsList.innerHTML = tickets.map(ticket => {
        const priorityClass = `priority-${ticket.priority.toLowerCase()}`;
        const userName = ticket.userInfo.name.split('-')[0].trim();
        const department = ticket.userInfo.name.split('-')[1]?.trim() || 'N/A';
        
        return `
            <div class="ticket-item" data-ticket-id="${ticket.id}">
                <div class="ticket-header-row">
                    <div class="ticket-id">Chamado #${ticket.id}</div>
                    <div class="ticket-priority ${priorityClass}">${ticket.priority}</div>
                </div>
                
                <div class="ticket-info">
                    <div class="info-item">
                        <div class="info-label">Usuário</div>
                        <div class="info-value">${userName}</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">Departamento</div>
                        <div class="info-value">${department}</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">Data/Hora</div>
                        <div class="info-value">${ticket.date}</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">Status</div>
                        <div class="info-value">${ticket.status}</div>
                    </div>
                </div>

                <div class="ticket-problem">
                    <div class="problem-type">🔧 ${ticket.userInfo.problemType}</div>
                    <div style="font-size: 13px; color: var(--text-secondary);">
                        ${ticket.conversationSummary.totalMessages} mensagens trocadas
                    </div>
                    ${ticket.userInfo.attemptedSolutions.length > 0 ? `
                        <ul class="attempted-solutions">
                            ${ticket.userInfo.attemptedSolutions.slice(0, 3).map(solution => `
                                <li>${solution}</li>
                            `).join('')}
                            ${ticket.userInfo.attemptedSolutions.length > 3 ? `
                                <li style="color: var(--primary);">+ ${ticket.userInfo.attemptedSolutions.length - 3} soluções tentadas</li>
                            ` : ''}
                        </ul>
                    ` : ''}
                </div>

                <div class="ticket-actions">
                    <button class="btn-accept" onclick="acceptTicket(${ticket.id})">
                        ${ticket.status === 'Pendente' ? '✓ Aceitar Chamado' : '✓ Ver Detalhes'}
                    </button>
                    <button class="btn-view" onclick="viewTicketDetails(${ticket.id})">
                        📋 Histórico Completo
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// ========================================
// TICKET ACTIONS
// ========================================

function acceptTicket(ticketId) {
    const tickets = loadFromStorage(CONFIG_KEYS.TICKETS) || [];
    const ticket = tickets.find(t => t.id === ticketId);
    
    if (!ticket) return;

    if (ticket.status === 'Pendente') {
        ticket.status = 'Em Andamento';
        saveToStorage(CONFIG_KEYS.TICKETS, tickets);
        loadTickets();
        alert(`✅ Chamado #${ticketId} aceito! Status atualizado para "Em Andamento".`);
    } else {
        viewTicketDetails(ticketId);
    }
}

function viewTicketDetails(ticketId) {
    const tickets = loadFromStorage(CONFIG_KEYS.TICKETS) || [];
    const ticket = tickets.find(t => t.id === ticketId);
    
    if (!ticket) return;

    selectedTicket = ticket;

    // Update modal header
    elements.modalTicketId.textContent = `Chamado #${ticket.id}`;

    // Update ticket info
    const userName = ticket.userInfo.name.split('-')[0].trim();
    const department = ticket.userInfo.name.split('-')[1]?.trim() || 'N/A';
    
    elements.modalTicketInfo.innerHTML = `
        <div class="info-item">
            <div class="info-label">Usuário</div>
            <div class="info-value">${userName}</div>
        </div>
        <div class="info-item">
            <div class="info-label">Departamento</div>
            <div class="info-value">${department}</div>
        </div>
        <div class="info-item">
            <div class="info-label">Tipo de Problema</div>
            <div class="info-value">${ticket.userInfo.problemType}</div>
        </div>
        <div class="info-item">
            <div class="info-label">Prioridade</div>
            <div class="info-value">${ticket.priority}</div>
        </div>
        <div class="info-item">
            <div class="info-label">Status</div>
            <div class="info-value">${ticket.status}</div>
        </div>
        <div class="info-item">
            <div class="info-label">Data/Hora</div>
            <div class="info-value">${ticket.date}</div>
        </div>
    `;

    // Load conversation
    elements.conversationLog.innerHTML = ticket.messages.map(msg => {
        const roleClass = msg.isBot ? 'bot' : 'user';
        const roleLabel = msg.isBot ? '🤖 Bot' : '👤 Usuário';
        
        return `
            <div class="log-message ${roleClass}">
                <div class="log-timestamp">${roleLabel} - ${msg.timestamp}</div>
                <div class="log-text">${escapeHtml(msg.text)}</div>
            </div>
        `;
    }).join('');

    // Set current status
    elements.statusSelect.value = ticket.status;

    // Show modal
    elements.ticketModal.classList.add('active');
}

function updateTicketStatus() {
    if (!selectedTicket) return;

    const newStatus = elements.statusSelect.value;
    const tickets = loadFromStorage(CONFIG_KEYS.TICKETS) || [];
    const ticketIndex = tickets.findIndex(t => t.id === selectedTicket.id);
    
    if (ticketIndex >= 0) {
        tickets[ticketIndex].status = newStatus;
        saveToStorage(CONFIG_KEYS.TICKETS, tickets);
        
        alert(`✅ Status do chamado #${selectedTicket.id} atualizado para "${newStatus}"`);
        
        closeModal();
        loadTickets();
    }
}

function closeModal() {
    elements.ticketModal.classList.remove('active');
    selectedTicket = null;
}

// ========================================
// UTILITY FUNCTIONS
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
// CONSOLE INFO
// ========================================

console.log('🎧 Painel do Atendente v1.0 carregado!');
console.log('📊 Sistema de gerenciamento de chamados ativo');
