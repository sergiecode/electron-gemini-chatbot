const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

let mainWindow;
let chatHistory = []; // Historial de conversación

// Inicializar Google Gemini con la API Key desde .env
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1000,
    height: 700,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    },
    icon: path.join(__dirname, 'icon.png'),
    autoHideMenuBar: true
  });

  mainWindow.loadFile('index.html');

  // Abrir DevTools en modo desarrollo
  // mainWindow.webContents.openDevTools();
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

// IPC Handler para procesar mensajes con Gemini
ipcMain.handle('send-message', async (event, message) => {
  try {
    // Verificar que la API Key esté configurada
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'tu_api_key_aqui') {
      throw new Error('API Key no configurada. Por favor, configura tu GEMINI_API_KEY en el archivo .env');
    }

    // Usar gemini-2.5-flash-lite (GRATUITO y disponible en tu API Key)
    const model = genAI.getGenerativeModel({ 
      model: 'gemini-2.5-flash-lite',
      generationConfig: {
        maxOutputTokens: 2000,
        temperature: 0.9,
      }
    });
    
    // Crear chat con historial
    const chat = model.startChat({
      history: chatHistory,
      generationConfig: {
        maxOutputTokens: 2000,
      },
    });
    
    const result = await chat.sendMessage(message);
    const response = await result.response;
    const text = response.text();
    
    // Guardar en el historial
    chatHistory.push({
      role: 'user',
      parts: [{ text: message }]
    });
    chatHistory.push({
      role: 'model',
      parts: [{ text: text }]
    });
    
    // Limitar historial a últimos 20 mensajes (10 intercambios)
    if (chatHistory.length > 20) {
      chatHistory = chatHistory.slice(-20);
    }
    
    return {
      success: true,
      response: text
    };
  } catch (error) {
    console.error('Error al comunicarse con Gemini:', error);
    
    // Mensaje más específico para errores de rate limit
    if (error.message && error.message.includes('429')) {
      return {
        success: false,
        error: 'Has excedido el límite de requests. Espera un minuto e intenta de nuevo.'
      };
    }
    
    return {
      success: false,
      error: error.message || 'Error desconocido al procesar tu mensaje'
    };
  }
});

// IPC Handler para limpiar historial
ipcMain.handle('clear-history', async () => {
  chatHistory = [];
  return { success: true };
});
