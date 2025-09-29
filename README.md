# 🤖 TechBot - Chatbot de Suporte Técnico

Um chatbot inteligente baseado em regras para suporte técnico de informática, desenvolvido com Python e Streamlit.

## 📋 Sobre o Projeto

Este chatbot foi desenvolvido como parte da **Atividade 3 - Chatbot de Regras** e utiliza processamento de palavras-chave para diagnosticar e resolver problemas técnicos comuns de informática.

## 🚀 Funcionalidades

O TechBot pode ajudar com os seguintes problemas técnicos:

- 🌐 **Problemas de Wi-Fi e Internet**
- 💻 **Computador travando ou lento**
- 🖨️ **Impressora não funciona**
- 💙 **Tela azul (BSOD)**
- 🔄 **Problemas com Windows Update**
- ⌨️ **Teclado ou mouse não responde**
- 📊 **Como abrir o Gerenciador de Tarefas**
- 🔄 **Como reiniciar corretamente**

## 🛠️ Características Técnicas

### Estrutura do Bot
- **Linguagem**: Python
- **Interface**: Streamlit
- **Processamento**: Match de palavras-chave com if/elif
- **Diagnósticos**: Sistema de submenus com perguntas direcionadas
- **Sessão**: Mantém histórico do chat e contexto da conversa

### Funcionalidades Implementadas
- ✅ **8+ regras** de diagnóstico técnico
- ✅ **Submenus inteligentes** para diagnóstico específico
- ✅ **Processamento de palavras-chave** em português
- ✅ **Interface web responsiva** com chat interativo
- ✅ **Histórico de conversa** persistente durante a sessão
- ✅ **Guias passo a passo** detalhados
- ✅ **Sistema de saudações e despedidas**

## 📥 Instalação

1. **Clone ou baixe o projeto**
```bash
git clone <url-do-repositorio>
cd chatbotIA
```

2. **Instale as dependências**
```bash
pip install -r requirements.txt
```

3. **Execute o chatbot**
```bash
streamlit run chatbot_suporte.py
```

4. **Acesse no navegador**
O Streamlit abrirá automaticamente em: `http://localhost:8501`

## 🎯 Como Usar

1. **Inicie a conversa** - O bot te cumprimentará e explicará suas capacidades
2. **Descreva o problema** - Use linguagem natural, como:
   - "Meu wi-fi não conecta"
   - "Computador está travando"
   - "Impressora não imprime"
3. **Responda às perguntas** - Para diagnósticos específicos, o bot fará perguntas direcionadas
4. **Siga as instruções** - Receberá guias passo a passo personalizados

## 📝 Exemplos de Uso

### Problema de Wi-Fi
```
Usuário: "Meu wi-fi não funciona"
Bot: [Pergunta se a rede aparece na lista]
Usuário: "Não"
Bot: [Instruções específicas para rede não visível]
```

### Computador Travando
```
Usuário: "Computador está lento"
Bot: [Pergunta se trava com programa específico]
Usuário: "Sim"
Bot: [Instruções para problema com software específico]
```

## 🔧 Arquitetura do Código

### Funções Principais

- **`processar_palavra_chave()`** - Identifica o tipo de problema por palavras-chave
- **`diagnostico_*()`** - Funções específicas para cada tipo de problema
- **`*_submenu()`** - Submenus para diagnósticos direcionados
- **`responder_usuario()`** - Coordena as respostas e fluxo da conversa
- **`main()`** - Interface Streamlit e gerenciamento de sessão

### Sistema de Regras

O bot utiliza **8+ regras principais**:
1. **Wi-Fi** - Detecta problemas de conexão
2. **Travamento** - Identifica PC lento ou travando
3. **Impressora** - Resolve problemas de impressão
4. **Tela Azul** - Diagnostica BSOD
5. **Windows Update** - Corrige problemas de atualização
6. **Teclado/Mouse** - Resolve periféricos não responsivos
7. **Gerenciador de Tarefas** - Ensina a abrir e usar
8. **Reinicialização** - Guia para reiniciar corretamente

## 📊 Recursos da Interface

- **Chat em tempo real** com histórico
- **Sidebar informativa** com dicas
- **Design responsivo** e profissional
- **Formatação rica** com emojis e markdown
- **Botão de limpar conversa**
- **Estado de sessão** persistente

## 🎨 Personalização

O chatbot pode ser facilmente expandido:

1. **Adicionar novas regras** - Implementar funções `diagnostico_novo_problema()`
2. **Expandir palavras-chave** - Incluir sinônimos na função `processar_palavra_chave()`
3. **Criar submenus** - Adicionar diagnósticos mais específicos
4. **Melhorar interface** - Customizar CSS e layout

## 📈 Possíveis Expansões

- ✨ Integração com base de conhecimento externa
- 🔗 Links para downloads de drivers
- 📱 Versão mobile otimizada
- 🌐 Suporte multilíngue
- 📊 Analytics de problemas mais comuns
- 🤖 Integração com IA para casos complexos

## 👥 Autor

Desenvolvido para a disciplina de **Inteligência Artificial** como exemplo de chatbot baseado em regras, demonstrando conceitos fundamentais de processamento de linguagem natural e sistemas especialistas.

---

**💡 Dica**: Mantenha este chatbot bookmarkado para acesso rápido sempre que tiver problemas técnicos!