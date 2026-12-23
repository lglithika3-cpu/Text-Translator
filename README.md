# Text Translator

React and Tailwind text translator using the RapidAPI Google Translator MCP service.

## Setup

1. Install dependencies:

   ```powershell
   npm install
   ```

2. Add a new RapidAPI key to `.env`:

   ```text
   RAPIDAPI_KEY=your_new_key
   RAPIDAPI_HOST=google-translator9.p.rapidapi.com
   RAPIDAPI_MCP_URL=https://mcp.rapidapi.com
   PORT=3001
   ```

3. Start the project:

   ```powershell
   npm start
   ```

4. Open `http://localhost:5173`.

## Commands

- `npm start` - starts frontend and API server
- `npm run dev` - starts only the Vite frontend
- `npm run dev:server` - starts only the API server
- `npm run build` - creates a production build
- `npm run lint` - runs the linter
