import streamlit as st
import time

def inicializar_sessao():
    """Inicializa as variáveis de sessão do chatbot"""
    if 'historico' not in st.session_state:
        st.session_state.historico = []
    if 'aguardando_resposta' not in st.session_state:
        st.session_state.aguardando_resposta = None
    if 'contexto' not in st.session_state:
        st.session_state.contexto = None

def adicionar_mensagem(emissor, mensagem):
    """Adiciona uma mensagem ao histórico do chat"""
    st.session_state.historico.append({
        'emissor': emissor,
        'mensagem': mensagem,
        'timestamp': time.time()
    })

def processar_palavra_chave(mensagem):
    """Processa palavras-chave na mensagem do usuário"""
    mensagem = mensagem.lower().strip()
    
    # Palavras-chave para Wi-Fi
    if any(palavra in mensagem for palavra in ['wifi', 'wi-fi', 'internet', 'conexão', 'conectar']):
        return 'wifi'
    
    # Palavras-chave para travamento
    elif any(palavra in mensagem for palavra in ['travando', 'trava', 'lento', 'congelando', 'parou']):
        return 'travamento'
    
    # Palavras-chave para impressora
    elif any(palavra in mensagem for palavra in ['impressora', 'imprimir', 'impressão', 'papel']):
        return 'impressora'
    
    # Palavras-chave para tela azul
    elif any(palavra in mensagem for palavra in ['tela azul', 'blue screen', 'bsod', 'erro fatal']):
        return 'tela_azul'
    
    # Palavras-chave para Windows Update
    elif any(palavra in mensagem for palavra in ['atualização', 'update', 'windows update', 'atualizar']):
        return 'windows_update'
    
    # Palavras-chave para teclado/mouse
    elif any(palavra in mensagem for palavra in ['teclado', 'mouse', 'não responde', 'não funciona']):
        return 'teclado_mouse'
    
    # Palavras-chave para gerenciador de tarefas
    elif any(palavra in mensagem for palavra in ['gerenciador', 'tarefas', 'task manager', 'processos']):
        return 'gerenciador_tarefas'
    
    # Palavras-chave para reinicialização
    elif any(palavra in mensagem for palavra in ['reiniciar', 'restart', 'reboot', 'ligar']):
        return 'reiniciar'
    
    # Saudações
    elif any(palavra in mensagem for palavra in ['oi', 'olá', 'hello', 'bom dia', 'boa tarde', 'boa noite']):
        return 'saudacao'
    
    # Agradecimentos
    elif any(palavra in mensagem for palavra in ['obrigado', 'obrigada', 'valeu', 'brigado']):
        return 'agradecimento'
    
    # Despedida
    elif any(palavra in mensagem for palavra in ['tchau', 'sair', 'bye', 'adeus']):
        return 'despedida'
    
    return 'nao_reconhecido'

def diagnostico_wifi():
    """Retorna as instruções para problemas de Wi-Fi"""
    return {
        'mensagem': '''🌐 **PROBLEMA COM WI-FI**

Vamos resolver seu problema de internet! Primeiro, me diga: **Seu Wi-Fi está aparecendo na lista de redes disponíveis?**

Responda com:
- **sim** - se consegue ver sua rede Wi-Fi
- **não** - se sua rede não aparece''',
        'aguardando': 'wifi_submenu'
    }

def diagnostico_wifi_submenu(resposta):
    """Submenu para diagnóstico de Wi-Fi"""
    resposta = resposta.lower().strip()
    
    if resposta in ['sim', 's']:
        return '''✅ **SUA REDE APARECE - SIGA ESTES PASSOS:**

1. 📡 Clique na rede Wi-Fi e digite a senha corretamente
2. 🔄 Se não conectar, reinicie o roteador (desligue por 10 segundos)
3. 💻 Reinicie seu computador
4. 🔧 Se ainda não funcionar, vá em "Configurações > Rede e Internet > Wi-Fi > Gerenciar redes conhecidas" e remova sua rede, depois conecte novamente

**Dica extra:** Verifique se outras pessoas da casa conseguem usar a internet!'''
    
    elif resposta in ['não', 'nao', 'n']:
        return '''❌ **SUA REDE NÃO APARECE - FAÇA ISSO:**

1. 🔌 Verifique se o roteador está ligado (luzes acesas)
2. 🔄 Reinicie o roteador (desligue por 10 segundos e ligue novamente)
3. 📱 Teste com o celular se a rede aparece
4. 💻 No Windows, vá em "Configurações > Rede e Internet > Wi-Fi" e clique em "Mostrar redes disponíveis"
5. 🔧 Se ainda não aparecer, pressione Win+R, digite "ncpa.cpl" e verifique se o Wi-Fi está habilitado

**Se nada funcionar, pode ser problema com o provedor de internet!**'''
    
    else:
        return 'Por favor, responda apenas com **sim** ou **não** para que eu possa te ajudar melhor! 😊'

