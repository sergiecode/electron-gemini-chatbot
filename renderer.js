const chatContainer = document.getElementById('chatContainer');
const messageInput = document.getElementById('messageInput');
const sendButton = document.getElementById('sendButton');
const clearButton = document.getElementById('clearButton');

// Auto-resize del textarea
messageInput.addEventListener('input', function() {
  this.style.height = 'auto';
  this.style.height = Math.min(this.scrollHeight, 150) + 'px';
});

// Enviar mensaje con Enter (Shift+Enter para nueva línea)
messageInput.addEventListener('keydown', function(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

sendButton.addEventListener('click', sendMessage);
clearButton.addEventListener('click', clearConversation);

async function clearConversation() {
  if (confirm('¿Estás seguro de que quieres limpiar la conversación?')) {
    await window.electronAPI.clearHistory();
    chatContainer.innerHTML = `
      <div class="welcome-message">
        <div class="welcome-icon">✨</div>
        <h2>¡Hola! Soy tu asistente Gemini</h2>
        <p>Pregúntame lo que quieras. Estoy aquí para ayudarte.</p>
      </div>
    `;
  }
}

async function sendMessage() {
  const message = messageInput.value.trim();
  
  if (!message) return;

  // Limpiar input
  messageInput.value = '';
  messageInput.style.height = 'auto';

  // Eliminar mensaje de bienvenida si existe
  const welcomeMessage = chatContainer.querySelector('.welcome-message');
  if (welcomeMessage) {
    welcomeMessage.remove();
  }

  // Mostrar mensaje del usuario
  appendMessage(message, 'user');

  // Mostrar indicador de carga
  const loadingId = showLoading();

  // Deshabilitar botón mientras procesa
  sendButton.disabled = true;
  messageInput.disabled = true;

  try {
    // Llamar a la API a través del main process (seguro)
    const result = await window.electronAPI.sendMessage(message);

    // Quitar indicador de carga
    removeLoading(loadingId);

    if (result.success) {
      appendMessage(result.response, 'bot');
    } else {
      appendMessage(`❌ Error: ${result.error}`, 'error');
    }
  } catch (error) {
    removeLoading(loadingId);
    appendMessage(`❌ Error de conexión: ${error.message}`, 'error');
  } finally {
    // Rehabilitar input
    sendButton.disabled = false;
    messageInput.disabled = false;
    messageInput.focus();
  }
}

function appendMessage(text, type) {
  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${type}-message`;

  const avatar = document.createElement('div');
  avatar.className = 'avatar';
  avatar.textContent = type === 'user' ? '👤' : type === 'error' ? '⚠️' : '🤖';

  const content = document.createElement('div');
  content.className = 'message-content';
  content.textContent = text;

  messageDiv.appendChild(avatar);
  messageDiv.appendChild(content);
  chatContainer.appendChild(messageDiv);

  // Scroll automático al final
  chatContainer.scrollTop = chatContainer.scrollHeight;
}

function showLoading() {
  const loadingDiv = document.createElement('div');
  loadingDiv.className = 'message bot-message loading-message';
  loadingDiv.id = 'loading-' + Date.now();

  const avatar = document.createElement('div');
  avatar.className = 'avatar';
  avatar.textContent = '🤖';

  const content = document.createElement('div');
  content.className = 'message-content';
  content.innerHTML = '<div class="typing-indicator"><span></span><span></span><span></span></div>';

  loadingDiv.appendChild(avatar);
  loadingDiv.appendChild(content);
  chatContainer.appendChild(loadingDiv);

  chatContainer.scrollTop = chatContainer.scrollHeight;

  return loadingDiv.id;
}

function removeLoading(loadingId) {
  const loadingElement = document.getElementById(loadingId);
  if (loadingElement) {
    loadingElement.remove();
  }
}
