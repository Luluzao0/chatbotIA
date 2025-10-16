# 🤖 Chatbot de Suporte Técnico de TI# 🤖 TechBot - Chatbot de Suporte Técnico



Sistema completo de suporte técnico automatizado com diagnóstico inteligente e escalonamento para atendentes humanos.Um chatbot inteligente baseado em regras para suporte técnico de informática, desenvolvido com Python e Streamlit.



## 📋 Descrição do Projeto## 📋 Sobre o Projeto



Chatbot desenvolvido para auxiliar usuários com problemas técnicos comuns de informática. O sistema realiza diagnósticos por palavra-chave, oferece soluções passo a passo através de submenus interativos e, quando necessário, escala o chamado para um atendente humano com todo o histórico da conversa.Este chatbot foi desenvolvido como parte da **Atividade 3 - Chatbot de Regras** e utiliza processamento de palavras-chave para diagnosticar e resolver problemas técnicos comuns de informática.



## ✨ Funcionalidades Principais## 🚀 Funcionalidades



### 🤖 Chatbot Inteligente (index.html)O TechBot pode ajudar com os seguintes problemas técnicos:



**8 Fluxos de Diagnóstico Completos:**- 🌐 **Problemas de Wi-Fi e Internet**

- 💻 **Computador travando ou lento**

1. **🌐 Wi-Fi não funciona**- 🖨️ **Impressora não funciona**

   - Verifica se Wi-Fi está ligado- 💙 **Tela azul (BSOD)**

   - Orienta reinício do roteador- 🔄 **Problemas com Windows Update**

   - Testa conectividade da rede- ⌨️ **Teclado ou mouse não responde**

   - Diagnóstico completo passo a passo- 📊 **Como abrir o Gerenciador de Tarefas**

- 🔄 **Como reiniciar corretamente**

2. **💻 Computador travando/lento**

   - Identifica duração do problema## 🛠️ Características Técnicas

   - Orienta uso do Gerenciador de Tarefas

   - Sugere fechamento de programas### Estrutura do Bot

   - Recomenda reinicialização- **Linguagem**: Python

- **Interface**: Streamlit

3. **🖨️ Impressora não imprime**- **Processamento**: Match de palavras-chave com if/elif

   - Verifica conexões físicas- **Diagnósticos**: Sistema de submenus com perguntas direcionadas

   - Checa papel e tinta/toner- **Sessão**: Mantém histórico do chat e contexto da conversa

   - Limpa fila de impressão

   - Testa página de impressão### Funcionalidades Implementadas

- ✅ **8+ regras** de diagnóstico técnico

4. **🔵 Tela azul (BSOD)**- ✅ **Submenus inteligentes** para diagnóstico específico

   - Coleta código de erro- ✅ **Processamento de palavras-chave** em português

   - Identifica padrões de ocorrência- ✅ **Interface web responsiva** com chat interativo

   - Verifica programas recentemente instalados- ✅ **Histórico de conversa** persistente durante a sessão

   - Sugere atualizações do sistema- ✅ **Guias passo a passo** detalhados

- ✅ **Sistema de saudações e despedidas**

5. **🔄 Problema com Windows Update**

   - Reinicia serviços do Windows Update## 📥 Instalação

   - Executa solucionador de problemas

   - Verifica atualizações pendentes1. **Clone ou baixe o projeto**

   - Resolve erros comuns```bash

git clone <url-do-repositorio>

6. **⌨️ Teclado ou mouse não responde**cd chatbotIA

   - Identifica tipo de dispositivo (com fio/sem fio)```

   - Verifica bateria e conexões

   - Orienta reconexão USB2. **Instale as dependências**

   - Sugere atualização de drivers```bash

pip install -r requirements.txt

7. **📊 Como abrir o Gerenciador de Tarefas**```

   - Ensina 3 métodos diferentes

   - Explica funcionalidades principais3. **Execute o chatbot**

   - Orienta uso para resolver problemas```bash

   - Tutorial interativo completostreamlit run chatbot_suporte.py

```