def diagnostico_travamento():
    """Retorna as instruções para computador travando"""
    return {
        'mensagem': '''💻 **COMPUTADOR TRAVANDO**

Seu computador está lento ou travando? Vamos resolver isso! 

**Primeiro, me diga: O travamento acontece sempre que você abre um programa específico?**

Responda com:
- **sim** - se trava com programas específicos
- **não** - se trava aleatoriamente''',
        'aguardando': 'travamento_submenu'
    }

def diagnostico_travamento_submenu(resposta):
    """Submenu para diagnóstico de travamento"""
    resposta = resposta.lower().strip()
    
    if resposta in ['sim', 's']:
        return '''🎯 **TRAVAMENTO COM PROGRAMA ESPECÍFICO:**

1. 🔄 Feche o programa e abra o Gerenciador de Tarefas (Ctrl+Shift+Esc)
2. 📊 Verifique se o programa ainda está em execução na aba "Processos"
3. ❌ Se estiver, clique nele e depois em "Finalizar tarefa"
4. 💾 Reinicie o programa
5. 🆕 Se continuar travando, atualize ou reinstale o programa

**Dica:** Programas muito antigos podem não funcionar bem no Windows atual!'''
    
    elif resposta in ['não', 'nao', 'n']:
        return '''🔄 **TRAVAMENTO ALEATÓRIO - SOLUÇÕES GERAIS:**

1. 💾 **Memória cheia:** Abra o Gerenciador de Tarefas (Ctrl+Shift+Esc) e feche programas que não está usando
2. 🧹 **Limpeza:** Execute a Limpeza de Disco (digite "Limpeza de Disco" no menu Iniciar)
3. 🔄 **Reiniciar:** Reinicie o computador pelo menos uma vez por semana
4. 🦠 **Vírus:** Execute uma verificação completa do Windows Defender
5. 🔧 **Drivers:** Vá em "Gerenciador de Dispositivos" e procure dispositivos com símbolos amarelos

**IMPORTANTE:** Se o problema persistir, pode ser problema de hardware (memória RAM ou HD).'''
    
    else:
        return 'Por favor, responda apenas com **sim** ou **não** para que eu possa te ajudar melhor! 😊'

def diagnostico_impressora():
    """Retorna as instruções para problemas de impressora"""
    return '''🖨️ **PROBLEMA COM IMPRESSORA**

Vamos fazer sua impressora funcionar novamente!

**CHECKLIST BÁSICO:**
1. ✅ Verifique se a impressora está ligada
2. 🔌 Confirme se o cabo USB está bem conectado (ou se está na mesma rede Wi-Fi)
3. 📄 Verifique se há papel na bandeja
4. 🎨 Confirme se há tinta/toner suficiente

**PASSOS PARA RESOLVER:**
1. 🔄 No Windows, vá em "Configurações > Dispositivos > Impressoras e scanners"
2. 📋 Clique na sua impressora e depois em "Abrir fila"
3. ❌ Se houver trabalhos "presos", delete todos eles
4. 🔧 Clique em "Impressora" no menu e selecione "Usar impressora online"
5. 📝 Tente imprimir uma página de teste

**Se não funcionar:** Remova a impressora das configurações e adicione novamente!'''

