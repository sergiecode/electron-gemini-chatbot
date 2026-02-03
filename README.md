# 🤖 Electron Gemini Chatbot

Una aplicación de escritorio moderna desarrollada con **Electron** y **Google Gemini AI** que permite interactuar con inteligencia artificial de forma segura y eficiente.

![Electron](https://img.shields.io/badge/Electron-30.0.0-47848F?style=for-the-badge&logo=electron&logoColor=white)
![Google AI](https://img.shields.io/badge/Google%20Gemini-API-4285F4?style=for-the-badge&logo=google&logoColor=white)
![TypeScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## ✨ Características

- 🎨 **Interfaz moderna** con tema oscuro profesional
- 💬 **Memoria de conversación** - El chatbot recuerda el contexto
- 🔒 **Seguridad total** - API Key protegida en el backend
- ⚡ **Respuestas en tiempo real** con Google Gemini 2.5 Flash Lite
- 🗑️ **Control total** - Limpia el historial cuando quieras
- 🌐 **Arquitectura IPC** - Comunicación segura entre procesos

## 🚀 Instalación

### Prerrequisitos

- [Node.js](https://nodejs.org/) (versión 18 o superior)
- Una API Key de Google Gemini (gratuita)

### Pasos

1. **Clona este repositorio**

```bash
git clone https://github.com/sergiecode/electron-gemini-chatbot.git
cd electron-gemini-chatbot
```

2. **Instala las dependencias**

```bash
npm install
```

3. **Configura tu API Key**

Crea un archivo `.env` en la raíz del proyecto:

```env
GEMINI_API_KEY=tu_api_key_aqui
```

> 💡 **Obtén tu API Key gratuita:** [Google AI Studio](https://makersuite.google.com/app/apikey)

4. **Ejecuta la aplicación**

```bash
npm start
```

## 🏗️ Arquitectura

```
┌─────────────────────────────────────────┐
│          ELECTRON APP                   │
├─────────────────────────────────────────┤
│                                         │
│  ┌──────────────┐    ┌──────────────┐  │
│  │  Renderer    │◄──►│  Preload.js  │  │
│  │  Process     │    │  (Bridge)    │  │
│  │  (Frontend)  │    └──────────────┘  │
│  └──────────────┘           ▲          │
│                              │          │
│                              ▼          │
│                    ┌──────────────┐    │
│                    │  Main Process│    │
│                    │  (Backend)   │    │
│                    └──────────────┘    │
│                              │          │
└──────────────────────────────┼──────────┘
                               ▼
                    ┌──────────────────┐
                    │  Google Gemini   │
                    │      API         │
                    └──────────────────┘
```

### Flujo de Seguridad

1. **Usuario escribe mensaje** → Renderer Process
2. **IPC Channel (seguro)** → Preload Script (Context Bridge)
3. **Main Process** → Recibe mensaje y llama a Gemini API
4. **Gemini API** → Procesa y responde
5. **Main Process** → Devuelve respuesta
6. **Renderer Process** → Muestra respuesta al usuario

> ⚠️ **La API Key NUNCA se expone en el frontend**

## 📦 Tecnologías Utilizadas

- **[Electron](https://www.electronjs.org/)** - Framework para apps de escritorio
- **[Google Generative AI](https://ai.google.dev/)** - SDK oficial de Gemini
- **[dotenv](https://github.com/motdotla/dotenv)** - Gestión de variables de entorno
- **HTML5 / CSS3 / JavaScript ES6+** - Frontend moderno

## 🎨 Capturas de Pantalla

*Aplicación con tema oscuro profesional y diseño moderno*

## 🔧 Desarrollo

### Scripts Disponibles

```bash
npm start       # Inicia la aplicación
npm run dev     # Modo desarrollo
```

### Estructura del Proyecto

```
electron-gemini-chatbot/
├── main.js              # Proceso principal de Electron
├── preload.js           # Script de seguridad (bridge)
├── renderer.js          # Lógica del frontend
├── index.html           # Interfaz de usuario
├── styles.css           # Estilos (tema oscuro)
├── package.json         # Dependencias y scripts
├── .env                 # Variables de entorno (NO SUBIR A GIT)
├── .env.example         # Plantilla de configuración
├── .gitignore           # Archivos ignorados
└── README.md            # Este archivo
```

## ⚠️ Importante

- **NUNCA** subas el archivo `.env` a Git
- El archivo `.gitignore` ya está configurado para proteger tu API Key
- Si compartes el código, usa `.env.example` como plantilla

## 🤝 Contribuciones

Este proyecto fue creado con fines educativos para mi canal de YouTube. Si quieres aprender más sobre desarrollo:

## 👨‍💻 Sobre el Autor

**SergieCode** - Software Engineer & Tech Lead

Soy un desarrollador especializado en Frontend y actualmente me desempeño como Tech Lead en una importante empresa americana de seguros. Además, soy creador de contenido educativo, ofreciendo cursos gratuitos de programación y charlas sobre Inteligencia Artificial.

He tenido la oportunidad de enseñar en:
- 🎓 **UTN** (Universidad Tecnológica Nacional)
- 💻 **Codo a Codo** y **Argentina Programa 4.0**
- 🏢 **Digital House** - Certified Tech Developer

### 🌐 Redes Sociales

- 📸 **Instagram:** [@sergiecode](https://www.instagram.com/sergiecode)
- 🧑🏼‍💻 **LinkedIn:** [linkedin.com/in/sergiecode](https://www.linkedin.com/in/sergiecode/)
- 📽️ **YouTube:** [@SergieCode](https://www.youtube.com/@SergieCode)
- 😺 **GitHub:** [github.com/sergiecode](https://github.com/sergiecode)
- 👤 **Facebook:** [facebook.com/sergiecodeok](https://www.facebook.com/sergiecodeok)
- 🎞️ **TikTok:** [@sergiecode](https://www.tiktok.com/@sergiecode)
- 🕊️ **Twitter:** [@sergiecode](https://twitter.com/sergiecode)
- 🧵 **Threads:** [@sergiecode](https://www.threads.net/@sergiecode)