8. **🔄 Reiniciar com guia passo a passo**

   - Orienta salvar arquivos abertos4. **Acesse no navegador**

   - Apresenta 3 métodos de reinicializaçãoO Streamlit abrirá automaticamente em: `http://localhost:8501`

   - Guia seguro passo a passo

   - Acompanhamento do processo## 🎯 Como Usar



### 🎧 Painel do Atendente (atendente.html)1. **Inicie a conversa** - O bot te cumprimentará e explicará suas capacidades

2. **Descreva o problema** - Use linguagem natural, como:

**Sistema Completo de Gerenciamento de Chamados:**   - "Meu wi-fi não conecta"

   - "Computador está travando"

- **📊 Dashboard com Estatísticas**   - "Impressora não imprime"

  - Total de chamados3. **Responda às perguntas** - Para diagnósticos específicos, o bot fará perguntas direcionadas

  - Chamados pendentes4. **Siga as instruções** - Receberá guias passo a passo personalizados

  - Chamados em andamento

  - Chamados resolvidos## 📝 Exemplos de Uso



- **🎯 Filtros Inteligentes**### Problema de Wi-Fi

  - Visualizar todos os chamados```

  - Filtrar por status (Pendente/Em Andamento/Resolvido)Usuário: "Meu wi-fi não funciona"

  - Ordenação automática por dataBot: [Pergunta se a rede aparece na lista]

Usuário: "Não"

- **📋 Detalhes Completos do Chamado**Bot: [Instruções específicas para rede não visível]

  - Informações do usuário (nome e departamento)```

  - Tipo de problema identificado

  - Prioridade automática (Alta/Média/Baixa)### Computador Travando

  - Histórico completo da conversa```

  - Soluções tentadas pelo botUsuário: "Computador está lento"

  - Data e hora do chamadoBot: [Pergunta se trava com programa específico]

Usuário: "Sim"

- **✅ Ações do Atendente**Bot: [Instruções para problema com software específico]

  - Aceitar chamado (muda status para "Em Andamento")```

  - Ver histórico completo da conversa

  - Atualizar status do chamado## 🔧 Arquitetura do Código

  - Acompanhamento em tempo real

### Funções Principais

## 🎨 Design e Interface

- **`processar_palavra_chave()`** - Identifica o tipo de problema por palavras-chave

- **Tema Dark Profissional** (Figma Design System)- **`diagnostico_*()`** - Funções específicas para cada tipo de problema

  - Background: #1A1A1A- **`*_submenu()`** - Submenus para diagnósticos direcionados

  - Cards: #242424- **`responder_usuario()`** - Coordena as respostas e fluxo da conversa

  - Primary Color: #006666 (Teal)- **`main()`** - Interface Streamlit e gerenciamento de sessão

  - Borders: #3A3A3A

### Sistema de Regras

- **Responsivo e Moderno**

  - Animações suavesO bot utiliza **8+ regras principais**:

  - Typing indicators1. **Wi-Fi** - Detecta problemas de conexão

  - Mensagens com avatar2. **Travamento** - Identifica PC lento ou travando

  - Timestamps nas mensagens3. **Impressora** - Resolve problemas de impressão

  - Quick actions buttons4. **Tela Azul** - Diagnostica BSOD

5. **Windows Update** - Corrige problemas de atualização

## 🔧 Tecnologias Utilizadas6. **Teclado/Mouse** - Resolve periféricos não responsivos

7. **Gerenciador de Tarefas** - Ensina a abrir e usar

- **HTML5** - Estrutura das páginas8. **Reinicialização** - Guia para reiniciar corretamente

- **CSS3** - Estilização e animações (Figma Dark Theme)

- **JavaScript Vanilla** - Lógica de negócio (sem frameworks)## 📊 Recursos da Interface

- **LocalStorage** - Persistência de dados local

- **Chat em tempo real** com histórico

## 📂 Estrutura de Arquivos- **Sidebar informativa** com dicas

- **Design responsivo** e profissional

```- **Formatação rica** com emojis e markdown

chatbotIA/- **Botão de limpar conversa**

├── index.html          # Interface do chatbot (usuário)- **Estado de sessão** persistente

├── atendente.html      # Painel do atendente (técnico)

├── style.css           # Estilos globais (Figma Dark Theme)## 🎨 Personalização

├── script.js           # Lógica do chatbot (8 fluxos de diagnóstico)

├── atendente.js        # Lógica do painel do atendenteO chatbot pode ser facilmente expandido:

└── README.md           # Documentação do projeto

```1. **Adicionar novas regras** - Implementar funções `diagnostico_novo_problema()`