def diagnostico_tela_azul():
    """Retorna as instruções para tela azul"""
    return '''💙 **TELA AZUL (BSOD)**

A temida tela azul! Não se desespere, vamos resolver:

**PRIMEIRAS AÇÕES:**
1. 📱 Se possível, tire uma foto da tela azul (o código do erro é importante!)
2. 🔄 Reinicie o computador normalmente
3. ⚡ Se continuar dando tela azul, reinicie em Modo de Segurança

**SOLUÇÕES COMUNS:**
1. 🔧 **Drivers desatualizados:** Vá no Gerenciador de Dispositivos e atualize drivers com sinal amarelo
2. 💾 **Memória:** Execute o Windows Memory Diagnostic (digite "mdsched" no Executar)
3. 🦠 **Vírus:** Faça uma verificação completa do sistema
4. 🔄 **Restauração:** Use a Restauração do Sistema para voltar a um ponto anterior
5. 💿 **Disco:** Execute "chkdsk" no Prompt de Comando como administrador

**CÓDIGOS COMUNS:**
- **IRQL_NOT_LESS_OR_EQUAL:** Problema de driver
- **PAGE_FAULT_IN_NONPAGED_AREA:** Problema de memória
- **SYSTEM_THREAD_EXCEPTION_NOT_HANDLED:** Driver incompatível'''

def diagnostico_windows_update():
    """Retorna as instruções para problemas com Windows Update"""
    return '''🔄 **PROBLEMA COM WINDOWS UPDATE**

Atualizações travadas ou com erro? Vamos resolver!

**SOLUÇÕES PASSO A PASSO:**

1. 🔧 **Solucionador automático:**
   - Vá em "Configurações > Atualização e Segurança > Solução de problemas"
   - Execute o solucionador do Windows Update

2. 🔄 **Reiniciar serviços:**
   - Pressione Win+R, digite "services.msc"
   - Procure por "Windows Update" e reinicie o serviço

3. 🧹 **Limpeza manual:**
   - Abra o Prompt de Comando como administrador
   - Digite: `net stop wuauserv`
   - Digite: `net stop cryptSvc`
   - Digite: `net stop bits`
   - Digite: `net stop msiserver`
   - Reinicie o computador

4. 🆕 **Forçar atualização:**
   - Vá em "Configurações > Atualização e Segurança"
   - Clique em "Verificar atualizações"

**Dica:** Mantenha pelo menos 15GB de espaço livre no disco C: para as atualizações!'''

def diagnostico_teclado_mouse():
    """Retorna as instruções para problemas de teclado/mouse"""
    return {
        'mensagem': '''⌨️🖱️ **PROBLEMA COM TECLADO/MOUSE**

Vamos identificar o problema! **É problema com o teclado ou com o mouse?**

Responda com:
- **teclado** - se o teclado não responde
- **mouse** - se o mouse não funciona
- **ambos** - se os dois têm problema''',
        'aguardando': 'teclado_mouse_submenu'
    }

def diagnostico_teclado_mouse_submenu(resposta):
    """Submenu para diagnóstico de teclado/mouse"""
    resposta = resposta.lower().strip()
    
    if 'teclado' in resposta:
        return '''⌨️ **PROBLEMA COM TECLADO:**

**TECLADO USB/COM FIO:**
1. 🔌 Verifique se está bem conectado
2. 🔄 Teste em outra porta USB
3. 💻 Tente em outro computador para ver se é defeito do teclado

**TECLADO SEM FIO:**
1. 🔋 Verifique/troque as pilhas
2. 📡 Reconecte o receptor USB
3. 🔄 Reinicie o computador

**SOLUÇÕES NO WINDOWS:**
1. 🔧 Vá no "Gerenciador de Dispositivos"
2. 📂 Expanda "Teclados"
3. ❌ Desinstale o teclado e reinicie o PC
4. ⌨️ Teste o teclado virtual: Win+R, digite "osk"

**Se nada funcionar:** Pode ser defeito no hardware!'''
    
    elif 'mouse' in resposta:
        return '''🖱️ **PROBLEMA COM MOUSE:**

**MOUSE USB/COM FIO:**
1. 🔌 Verifique se está bem conectado
2. 🧹 Limpe o sensor ótico na parte de baixo
3. 🔄 Teste em outra porta USB

**MOUSE SEM FIO:**
1. 🔋 Verifique/troque as pilhas
2. 📡 Reconecte o receptor USB
3. 🔄 Desligue e ligue o mouse

**SOLUÇÕES NO WINDOWS:**
1. 🔧 Vá em "Configurações > Dispositivos > Mouse"
2. 🎯 Ajuste a velocidade do ponteiro
3. 🔄 Reinicie o computador
4. 🖱️ Use as "Teclas do Mouse": Win+U, depois clique em "Mouse"

**Dica:** Se o cursor "pula" na tela, pode ser sujeira no sensor!'''
    
    elif 'ambos' in resposta:
        return '''⌨️🖱️ **PROBLEMA COM TECLADO E MOUSE:**

Isso sugere um problema mais geral! Vamos resolver:

**CAUSAS POSSÍVEIS:**
1. 🔌 **Portas USB com problema** - teste outros dispositivos USB
2. ⚡ **Falta de energia** - conecte o carregador do notebook
3. 🔄 **Sistema travado** - pode precisar reiniciar

**SOLUÇÕES:**
1. 🔄 **Reiniciar:** Use Ctrl+Alt+Del ou botão físico do PC
2. 🔌 **Testar portas:** Conecte pen drive para ver se USB funciona
3. 🔧 **Modo de Segurança:** Reinicie apertando F8 durante a inicialização
4. 💾 **Restauração:** Use um ponto de restauração do Windows

**EMERGÊNCIA:** Use o teclado virtual (Win+R, digite "osk") e navegue com Tab/Enter!'''
    
    else:
        return 'Por favor, responda com **teclado**, **mouse** ou **ambos** para que eu possa te ajudar melhor! 😊'

