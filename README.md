# Text Translator

A modern and responsive text translation web application built with **React, Tailwind CSS, JavaScript, and Node.js**, integrated with the Google Translator service through RapidAPI.

The application provides a simple interface for translating text between supported languages, making multilingual communication easier and more convenient.

## Features

- **Text Translation:** Translate entered text into the selected target language.
- **Language Selection:** Choose source and target languages.
- **User-Friendly Interface:** Clean and intuitive application design.
- **Responsive Design:** Supports desktop, tablet, and mobile screen sizes.
- **Copy Translation:** Copy translated text easily.
- **Clear Text:** Clear the entered text and translation.
- **Input Validation:** Handle empty text input.
- **Error Handling:** Handle translation request failures and API errors.
- **API Integration:** Communicate with the Google Translator service through RapidAPI.

## Technologies Used

### Frontend
- React.js
- JavaScript
- Tailwind CSS
- Vite

### Backend
- Node.js
- RapidAPI
- Google Translator service

### Development Tools
- Visual Studio Code
- npm
- Git
- GitHub

## Project Structure

```text
Text Translator/
│
├── public/
│
├── scripts/
│
├── server/
│
├── src/
│
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Installation and Setup

Follow these steps to run the application locally.

### 1. Clone the Repository

```bash
git clone https://github.com/lglithika3-cpu/Text-Translator.git
```

### 2. Navigate to the Project Directory

```bash
cd Text-Translator
```

### 3. Install Dependencies

Install the required project dependencies using npm.

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory of the project.

Add your RapidAPI configuration:

```env
RAPIDAPI_KEY=your_rapidapi_key
RAPIDAPI_HOST=google-translator9.p.rapidapi.com
RAPIDAPI_MCP_URL=https://mcp.rapidapi.com
PORT=3001
```

Replace `your_rapidapi_key` with your valid RapidAPI key.

**Important:** Keep your API key private. Never upload the `.env` file or expose API credentials in frontend code or a public GitHub repository.

### 5. Start the Application

Run the following command:

```bash
npm start
```

This starts the frontend and API server using the configured project scripts.

### 6. Open the Application

Open your browser and visit:

```text
http://localhost:5173
```

The Text Translator application should now be accessible locally.

## Available npm Commands

| Command | Description |
|---|---|
| `npm start` | Starts the frontend and API server |
| `npm run dev` | Starts the Vite frontend only |
| `npm run dev:server` | Starts the API server only |
| `npm run build` | Generates the production build |
| `npm run lint` | Runs the project linter |

## API Integration

The application integrates with the Google Translator service through RapidAPI.

The backend uses environment variables to configure the API connection and protect the API credentials from direct exposure in the frontend.

A valid API key and an available RapidAPI subscription quota are required for successful translation requests.

## Security

- API credentials are maintained in environment variables.
- The `.env` file is excluded from Git tracking.
- API keys should never be committed to a public repository.
- The `.env.example` file can be used as a configuration reference without exposing private credentials.

## Learning Outcomes

Through this project, I gained practical experience in:

- Building user interfaces with React.
- Styling responsive applications using Tailwind CSS.
- Working with JavaScript and component-based development.
- Integrating third-party translation APIs.
- Connecting frontend applications with backend services.
- Managing environment variables.
- Handling API requests and errors.
- Using Git and GitHub for version control.

## Future Enhancements

- Add support for more languages.
- Introduce translation history.
- Add speech-to-text functionality.
- Implement text-to-speech functionality.
- Improve translation loading and error feedback.
- Deploy the application for public access.

## Developer

**Lithika L.G**

GitHub Profile:  
https://github.com/lglithika3-cpu

## GitHub Repository

**Text Translator**

https://github.com/lglithika3-cpu/Text-Translator

---

**Project:** Text Translator  
**Technology:** React, Tailwind CSS, JavaScript, Node.js and RapidAPI  
**Status:** Developed

*Built to demonstrate practical skills in frontend development, backend integration, API communication, and responsive web application development.*