2. **Expandir palavras-chave** - Incluir sinônimos na função `processar_palavra_chave()`

## 🚀 Como Usar3. **Criar submenus** - Adicionar diagnósticos mais específicos

4. **Melhorar interface** - Customizar CSS e layout

### Para o Usuário (Cliente):

## 📈 Possíveis Expansões

1. Abra `index.html` no navegador

2. Descreva seu problema ou use os botões de ação rápida- ✨ Integração com base de conhecimento externa

3. Responda às perguntas do bot- 🔗 Links para downloads de drivers

4. Siga as orientações passo a passo- 📱 Versão mobile otimizada

5. Se não resolver, o bot criará um chamado para o atendente- 🌐 Suporte multilíngue

- 📊 Analytics de problemas mais comuns

### Para o Atendente (Técnico):- 🤖 Integração com IA para casos complexos



1. Abra `atendente.html` no navegador## 👥 Autor

2. Visualize todos os chamados no dashboard

3. Filtre por status (Pendente/Em Andamento/Resolvido)Desenvolvido para a disciplina de **Inteligência Artificial** como exemplo de chatbot baseado em regras, demonstrando conceitos fundamentais de processamento de linguagem natural e sistemas especialistas.

4. Clique em um chamado para ver detalhes completos

5. Leia o histórico da conversa e soluções tentadas---

6. Aceite o chamado e atualize o status conforme atendimento

**💡 Dica**: Mantenha este chatbot bookmarkado para acesso rápido sempre que tiver problemas técnicos!
## 📊 Sistema de Prioridade

O sistema classifica automaticamente os chamados:

- **🔴 Alta Prioridade**: Tela Azul (BSOD), Computador Lento
- **🟡 Média Prioridade**: Wi-Fi/Internet, Impressora, Windows Update
- **🟢 Baixa Prioridade**: Periféricos, Gerenciador de Tarefas, Reiniciar

## 💾 Persistência de Dados

Todos os dados são salvos no LocalStorage do navegador:

- `chatbot_tickets`: Lista de todos os chamados criados
- `chatbot_history`: Histórico de conversas
- `chatbot_ticket_counter`: Contador de chamados (inicia em #1000)

## 🔒 Segurança e Privacidade

- Todos os dados são armazenados localmente no navegador
- Nenhuma informação é enviada para servidores externos
- Histórico pode ser limpo a qualquer momento
- Export de dados disponível em formato JSON

## 🎯 Regras de Diagnóstico

O chatbot utiliza **detecção por palavras-chave** para identificar o problema:

- **Internet/Wi-Fi**: "wifi", "internet", "conexão", "rede"
- **PC Lento**: "lento", "travando", "trava", "lentidão"
- **Impressora**: "impressora", "imprimir", "print"
- **Tela Azul**: "tela azul", "blue screen", "bsod"
- **Windows Update**: "atualização", "update", "windows update"
- **Periféricos**: "teclado", "mouse", "não responde"
- **Gerenciador**: "gerenciador", "tarefas", "task manager"
- **Reiniciar**: "reiniciar", "restart", "reboot"

## 📈 Melhorias Futuras

- [ ] Integração com sistema de tickets externo
- [ ] Notificações em tempo real para atendentes
- [ ] Relatórios e métricas de atendimento
- [ ] Integração com APIs de IA (OpenAI, Claude, Groq)
- [ ] Sistema de chat ao vivo entre usuário e atendente
- [ ] Base de conhecimento com soluções frequentes
- [ ] Sistema de avaliação de atendimento
- [ ] Exportação de relatórios em PDF

## 👨‍💻 Desenvolvimento

Sistema desenvolvido com foco em:
- Diagnóstico baseado em regras
- Interface intuitiva e profissional
- Experiência do usuário otimizada
- Gestão eficiente de chamados

## 📄 Licença

Este projeto é de código aberto e está disponível para uso educacional e comercial.