def diagnostico_gerenciador_tarefas():
    """Retorna as instruções para abrir o gerenciador de tarefas"""
    return '''📊 **COMO ABRIR O GERENCIADOR DE TAREFAS**

Existem várias formas de abrir! Escolha a que for mais fácil:

**MÉTODOS RÁPIDOS:**
1. ⌨️ **Ctrl + Shift + Esc** (mais rápido!)
2. ⌨️ **Ctrl + Alt + Del** (depois clique em "Gerenciador de Tarefas")
3. 🖱️ **Clique direito na barra de tarefas** > "Gerenciador de Tarefas"

**MÉTODOS ALTERNATIVOS:**
4. 🔍 **Menu Iniciar:** Digite "gerenciador" e pressione Enter
5. ⌨️ **Win + R:** Digite "taskmgr" e pressione Enter
6. ⌨️ **Win + X:** Escolha "Gerenciador de Tarefas" no menu

**PARA QUE SERVE:**
- 📈 Ver uso de CPU, memória e disco
- ❌ Fechar programas que travaram
- 🚀 Ver programas que iniciam com o Windows
- 📊 Monitorar performance do sistema

**Dica:** Se o computador estiver muito travado, use Ctrl+Alt+Del primeiro!'''

def diagnostico_reiniciar():
    """Retorna o guia passo a passo para reiniciar"""
    return '''🔄 **GUIA PARA REINICIAR O COMPUTADOR**

Reiniciar corretamente é importante! Siga os passos:

**MÉTODO NORMAL (RECOMENDADO):**
1. 💾 **Salve** todos os trabalhos abertos
2. ❌ **Feche** todos os programas
3. 🔽 Clique no **menu Iniciar** (botão Windows)
4. ⚡ Clique no ícone de **Energia**
5. 🔄 Selecione **"Reiniciar"**
6. ⏳ Aguarde o computador desligar e ligar automaticamente

**SE O COMPUTADOR TRAVOU:**
1. ⌨️ Pressione **Ctrl + Alt + Del**
2. 🔽 Clique no ícone de energia no canto inferior direito
3. 🔄 Selecione **"Reiniciar"**

**ÚLTIMA OPÇÃO (SÓ SE NECESSÁRIO):**
1. 🔘 Mantenha pressionado o **botão liga/desliga** por 10 segundos
2. ⏳ Aguarde 5 segundos
3. 🔘 Pressione o botão novamente para ligar

**IMPORTANTE:** 
- ⚠️ Sempre use o método normal quando possível
- 💾 O Windows pode fazer verificação do disco após reinício forçado
- 🕐 Aguarde o computador carregar completamente antes de usar'''

