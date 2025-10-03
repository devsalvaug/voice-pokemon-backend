# 🛠️ Voicebot Pokémon (Backend)

Backend desarrollado en **Node.js + Express** que sirve como puente entre el **frontend (Vue 3 + Vuetify)**, la **API de Google Gemini** y la **PokeAPI**.

Este servicio expone endpoints REST que permiten:

- Comunicarte con el modelo **Gemini** para interpretar comandos.
- Consultar información de Pokémon desde **PokeAPI**.
- Simular un sistema de favoritos (guardar, listar y eliminar).

---

## ✨ Funcionalidades

- 🤖 Endpoint para interactuar con **Gemini API** usando prompts de función.
- 🔍 Endpoint para **consultar datos de un Pokémon** desde [PokeAPI](https://pokeapi.co/).
- ❤️ Endpoints CRUD simulados para **favoritos de usuario**.
- 🌍 API REST sencilla con **Express** y **CORS habilitado** para el frontend.

---

## 🚀 Tecnologías utilizadas

- [Node.js](https://nodejs.org/)
- [Express.js](https://expressjs.com/)
- [CORS](https://www.npmjs.com/package/cors)
- [dotenv](https://www.npmjs.com/package/dotenv)
- [node-fetch](https://www.npmjs.com/package/node-fetch)
- [PokeAPI](https://pokeapi.co/)
- [Google Gemini API](https://ai.google.dev/)

---

## 📦 Instalación y ejecución

### 1️⃣ Clonar el repositorio

```bash
git clone https://github.com/tuusuario/voicebot-pokemon-backend.git
cd voicebot-pokemon-backend


Instalar dependencias
npm install

3️⃣ Configurar variables de entorno

Crea un archivo .env en la raíz con tu API key de Google Gemini:

PORT=3001
GEMINI_API_KEY=tu_api_key_de_google

4️⃣ Ejecutar en modo desarrollo
node index.js


La API quedará disponible en:
👉 http://localhost:3001

3001

🔌 Endpoints disponibles
🤖 Interacción con Gemini
POST /api/llm


Body:

{
  "messages": [
    { "role": "user", "content": "Dame información sobre Pikachu" }
  ]
}

🔍 Consultar Pokémon
GET /api/pokemon/:name


Ejemplo:

GET http://localhost:3001/api/pokemon/pikachu


Respuesta:

{
  "name": "pikachu",
  "types": ["electric"],
  "height": 4,
  "weight": 60,
  "sprite": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png"
}

❤️ Favoritos (simulado)

Guardar favorito

POST /api/favorites/:userId
Body: { "name": "pikachu" }


Listar favoritos

GET /api/favorites/:userId


Eliminar favorito

DELETE /api/favorites/:userId
Body: { "name": "pikachu" }
```
