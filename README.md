# Text Translator

A responsive text translation web application built using **React, Tailwind CSS, and JavaScript**, integrated with the **Google Translator MCP service through RapidAPI**.

The application provides a simple interface for translating text between supported languages.

## Features

- Text translation using Google Translator.
- Source and target language selection.
- Clean and user-friendly interface.
- Responsive design for different screen sizes.
- Copy translated text.
- Clear input and translation output.
- Input validation.
- API error handling.

## Technologies Used

- React.js
- JavaScript
- Tailwind CSS
- Node.js
- RapidAPI
- Google Translator MCP service
- Vite

## Project Structure

```text
Text Translator/
├── public/
├── scripts/
├── server/
├── src/
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Setup and Installation

### 1. Clone the Repository

```powershell
git clone https://github.com/lglithika3-cpu/Text-Translator.git
```

### 2. Navigate to the Project Directory

```powershell
cd Text-Translator
```

### 3. Install Dependencies

```powershell
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root project directory and add your RapidAPI configuration:

```env
RAPIDAPI_KEY=your_new_key
RAPIDAPI_HOST=google-translator9.p.rapidapi.com
RAPIDAPI_MCP_URL=https://mcp.rapidapi.com
PORT=3001
```

Replace `your_new_key` with your valid RapidAPI key.

**Security:** Never upload your `.env` file or expose your API credentials in the public GitHub repository.

### 5. Start the Application

```powershell
npm start
```

### 6. Open the Application

Open your browser and navigate to:

http://localhost:5173

## Available Commands

| Command | Description |
|---|---|
| `npm start` | Starts the frontend and API server |
| `npm run dev` | Starts only the Vite frontend |
| `npm run dev:server` | Starts only the API server |
| `npm run build` | Creates the production build |
| `npm run lint` | Runs the project linter |

## API Integration

The application uses the Google Translator MCP service through RapidAPI for translation functionality.

The backend manages API communication using environment variables to configure the RapidAPI connection.

A valid RapidAPI key and available API request quota are required for successful translation.

## Security

- API credentials are stored in environment variables.
- The `.env` file is excluded from Git tracking.
- Private API keys should never be committed to GitHub.
- The `.env.example` file provides a reference for environment configuration.

## Learning Outcomes

This project provides practical experience in:

- React component-based development.
- Responsive UI development using Tailwind CSS.
- JavaScript programming.
- Frontend and backend integration.
- Third-party API integration.
- Environment variable management.
- API request and error handling.
- Git and GitHub version control.

## Developer

**Lithika L.G**

GitHub Profile:  
https://github.com/lglithika3-cpu

## Project Repository

https://github.com/lglithika3-cpu/Text-Translator

---

**Project Name:** Text Translator  
**Project Type:** Web Application  
**Frontend:** React and Tailwind CSS  
**Backend:** Node.js  
**Translation Service:** Google Translator MCP via RapidAPI

*Developed as a practical web development project to strengthen frontend development and API integration skills.*