def responder_usuario(mensagem):
    """Função principal que responde às mensagens do usuário"""
    if st.session_state.aguardando_resposta:
        # Estamos aguardando uma resposta específica para um submenu
        if st.session_state.aguardando_resposta == 'wifi_submenu':
            return diagnostico_wifi_submenu(mensagem)
        elif st.session_state.aguardando_resposta == 'travamento_submenu':
            return diagnostico_travamento_submenu(mensagem)
        elif st.session_state.aguardando_resposta == 'teclado_mouse_submenu':
            return diagnostico_teclado_mouse_submenu(mensagem)
    
    # Processar nova mensagem
    categoria = processar_palavra_chave(mensagem)
    
    if categoria == 'saudacao':
        return '''👋 **Olá! Sou o TechBot, seu assistente de suporte técnico!**

Estou aqui para ajudar você a resolver problemas comuns de informática. 
Posso te ajudar com:

🌐 **Problemas de Wi-Fi e Internet**
💻 **Computador travando ou lento**
🖨️ **Impressora não funciona**
💙 **Tela azul (BSOD)**
🔄 **Problemas com Windows Update**
⌨️ **Teclado ou mouse não responde**
📊 **Como abrir o Gerenciador de Tarefas**
🔄 **Como reiniciar corretamente**

**Me conte qual é o seu problema e vamos resolver juntos!** 
Digite algo como "meu wi-fi não funciona" ou "computador está travando".'''
    
    elif categoria == 'wifi':
        resultado = diagnostico_wifi()
        st.session_state.aguardando_resposta = resultado['aguardando']
        return resultado['mensagem']
    
    elif categoria == 'travamento':
        resultado = diagnostico_travamento()
        st.session_state.aguardando_resposta = resultado['aguardando']
        return resultado['mensagem']
    
    elif categoria == 'impressora':
        return diagnostico_impressora()
    
    elif categoria == 'tela_azul':
        return diagnostico_tela_azul()
    
    elif categoria == 'windows_update':
        return diagnostico_windows_update()
    
    elif categoria == 'teclado_mouse':
        resultado = diagnostico_teclado_mouse()
        st.session_state.aguardando_resposta = resultado['aguardando']
        return resultado['mensagem']
    
    elif categoria == 'gerenciador_tarefas':
        return diagnostico_gerenciador_tarefas()
    
    elif categoria == 'reiniciar':
        return diagnostico_reiniciar()
    
    elif categoria == 'agradecimento':
        return '''😊 **De nada! Fico feliz em ajudar!**

Se tiver outros problemas técnicos, é só me chamar. Estou sempre aqui para te ajudar!

**Dica:** Bookmark esta página para acessar rapidamente quando precisar de suporte técnico! 📚'''
    
    elif categoria == 'despedida':
        st.session_state.historico = []
        st.session_state.aguardando_resposta = None
        return '''👋 **Até mais! Foi um prazer te ajudar!**

Espero que tenha conseguido resolver seu problema. Volte sempre que precisar de suporte técnico!

**Lembre-se:** Manter o computador atualizado e fazer limpezas regulares previne muitos problemas! 🔧✨'''
    
    else:
        return '''🤔 **Hmm, não consegui entender exatamente seu problema...**

Posso te ajudar com estes problemas técnicos:

🌐 **Wi-Fi/Internet** - digite: "wifi não funciona"
💻 **Computador lento** - digite: "computador travando"
🖨️ **Impressora** - digite: "impressora não imprime"
💙 **Tela azul** - digite: "tela azul"
🔄 **Windows Update** - digite: "problema com atualização"
⌨️ **Teclado/Mouse** - digite: "teclado não responde"
📊 **Gerenciador de Tarefas** - digite: "como abrir gerenciador"
🔄 **Reiniciar** - digite: "como reiniciar"

**Tente ser mais específico sobre o problema!** Por exemplo:
- "Meu wi-fi não conecta"
- "Computador está muito lento"
- "Impressora não está imprimindo"'''

def main():
    """Função principal da aplicação Streamlit"""
    st.set_page_config(
        page_title="TechBot - Suporte Técnico",
        page_icon="🤖",
        layout="wide"
    )
    
    # CSS customizado para melhorar a aparência
    st.markdown("""
    <style>
    .stApp {
        max-width: 1200px;
        margin: 0 auto;
    }
    .chat-message {
        padding: 1rem;
        border-radius: 10px;
        margin: 1rem 0;
    }
    .user-message {
        background-color: #007ACC;
        color: white;
        margin-left: 20%;
    }
    .bot-message {
        background-color: #f1f3f4;
        color: #333;
        margin-right: 20%;
        border-left: 4px solid #007ACC;
    }
    .titulo-principal {
        text-align: center;
        color: #007ACC;
        font-size: 2.5rem;
        margin-bottom: 2rem;
    }
    </style>
    """, unsafe_allow_html=True)
    
    # Inicializar sessão
    inicializar_sessao()
    
    # Título principal
    st.markdown('<h1 class="titulo-principal">🤖 TechBot - Suporte Técnico de Informática</h1>', unsafe_allow_html=True)
    
    # Sidebar com informações
    with st.sidebar:
        st.header("📋 Sobre o TechBot")
        st.write("""
        **TechBot** é um assistente virtual especializado em suporte técnico de informática.
        
        **Problemas que posso resolver:**
        - 🌐 Wi-Fi e conexão
        - 💻 Travamento do PC
        - 🖨️ Problemas de impressão
        - 💙 Tela azul (BSOD)
        - 🔄 Windows Update
        - ⌨️ Teclado e mouse
        - 📊 Gerenciador de tarefas
        - 🔄 Reinicialização
        """)
        
        st.markdown("---")
        st.subheader("🛠️ Dicas Rápidas")
        st.write("""
        - Sempre salve seus trabalhos antes de reiniciar
        - Mantenha o Windows atualizado
        - Faça backup regularmente
        - Reinicie o PC pelo menos 1x por semana
        """)
        
        if st.button("🗑️ Limpar Conversa"):
            st.session_state.historico = []
            st.session_state.aguardando_resposta = None
            st.rerun()
    
    # Área do chat
    chat_container = st.container()
    
    with chat_container:
        # Exibir histórico do chat
        if not st.session_state.historico:
            # Mensagem de boas-vindas inicial
            st.markdown("""
            <div class="chat-message bot-message">
                <strong>🤖 TechBot:</strong><br>
                👋 <strong>Olá! Sou o TechBot, seu assistente de suporte técnico!</strong><br><br>
                Estou aqui para ajudar você a resolver problemas comuns de informática.<br>
                Posso te ajudar com:<br><br>
                🌐 <strong>Problemas de Wi-Fi e Internet</strong><br>
                💻 <strong>Computador travando ou lento</strong><br>
                🖨️ <strong>Impressora não funciona</strong><br>
                💙 <strong>Tela azul (BSOD)</strong><br>
                🔄 <strong>Problemas com Windows Update</strong><br>
                ⌨️ <strong>Teclado ou mouse não responde</strong><br>
                📊 <strong>Como abrir o Gerenciador de Tarefas</strong><br>
                🔄 <strong>Como reiniciar corretamente</strong><br><br>
                <strong>Me conte qual é o seu problema e vamos resolver juntos!</strong><br>
                Digite algo como "meu wi-fi não funciona" ou "computador está travando".
            </div>
            """, unsafe_allow_html=True)
        
        for msg in st.session_state.historico:
            if msg['emissor'] == 'usuario':
                st.markdown(f"""
                <div class="chat-message user-message">
                    <strong>👤 Você:</strong><br>
                    {msg['mensagem']}
                </div>
                """, unsafe_allow_html=True)
            else:
                st.markdown(f"""
                <div class="chat-message bot-message">
                    <strong>🤖 TechBot:</strong><br>
                    {msg['mensagem']}
                </div>
                """, unsafe_allow_html=True)
    
    # Input do usuário
    st.markdown("---")
    col1, col2 = st.columns([4, 1])
    
    with col1:
        user_input = st.text_input(
            "💬 Digite sua mensagem:",
            placeholder="Descreva seu problema técnico... (ex: wi-fi não conecta)",
            key="user_input"
        )
    
    with col2:
        enviar = st.button("📤 Enviar", use_container_width=True)
    
    # Processar mensagem
    if (enviar or user_input) and user_input.strip():
        # Adicionar mensagem do usuário
        adicionar_mensagem('usuario', user_input)
        
        # Processar e obter resposta
        resposta = responder_usuario(user_input)
        
        # Adicionar resposta do bot
        adicionar_mensagem('bot', resposta)
        
        # Limpar aguardando_resposta se não for submenu
        if not any(submenu in resposta for submenu in ['Responda com:', 'responda com', 'me diga:']):
            st.session_state.aguardando_resposta = None
        
        # Recarregar a página para mostrar as novas mensagens
        st.rerun()

if __name__ == "__main__":
    main()