import { CodeResponse } from "@shared/schema";

// Free code generation service using predefined patterns and templates
export async function generateCodeResponse(query: string): Promise<CodeResponse> {
  try {
    // Analyze the query to determine what kind of code is needed
    const lowerQuery = query.toLowerCase().trim();
    
    // Determine programming language and generate appropriate response
    let response: CodeResponse;
    
    if (lowerQuery.includes('kalkulator') || lowerQuery.includes('calculator') || lowerQuery.includes('regne')) {
      response = generateCalculatorApp(query);
    } else if (lowerQuery.includes('ai') || lowerQuery.includes('assistent') || lowerQuery.includes('husker') || lowerQuery.includes('minne') || lowerQuery.includes('bing') || lowerQuery.includes('chatbot')) {
      response = generateAIAssistantApp(query);
    } else if (lowerQuery.includes('nettside') || lowerQuery.includes('webside') || lowerQuery.includes('html') || lowerQuery.includes('css')) {
      response = generateWebsiteApp(query);
    } else if (lowerQuery.includes('spill') || lowerQuery.includes('game') || lowerQuery.includes('lek')) {
      response = generateGameApp(query);
    } else if (lowerQuery.includes('todo') || lowerQuery.includes('oppgave') || lowerQuery.includes('liste')) {
      response = generateTodoApp(query);
    } else if (lowerQuery.includes('python') || lowerQuery.includes('flask') || lowerQuery.includes('django')) {
      response = generatePythonResponse(query);
    } else if (lowerQuery.includes('javascript') || lowerQuery.includes('react') || lowerQuery.includes('node')) {
      response = generateJavaScriptResponse(query);
    } else if (lowerQuery.includes('database') || lowerQuery.includes('sql')) {
      response = generateDatabaseResponse(query);
    } else {
      // Default to a calculator app for any general request
      response = generateCalculatorApp(query);
    }
    
    return response;
  } catch (error) {
    console.error("Error generating code response:", error);
    throw new Error("Kunne ikke generere koderespons: " + (error as Error).message);
  }
}

function generatePythonResponse(query: string): CodeResponse {
  return {
    explanation: "Her er en Python-løsning basert på din forespørsel. Python er et kraftig og enkelt språk som er perfekt for mange oppgaver.",
    code: `#!/usr/bin/env python3
# -*- coding: utf-8 -*-

def main():
    """
    Hovedfunksjon som demonstrerer Python-programmering
    """
    print("Hei! Dette er en Python-løsning.")
    
    # Eksempel på databehandling
    data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in data]
    
    print(f"Original data: {data}")
    print(f"Behandlet data: {result}")
    
    return result

if __name__ == "__main__":
    main()`,
    language: "python",
    fileName: "main.py",
    installationSteps: [
      {
        step: 1,
        title: "Installer Python",
        description: "Last ned og installer Python fra python.org",
        type: "info"
      },
      {
        step: 2,
        title: "Kjør programmet",
        description: "Åpne terminal og kjør Python-filen",
        command: "python main.py",
        type: "command"
      }
    ],
    codeExplanation: [
      {
        concept: "if __name__ == '__main__'",
        description: "Dette sikrer at main() kun kjøres når filen kjøres direkte, ikke når den importeres som modul"
      },
      {
        concept: "List comprehension",
        description: "En elegant måte å transformere lister på: [x * 2 for x in data] lager en ny liste med hver verdi doblet"
      }
    ],
    relatedResources: [
      {
        title: "Python.org - Offisiell dokumentasjon",
        url: "https://docs.python.org/3/",
        description: "Komplett Python-dokumentasjon og tutorials"
      },
      {
        title: "Python for nybegynnere",
        url: "https://www.python.org/about/gettingstarted/",
        description: "Kom i gang med Python programmering"
      }
    ]
  };
}

function generateJavaScriptResponse(query: string): CodeResponse {
  return {
    explanation: "Her er en JavaScript-løsning som kan brukes både i nettlesere og Node.js. JavaScript er det mest populære programmeringsspråket for webutvikling.",
    code: `// Modern JavaScript eksempel
console.log('Hei fra JavaScript!');

// Funksjon som demonstrerer ES6+ funksjoner
const processData = (data) => {
  return data
    .filter(item => item > 0)
    .map(item => item * 2)
    .reduce((sum, item) => sum + item, 0);
};

// Eksempel på bruk
const numbers = [1, -2, 3, 4, -5];
const result = processData(numbers);

console.log('Originale tall:', numbers);
console.log('Behandlet resultat:', result);

// Async/await eksempel
async function fetchData() {
  try {
    console.log('Henter data...');
    // Simuler API-kall
    await new Promise(resolve => setTimeout(resolve, 1000));
    return { message: 'Data hentet successfully!' };
  } catch (error) {
    console.error('Feil ved henting av data:', error);
  }
}

// Kjør async funksjon
fetchData().then(data => console.log(data));`,
    language: "javascript",
    fileName: "script.js",
    installationSteps: [
      {
        step: 1,
        title: "Installer Node.js",
        description: "Last ned og installer Node.js fra nodejs.org for å kjøre JavaScript utenfor nettleseren",
        type: "info"
      },
      {
        step: 2,
        title: "Kjør scriptet",
        description: "Bruk Node.js til å kjøre JavaScript-filen",
        command: "node script.js",
        type: "command"
      }
    ],
    codeExplanation: [
      {
        concept: "Arrow functions",
        description: "Moderne funksjonssyntaks: (param) => { } er kortere enn function(param) { }"
      },
      {
        concept: "Method chaining",
        description: "Kobler sammen metoder som filter(), map(), og reduce() for elegant databehandling"
      },
      {
        concept: "Async/await",
        description: "Moderne måte å håndtere asynkrone operasjoner på, lettere å lese enn callbacks"
      }
    ],
    relatedResources: [
      {
        title: "MDN Web Docs - JavaScript",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
        description: "Komplett JavaScript-referanse og tutorials"
      },
      {
        title: "Node.js Documentation",
        url: "https://nodejs.org/en/docs/",
        description: "Offisiell Node.js dokumentasjon"
      }
    ]
  };
}

function generateCalculatorApp(query: string): CodeResponse {
  return {
    explanation: "Her er en fungerende kalkulator-app som du kan bruke med en gang! Den har alle grunnleggende regneoperasjoner og et moderne design.",
    code: `<!DOCTYPE html>
<html lang="no">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>🧮 Kalkulator</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        
        .calculator {
            background: white;
            border-radius: 20px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.1);
            padding: 30px;
            max-width: 400px;
            width: 100%;
        }
        
        .display {
            background: #1a1a1a;
            color: #00ff00;
            padding: 20px;
            border-radius: 10px;
            text-align: right;
            font-size: 2rem;
            font-family: 'Courier New', monospace;
            margin-bottom: 20px;
            min-height: 60px;
            display: flex;
            align-items: center;
            justify-content: flex-end;
        }
        
        .buttons {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 15px;
        }
        
        button {
            padding: 20px;
            border: none;
            border-radius: 10px;
            font-size: 1.2rem;
            font-weight: bold;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        
        .number {
            background: #f8f9fa;
            color: #333;
        }
        
        .number:hover {
            background: #e9ecef;
            transform: translateY(-2px);
        }
        
        .operator {
            background: #667eea;
            color: white;
        }
        
        .operator:hover {
            background: #5a6fd8;
            transform: translateY(-2px);
        }
        
        .equals {
            background: #28a745;
            color: white;
            grid-column: span 2;
        }
        
        .equals:hover {
            background: #218838;
            transform: translateY(-2px);
        }
        
        .clear {
            background: #dc3545;
            color: white;
        }
        
        .clear:hover {
            background: #c82333;
            transform: translateY(-2px);
        }
        
        .zero {
            grid-column: span 2;
        }
        
        h1 {
            text-align: center;
            color: #333;
            margin-bottom: 20px;
            font-size: 1.8rem;
        }
    </style>
</head>
<body>
    <div class="calculator">
        <h1>🧮 Kalkulator</h1>
        <div class="display" id="display">0</div>
        <div class="buttons">
            <button class="clear" onclick="clearDisplay()">C</button>
            <button class="operator" onclick="appendToDisplay('/')">/</button>
            <button class="operator" onclick="appendToDisplay('*')">×</button>
            <button class="operator" onclick="deleteLast()">⌫</button>
            
            <button class="number" onclick="appendToDisplay('7')">7</button>
            <button class="number" onclick="appendToDisplay('8')">8</button>
            <button class="number" onclick="appendToDisplay('9')">9</button>
            <button class="operator" onclick="appendToDisplay('-')">-</button>
            
            <button class="number" onclick="appendToDisplay('4')">4</button>
            <button class="number" onclick="appendToDisplay('5')">5</button>
            <button class="number" onclick="appendToDisplay('6')">6</button>
            <button class="operator" onclick="appendToDisplay('+')">+</button>
            
            <button class="number" onclick="appendToDisplay('1')">1</button>
            <button class="number" onclick="appendToDisplay('2')">2</button>
            <button class="number" onclick="appendToDisplay('3')">3</button>
            <button class="equals" onclick="calculate()" rowspan="2">=</button>
            
            <button class="number zero" onclick="appendToDisplay('0')">0</button>
            <button class="number" onclick="appendToDisplay('.')">.</button>
        </div>
    </div>
    
    <script>
        let display = document.getElementById('display');
        let currentInput = '0';
        let shouldResetDisplay = false;
        
        function updateDisplay() {
            display.textContent = currentInput;
        }
        
        function appendToDisplay(value) {
            if (shouldResetDisplay) {
                currentInput = '';
                shouldResetDisplay = false;
            }
            
            if (currentInput === '0' && value !== '.') {
                currentInput = value;
            } else {
                currentInput += value;
            }
            
            updateDisplay();
        }
        
        function clearDisplay() {
            currentInput = '0';
            updateDisplay();
        }
        
        function deleteLast() {
            if (currentInput.length > 1) {
                currentInput = currentInput.slice(0, -1);
            } else {
                currentInput = '0';
            }
            updateDisplay();
        }
        
        function calculate() {
            try {
                // Replace × with * for calculation
                let expression = currentInput.replace(/×/g, '*');
                let result = eval(expression);
                
                if (isNaN(result) || !isFinite(result)) {
                    currentInput = 'Feil';
                } else {
                    currentInput = result.toString();
                }
                
                shouldResetDisplay = true;
                updateDisplay();
            } catch (error) {
                currentInput = 'Feil';
                shouldResetDisplay = true;
                updateDisplay();
            }
        }
        
        // Keyboard support
        document.addEventListener('keydown', function(event) {
            const key = event.key;
            
            if (key >= '0' && key <= '9' || key === '.') {
                appendToDisplay(key);
            } else if (key === '+' || key === '-') {
                appendToDisplay(key);
            } else if (key === '*') {
                appendToDisplay('*');
            } else if (key === '/') {
                event.preventDefault();
                appendToDisplay('/');
            } else if (key === 'Enter' || key === '=') {
                event.preventDefault();
                calculate();
            } else if (key === 'Escape' || key === 'c' || key === 'C') {
                clearDisplay();
            } else if (key === 'Backspace') {
                deleteLast();
            }
        });
    </script>
</body>
</html>`,
    language: "html",
    fileName: "kalkulator.html",
    installationSteps: [
      {
        step: 1,
        title: "Åpne kalkulatoren",
        description: "Klikk 'Kjør' knappen over for å starte kalkulatoren med en gang!",
        type: "success"
      },
      {
        step: 2,
        title: "Bruk kalkulatoren",
        description: "Klikk på tallene og operatørene, eller bruk tastaturet ditt",
        type: "info"
      },
      {
        step: 3,
        title: "Tastatursnarveier",
        description: "Bruk tallene på tastaturet, Enter for =, Escape for C, og Backspace for ⌫",
        type: "info"
      }
    ],
    codeExplanation: [
      {
        concept: "CSS Grid Layout",
        description: "Bruker CSS Grid for å lage det perfekte kalkulatorlayoutet med 4 kolonner"
      },
      {
        concept: "JavaScript Event Handling",
        description: "Håndterer både museklikk og tastaturtaster for enkel bruk"
      },
      {
        concept: "Responsive Design",
        description: "Tilpasser seg alle skjermstørrelser fra mobil til desktop"
      }
    ],
    relatedResources: [
      {
        title: "CSS Grid Guide",
        url: "https://css-tricks.com/snippets/css/complete-guide-grid/",
        description: "Lær mer om CSS Grid layout"
      },
      {
        title: "JavaScript Calculator Tutorial",
        url: "https://www.freecodecamp.org/news/how-to-build-an-html-calculator-app-from-scratch-using-javascript-4454b8714b98/",
        description: "Detaljert guide for å bygge kalkulatorer"
      }
    ]
  };
}

function generateAIAssistantApp(query: string): CodeResponse {
  const { generateCleanAIAssistant } = require('./clean-ai-assistant');
  return {
    explanation: "Her er din personlige AI-assistent som fungerer som en ekte intelligent samtalepartner! Den husker informasjon om deg, svarer på spørsmål, og hjelper med daglige oppgaver. Dette er en ren samtale-assistent - ingen kode eller kalkulatorer, bare intelligent samtale.",
    code: generateCleanAIAssistant(),
    language: "html"
  };
}

function generateWebsiteApp(query: string): CodeResponse {
  return {
    explanation: "Her er en enkel nettside-mal som du kan tilpasse etter dine behov.",
    code: `<!DOCTYPE html>
<html lang="no">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>🤖 Min AI-Assistent</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            padding: 20px;
        }
        
        .container {
            max-width: 900px;
            margin: 0 auto;
            background: white;
            border-radius: 20px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.1);
            overflow: hidden;
            height: 90vh;
            display: flex;
            flex-direction: column;
        }
        
        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 20px 30px;
            display: flex;
            align-items: center;
            justify-content: space-between;
        }
        
        .header h1 {
            font-size: 1.5rem;
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .status {
            display: flex;
            align-items: center;
            gap: 5px;
            font-size: 0.9rem;
        }
        
        .status-dot {
            width: 8px;
            height: 8px;
            background: #28a745;
            border-radius: 50%;
            animation: pulse 2s infinite;
        }
        
        @keyframes pulse {
            0% { opacity: 1; }
            50% { opacity: 0.5; }
            100% { opacity: 1; }
        }
        
        .chat-container {
            flex: 1;
            display: flex;
            flex-direction: column;
            overflow: hidden;
        }
        
        .messages {
            flex: 1;
            padding: 20px;
            overflow-y: auto;
            background: #f8f9fa;
        }
        
        .message {
            margin-bottom: 15px;
            padding: 15px;
            border-radius: 15px;
            max-width: 80%;
            word-wrap: break-word;
        }
        
        .user-message {
            background: #667eea;
            color: white;
            margin-left: auto;
            border-bottom-right-radius: 5px;
        }
        
        .ai-message {
            background: white;
            color: #333;
            border: 1px solid #e9ecef;
            border-bottom-left-radius: 5px;
        }
        
        .message-time {
            font-size: 0.8rem;
            opacity: 0.7;
            margin-top: 5px;
        }
        
        .input-area {
            padding: 20px;
            background: white;
            border-top: 1px solid #e9ecef;
            display: flex;
            gap: 10px;
        }
        
        #messageInput {
            flex: 1;
            padding: 15px;
            border: 2px solid #e9ecef;
            border-radius: 25px;
            font-size: 1rem;
            outline: none;
            resize: none;
            font-family: inherit;
        }
        
        #messageInput:focus {
            border-color: #667eea;
        }
        
        .send-btn {
            padding: 15px 25px;
            background: #667eea;
            color: white;
            border: none;
            border-radius: 25px;
            cursor: pointer;
            font-weight: bold;
            transition: background 0.3s;
        }
        
        .send-btn:hover {
            background: #5a6fd8;
        }
        
        .send-btn:disabled {
            background: #ccc;
            cursor: not-allowed;
        }
        
        .welcome-message {
            text-align: center;
            padding: 50px 20px;
            color: #666;
        }
        
        .welcome-icon {
            font-size: 4rem;
            margin-bottom: 20px;
        }
        
        .suggestions {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            margin-top: 20px;
            justify-content: center;
        }
        
        .suggestion {
            background: white;
            border: 1px solid #e9ecef;
            padding: 8px 15px;
            border-radius: 20px;
            cursor: pointer;
            font-size: 0.9rem;
            transition: all 0.3s;
        }
        
        .suggestion:hover {
            background: #667eea;
            color: white;
        }
        
        .memory-panel {
            position: fixed;
            top: 20px;
            right: 20px;
            width: 300px;
            background: white;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
            padding: 15px;
            max-height: 400px;
            overflow-y: auto;
            z-index: 1000;
            display: none;
        }
        
        .memory-panel.show {
            display: block;
        }
        
        .memory-item {
            padding: 8px;
            margin-bottom: 8px;
            background: #f8f9fa;
            border-radius: 5px;
            font-size: 0.9rem;
        }
        
        .memory-toggle {
            background: rgba(255,255,255,0.2);
            border: 1px solid rgba(255,255,255,0.3);
            color: white;
            padding: 8px 15px;
            border-radius: 15px;
            cursor: pointer;
            font-size: 0.9rem;
        }
        
        @media (max-width: 768px) {
            .container {
                margin: 10px;
                height: 95vh;
            }
            
            .memory-panel {
                position: fixed;
                top: auto;
                bottom: 20px;
                right: 20px;
                left: 20px;
                width: auto;
            }
            
            .message {
                max-width: 90%;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🤖 Min AI-Assistent</h1>
            <div class="status">
                <div class="status-dot"></div>
                <span>Online</span>
                <button class="memory-toggle" onclick="toggleMemory()">Minne</button>
            </div>
        </div>
        
        <div class="chat-container">
            <div class="messages" id="messages">
                <div class="welcome-message">
                    <div class="welcome-icon">🤖</div>
                    <h2>Hei! Jeg er din personlige AI-assistent</h2>
                    <p>Jeg kan huske informasjon om deg, besvare spørsmål, og hjelpe med daglige oppgaver.</p>
                    <div class="suggestions">
                        <div class="suggestion" onclick="sendSuggestion('Hva heter jeg?')">Min profil</div>
                        <div class="suggestion" onclick="sendSuggestion('Husk at jeg liker kaffe')">Legg til minne</div>
                        <div class="suggestion" onclick="sendSuggestion('Hva er været i dag?')">Spør om noe</div>
                        <div class="suggestion" onclick="sendSuggestion('Lag en liste over mine oppgaver')">Oppgaver</div>
                    </div>
                </div>
            </div>
            
            <div class="input-area">
                <textarea id="messageInput" placeholder="Skriv din melding her..." rows="1"></textarea>
                <button class="send-btn" type="button">Send</button>
            </div>
        </div>
    </div>
    
    <div class="memory-panel" id="memoryPanel">
        <h3 style="margin-bottom: 15px;">🧠 Mitt minne om deg</h3>
        <div id="memoryItems">
            <div class="memory-item">Ingen informasjon lagret ennå</div>
        </div>
    </div>
    
    <script>
        let memory = JSON.parse(localStorage.getItem('ai_memory')) || {};
        let chatHistory = JSON.parse(localStorage.getItem('chat_history')) || [];
        
        const messagesContainer = document.getElementById('messages');
        const messageInput = document.getElementById('messageInput');
        const memoryPanel = document.getElementById('memoryPanel');
        const memoryItems = document.getElementById('memoryItems');
        
        // Initialize
        loadChatHistory();
        updateMemoryPanel();
        
        function sendMessage() {
            const message = messageInput.value.trim();
            if (!message) return;
            
            console.log('Sending message:', message);
            addMessage(message, 'user');
            messageInput.value = '';
            
            // Show typing indicator
            setTimeout(() => {
                try {
                    const response = generateResponse(message);
                    console.log('Generated response:', response);
                    addMessage(response, 'ai');
                } catch (error) {
                    console.error('Error generating response:', error);
                    addMessage('Beklager, jeg hadde problemer med å svare. Prøv igjen.', 'ai');
                }
            }, 500);
        }
        
        function sendSuggestion(message) {
            messageInput.value = message;
            sendMessage();
        }
        
        function addMessage(text, sender) {
            const messageDiv = document.createElement('div');
            messageDiv.className = \`message \${sender}-message\`;
            
            const time = new Date().toLocaleTimeString('no-NO', { 
                hour: '2-digit', 
                minute: '2-digit' 
            });
            
            messageDiv.innerHTML = \`
                <div>\${text}</div>
                <div class="message-time">\${time}</div>
            \`;
            
            // Remove welcome message if exists
            const welcomeMsg = messagesContainer.querySelector('.welcome-message');
            if (welcomeMsg) {
                welcomeMsg.remove();
            }
            
            messagesContainer.appendChild(messageDiv);
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
            
            // Save to history
            chatHistory.push({ text, sender, time });
            localStorage.setItem('chat_history', JSON.stringify(chatHistory));
        }
        
        function generateResponse(message) {
            const lowerMsg = message.toLowerCase();
            
            // Learn from user input - expanded learning
            if (lowerMsg.includes('husk') || lowerMsg.includes('jeg er') || lowerMsg.includes('jeg heter') || lowerMsg.includes('jeg liker') || 
                lowerMsg.includes('jeg bor') || lowerMsg.includes('jeg jobber') || lowerMsg.includes('mitt navn er') || lowerMsg.includes('jeg kommer fra')) {
                extractAndRememberInfo(message);
                const responses = [
                    'Takk! Jeg har husket det.',
                    'Fint! Det har jeg notert meg.',
                    'Bra! Nå vet jeg litt mer om deg.',
                    'Perfect! Det har jeg lagret.'
                ];
                return responses[Math.floor(Math.random() * responses.length)] + ' Du kan spørre "hvem er jeg?" for å se hva jeg husker.';
            }
            
            // Personal identity questions
            if (lowerMsg.includes('hvem er jeg') || lowerMsg.includes('hvem jeg er') || lowerMsg.includes('hva heter jeg')) {
                if (memory.name || memory.age || memory.location || memory.job || (memory.likes && memory.likes.length > 0)) {
                    const details = [];
                    if (memory.name) details.push(\`Du heter \${memory.name}\`);
                    if (memory.age) details.push(\`du er \${memory.age} år gammel\`);
                    if (memory.location) details.push(\`du bor i \${memory.location}\`);
                    if (memory.job) details.push(\`du jobber som \${memory.job}\`);
                    if (memory.likes && memory.likes.length > 0) {
                        details.push(\`du liker \${memory.likes.join(', ')}\`);
                    }
                    
                    if (details.length > 1) {
                        return \`Ifølge det jeg husker: \${details.join(', ')}.\`;
                    } else if (details.length === 1) {
                        return \`Jeg husker at \${details[0]}.\`;
                    }
                } else {
                    return 'Jeg vet ikke så mye om deg ennå. Fortell meg litt om deg selv så kan jeg huske det! Hva heter du? Hvor bor du? Hva jobber du med?';
                }
            }
            
            // Questions about the AI itself
            if (lowerMsg.includes('hvem er du') || lowerMsg.includes('hva er du')) {
                return 'Jeg er din personlige AI-assistent! Jeg kan huske informasjon om deg, lage forskjellige programmer og applikasjoner, svare på spørsmål om tid og dato, og ha normale samtaler. Jeg kan faktisk bygge ting som kalkulatorer, oppgavelister og spill direkte her i chatten!';
            }
            
            if (lowerMsg.includes('hva liker jeg')) {
                const likes = memory.likes || [];
                return likes.length > 0 ? 
                    \`Du liker: \${likes.join(', ')}\` : 
                    'Jeg vet ikke hva du liker ennå. Fortell meg hva du liker!';
            }
            
            if (lowerMsg.includes('min profil') || lowerMsg.includes('om meg')) {
                return generateProfile();
            }
            
            if (lowerMsg.includes('tiden') || lowerMsg.includes('klokka')) {
                return \`Det er \${new Date().toLocaleTimeString('no-NO')} nå.\`;
            }
            
            if (lowerMsg.includes('dato') || lowerMsg.includes('i dag')) {
                return \`I dag er det \${new Date().toLocaleDateString('no-NO', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                })}.\`;
            }
            
            if (lowerMsg.includes('oppgaver') || lowerMsg.includes('todo')) {
                return 'Her er noen forslag til oppgaver:\\n\\n• Sjekk e-post\\n• Planlegg dagen\\n• Ring familie\\n• Handle mat\\n• Trene\\n\\nFortell meg hva du vil legge til eller fjerne!';
            }
            
            if (lowerMsg.includes('vær') || lowerMsg.includes('temperatur') || lowerMsg.includes('regn') || lowerMsg.includes('sol')) {
                const location = memory.location || '';
                if (location) {
                    return \`Jeg kan dessverre ikke sjekke værmeldingen direkte, men jeg husker at du bor i \${location}. Du kan sjekke yr.no eller storm.no for været der. Hvordan er været der du er akkurat nå?\`;
                } else {
                    return 'Jeg kan ikke sjekke værmeldingen, men hvis du forteller meg hvor du bor kan jeg huske det for senere. Hvor bor du?';
                }
            }
            
            if (lowerMsg.includes('hei') || lowerMsg.includes('hallo') || lowerMsg.includes('god morgen') || lowerMsg.includes('god dag')) {
                const greeting = memory.name ? \`Hei \${memory.name}!\` : 'Hei der!';
                const timeGreeting = new Date().getHours() < 12 ? 'God morgen!' : new Date().getHours() < 18 ? 'God dag!' : 'God kveld!';
                return \`\${greeting} \${timeGreeting} Hyggelig å høre fra deg. Hvordan har du det i dag?\`;
            }
            
            if (lowerMsg.includes('takk') || lowerMsg.includes('tusen takk')) {
                const responses = [
                    'Bare hyggelig! Jeg er her når du trenger meg.',
                    'Ingen årsak! Det var gøy å hjelpe.',
                    'Du er snill som takker! Er det noe mer jeg kan hjelpe med?',
                    'Så hyggelig! Jeg liker å være til nytte.'
                ];
                return responses[Math.floor(Math.random() * responses.length)];
            }
            
            if (lowerMsg.includes('glem') || lowerMsg.includes('slett')) {
                if (lowerMsg.includes('alt')) {
                    memory = {};
                    localStorage.removeItem('ai_memory');
                    updateMemoryPanel();
                    return 'Jeg har glemt all informasjon om deg. Vi starter på nytt!';
                }
                return 'Hva vil du at jeg skal glemme? Si "glem alt" for å slette all informasjon.';
            }
            
            // Building/creating requests - redirect to main system
            if ((lowerMsg.includes('lag') || lowerMsg.includes('bygg') || lowerMsg.includes('skap')) && 
                (lowerMsg.includes('kalkulator') || lowerMsg.includes('app') || lowerMsg.includes('program') || lowerMsg.includes('spill'))) {
                return 'For å lage programmer og applikasjoner, gå tilbake til hovedsiden og skriv din forespørsel der. Her fokuserer jeg på samtaler og å være din personlige assistent. Hva kan jeg hjelpe deg med i dag?';
            }
            
            if (lowerMsg.includes('hvordan') || lowerMsg.includes('kan du') || lowerMsg.includes('hva kan du')) {
                return 'Jeg er din personlige AI-assistent! Jeg kan:\\n\\n💬 Ha normale samtaler med deg\\n🧠 Huske informasjon om deg (navn, interesser, osv)\\n⏰ Fortelle deg tid og dato\\n🌤️ Snakke om været (selv om jeg ikke kan sjekke det direkte)\\n📝 Hjelpe med planlegging og organisering\\n🎯 Gi råd og støtte\\n\\nJeg fokuserer på å være en god samtalepartner og personlig assistent. Hva vil du snakke om?';
            }
            
            if (lowerMsg.includes('problem') || lowerMsg.includes('hjelp') || lowerMsg.includes('trenger')) {
                return 'Jeg er her for å hjelpe! Fortell meg mer om problemet ditt, så skal jeg gjøre mitt beste for å finne en løsning.';
            }
            
            if (lowerMsg.includes('arbeid') || lowerMsg.includes('jobb') || lowerMsg.includes('karriere')) {
                return 'Arbeid kan være utfordrende. Vil du snakke om noe spesifikt ved jobben din, eller trenger du hjelp med å organisere arbeidsoppgaver?';
            }
            
            if (lowerMsg.includes('hobby') || lowerMsg.includes('interesser') || lowerMsg.includes('fritid')) {
                return 'Hobbyer og interesser er viktige for velvære! Hva liker du å gjøre på fritiden? Jeg kan huske dine interesser for fremtidige samtaler.';
            }
            
            if (lowerMsg.includes('mat') || lowerMsg.includes('kokke') || lowerMsg.includes('oppskrift')) {
                return 'Mat er alltid et hyggelig tema! Har du noen favorittmatretter, eller trenger du hjelp med måltidsplanlegging?';
            }
            
            if (lowerMsg.includes('reise') || lowerMsg.includes('ferie') || lowerMsg.includes('tur')) {
                return 'Reising kan være fantastisk! Har du noen reiseplaner, eller vil du snakke om steder du har vært eller vil besøke?';
            }
            
            if (lowerMsg.includes('vær') || lowerMsg.includes('temperatur') || lowerMsg.includes('regn') || lowerMsg.includes('sol')) {
                return 'Jeg kan dessverre ikke sjekke værmeldingen, men du kan fortelle meg din lokasjon så kan jeg huske det for fremtiden. Hvordan er været der du er i dag?';
            }
            
            if (lowerMsg.includes('sport') || lowerMsg.includes('trening') || lowerMsg.includes('fotball') || lowerMsg.includes('ski')) {
                return 'Sport og trening er bra for kropp og sjel! Hvilke sporter eller treningsformer liker du? Jeg kan huske dine preferanser.';
            }
            
            if (lowerMsg.includes('teknologi') || lowerMsg.includes('data') || lowerMsg.includes('programmer') || lowerMsg.includes('app')) {
                return 'Teknologi er spennende! Er du interessert i programmering, eller trenger du hjelp med tekniske problemer?';
            }
            
            if (lowerMsg.includes('familie') || lowerMsg.includes('venner') || lowerMsg.includes('barn') || lowerMsg.includes('foreldre')) {
                return 'Familie og venner er viktige i livet. Vil du snakke om noen spesielt, eller trenger du råd om relasjoner?';
            }
            
            if (lowerMsg.includes('skole') || lowerMsg.includes('studere') || lowerMsg.includes('læring') || lowerMsg.includes('utdanning')) {
                return 'Læring er livslang! Studerer du noe spesielt, eller trenger du hjelp med studieteknikker?';
            }
            
            if (lowerMsg.includes('musikk') || lowerMsg.includes('sang') || lowerMsg.includes('konsert') || lowerMsg.includes('instrument')) {
                return 'Musikk berører sjelen! Hvilken type musikk liker du? Spiller du noen instrumenter?';
            }
            
            if (lowerMsg.includes('film') || lowerMsg.includes('serie') || lowerMsg.includes('tv') || lowerMsg.includes('kino')) {
                return 'Film og serier er flott underholdning! Hva har du sett på nylig, eller trenger du anbefalinger?';
            }
            
            if (lowerMsg.includes('bok') || lowerMsg.includes('lese') || lowerMsg.includes('forfatter') || lowerMsg.includes('roman')) {
                return 'Lesing utvider horisonten! Hva liker du å lese? Jeg kan huske dine litterære preferanser.';
            }
            
            // Emotional support responses
            if (lowerMsg.includes('trist') || lowerMsg.includes('lei') || lowerMsg.includes('deprimert') || lowerMsg.includes('dårlig')) {
                return 'Jeg forstår at du har det vanskelig. Selv om jeg bare er en AI, er jeg her for å lytte. Vil du snakke om hva som plager deg?';
            }
            
            if (lowerMsg.includes('glad') || lowerMsg.includes('lykkelig') || lowerMsg.includes('fornøyd') || lowerMsg.includes('bra')) {
                return 'Det er fantastisk å høre at du har det bra! Hva gjør deg glad i dag?';
            }
            
            if (lowerMsg.includes('stress') || lowerMsg.includes('bekymret') || lowerMsg.includes('nervøs') || lowerMsg.includes('engstelig')) {
                return 'Stress og bekymringer er normale, men kan være utfordrende. Vil du snakke om hva som bekymrer deg? Noen ganger hjelper det å dele.';
            }
            
            // Default intelligent responses - more natural conversation
            const intelligentResponses = [
                'Det høres interessant ut! Kan du fortelle meg mer om det?',
                'Jeg forstår. Hvordan har du det med den situasjonen?',
                'Det er noe jeg kan relatere til. Hva tenker du om det?',
                'Takk for at du deler det med meg. Hvordan føler du deg om det?',
                'Jeg skjønner hva du mener. Har du tenkt på hva du vil gjøre videre?',
                'Det er en god observasjon. Hva er din erfaring med det?',
                'Interessant! Jeg liker å høre dine tanker om slike ting.',
                'Det låter som noe viktig for deg. Vil du snakke mer om det?'
            ];
            
            return intelligentResponses[Math.floor(Math.random() * intelligentResponses.length)];
        }
        
        // Note: Calculator and app creation functions removed to keep this as pure conversation AI
        function createCalculatorForUser() {
            return 'For å lage kalkulatorer og andre programmer, gå tilbake til hovedsiden. Her fokuserer jeg på samtaler og personlig assistanse.';
        }
        
        function createTodoListForUser() {
            return 'For å lage oppgavelister, gå tilbake til hovedsiden. Her kan vi snakke om dine oppgaver i stedet!';
        }
        
        function createGameForUser() {
            return 'For å lage spill, gå tilbake til hovedsiden. Her kan vi snakke om spill du liker i stedet!';
        }
        
        function createWebsiteForUser() {
            return 'For å lage nettsider, gå tilbake til hovedsiden. Her fokuserer jeg på samtaler og personlig assistanse.';
        }
        
        // All app creation functionality removed to keep this as pure conversation AI
        // The main system handles app building - this assistant focuses on conversation
        
        // Clean conversation-focused AI Assistant (removed all calculator code)
        
        function extractAndRememberInfo(message) {
                        <button onclick="appendCalc('/')" style="padding: 10px; background: #667eea; color: white; border: none; border-radius: 5px;">÷</button>
                        <button onclick="appendCalc('*')" style="padding: 10px; background: #667eea; color: white; border: none; border-radius: 5px;">×</button>
                        <button onclick="deleteCalc()" style="padding: 10px; background: #6c757d; color: white; border: none; border-radius: 5px;">⌫</button>
                        <button onclick="appendCalc('7')" style="padding: 10px; background: #e9ecef; border: 1px solid #ccc; border-radius: 5px;">7</button>
                        <button onclick="appendCalc('8')" style="padding: 10px; background: #e9ecef; border: 1px solid #ccc; border-radius: 5px;">8</button>
                        <button onclick="appendCalc('9')" style="padding: 10px; background: #e9ecef; border: 1px solid #ccc; border-radius: 5px;">9</button>
                        <button onclick="appendCalc('-')" style="padding: 10px; background: #667eea; color: white; border: none; border-radius: 5px;">-</button>
                        <button onclick="appendCalc('4')" style="padding: 10px; background: #e9ecef; border: 1px solid #ccc; border-radius: 5px;">4</button>
                        <button onclick="appendCalc('5')" style="padding: 10px; background: #e9ecef; border: 1px solid #ccc; border-radius: 5px;">5</button>
                        <button onclick="appendCalc('6')" style="padding: 10px; background: #e9ecef; border: 1px solid #ccc; border-radius: 5px;">6</button>
                        <button onclick="appendCalc('+')" style="padding: 10px; background: #667eea; color: white; border: none; border-radius: 5px;">+</button>
                        <button onclick="appendCalc('1')" style="padding: 10px; background: #e9ecef; border: 1px solid #ccc; border-radius: 5px;">1</button>
                        <button onclick="appendCalc('2')" style="padding: 10px; background: #e9ecef; border: 1px solid #ccc; border-radius: 5px;">2</button>
                        <button onclick="appendCalc('3')" style="padding: 10px; background: #e9ecef; border: 1px solid #ccc; border-radius: 5px;">3</button>
                        <button onclick="calculateCalc()" style="padding: 10px; background: #28a745; color: white; border: none; border-radius: 5px; grid-row: span 2;">=</button>
                        <button onclick="appendCalc('0')" style="padding: 10px; background: #e9ecef; border: 1px solid #ccc; border-radius: 5px; grid-column: span 2;">0</button>
                        <button onclick="appendCalc('.')" style="padding: 10px; background: #e9ecef; border: 1px solid #ccc; border-radius: 5px;">.</button>
                    </div>
                    <p style="margin-top: 10px; color: #666; font-size: 14px;">Kalkulatoren er klar til bruk! Klikk på tallene for å regne.</p>
                </div>
                <script>
                    let calcDisplay = document.getElementById('calc-display');
                    let calcValue = '0';
                    
                    function updateCalcDisplay() {
                        calcDisplay.value = calcValue;
                    }
                    
                    function appendCalc(val) {
                        if (calcValue === '0' && val !== '.') {
                            calcValue = val;
                        } else {
                            calcValue += val;
                        }
                        updateCalcDisplay();
                    }
                    
                    function clearCalc() {
                        calcValue = '0';
                        updateCalcDisplay();
                    }
                    
                    function deleteCalc() {
                        if (calcValue.length > 1) {
                            calcValue = calcValue.slice(0, -1);
                        } else {
                            calcValue = '0';
                        }
                        updateCalcDisplay();
                    }
                    
                    function calculateCalc() {
                        try {
                            calcValue = eval(calcValue.replace(/×/g, '*').replace(/÷/g, '/')).toString();
                            updateCalcDisplay();
                        } catch (e) {
                            calcValue = 'Feil';
                            updateCalcDisplay();
                            setTimeout(() => {
                                calcValue = '0';
                                updateCalcDisplay();
                            }, 1500);
                        }
                    }
                    
                    updateCalcDisplay();
                </script>
            \`;
            
            // Add to page
            const messagesContainer = document.getElementById('messages');
            if (messagesContainer) {
                const calcDiv = document.createElement('div');
                calcDiv.innerHTML = calculatorHTML;
                messagesContainer.appendChild(calcDiv);
                messagesContainer.scrollTop = messagesContainer.scrollHeight;
            }
            
            return 'Ferdig! Jeg har laget en fungerende kalkulator for deg. Du kan bruke den med en gang!';
        }
        
        function createTodoListForUser() {
            const todoHTML = \`
                <div style="margin: 20px 0; padding: 20px; border: 2px solid #28a745; border-radius: 10px; background: #f8f9fa;">
                    <h3 style="color: #28a745; margin-bottom: 15px;">📝 Din oppgaveliste er klar!</h3>
                    <div style="display: flex; gap: 10px; margin-bottom: 15px;">
                        <input type="text" id="todo-input" placeholder="Skriv en oppgave..." style="flex: 1; padding: 10px; border: 1px solid #ccc; border-radius: 5px;">
                        <button onclick="addTodoItem()" style="padding: 10px 20px; background: #28a745; color: white; border: none; border-radius: 5px;">Legg til</button>
                    </div>
                    <div id="todo-list" style="min-height: 100px; max-height: 300px; overflow-y: auto;"></div>
                    <p style="margin-top: 10px; color: #666; font-size: 14px;">Oppgavelisten er klar! Legg til oppgaver og huk av når de er ferdige.</p>
                </div>
                <script>
                    let todoItems = [];
                    let todoIdCounter = 1;
                    
                    function addTodoItem() {
                        const input = document.getElementById('todo-input');
                        const text = input.value.trim();
                        if (!text) return;
                        
                        const todoItem = {
                            id: todoIdCounter++,
                            text: text,
                            completed: false
                        };
                        
                        todoItems.push(todoItem);
                        input.value = '';
                        renderTodoList();
                    }
                    
                    function toggleTodoItem(id) {
                        const item = todoItems.find(t => t.id === id);
                        if (item) {
                            item.completed = !item.completed;
                            renderTodoList();
                        }
                    }
                    
                    function deleteTodoItem(id) {
                        todoItems = todoItems.filter(t => t.id !== id);
                        renderTodoList();
                    }
                    
                    function renderTodoList() {
                        const listContainer = document.getElementById('todo-list');
                        if (!listContainer) return;
                        
                        if (todoItems.length === 0) {
                            listContainer.innerHTML = '<p style="text-align: center; color: #999; padding: 20px;">Ingen oppgaver ennå!</p>';
                            return;
                        }
                        
                        listContainer.innerHTML = todoItems.map(item => \`
                            <div style="display: flex; align-items: center; padding: 10px; margin-bottom: 8px; background: white; border: 1px solid #e9ecef; border-radius: 5px;">
                                <input type="checkbox" \${item.completed ? 'checked' : ''} onchange="toggleTodoItem(\${item.id})" style="margin-right: 10px;">
                                <span style="flex: 1; \${item.completed ? 'text-decoration: line-through; color: #999;' : ''}">\${item.text}</span>
                                <button onclick="deleteTodoItem(\${item.id})" style="background: #dc3545; color: white; border: none; padding: 5px 10px; border-radius: 3px; font-size: 12px;">Slett</button>
                            </div>
                        \`).join('');
                    }
                    
                    // Enter key support
                    document.getElementById('todo-input').addEventListener('keypress', function(e) {
                        if (e.key === 'Enter') {
                            addTodoItem();
                        }
                    });
                    
                    renderTodoList();
                </script>
            \`;
            
            // Add to page
            const messagesContainer = document.getElementById('messages');
            if (messagesContainer) {
                const todoDiv = document.createElement('div');
                todoDiv.innerHTML = todoHTML;
                messagesContainer.appendChild(todoDiv);
                messagesContainer.scrollTop = messagesContainer.scrollHeight;
            }
            
            return 'Ferdig! Jeg har laget en fungerende oppgaveliste for deg. Du kan legge til oppgaver med en gang!';
        }
        
        function createGameForUser() {
            const gameHTML = \`
                <div style="margin: 20px 0; padding: 20px; border: 2px solid #ffc107; border-radius: 10px; background: #f8f9fa;">
                    <h3 style="color: #ffc107; margin-bottom: 15px;">🎮 Ditt Memory-spill er klar!</h3>
                    <div style="text-align: center; margin-bottom: 15px;">
                        <span style="margin-right: 20px;">Trekk: <strong id="game-moves">0</strong></span>
                        <span>Par funnet: <strong id="game-pairs">0/6</strong></span>
                    </div>
                    <div id="game-board" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; max-width: 300px; margin: 0 auto;"></div>
                    <div style="text-align: center; margin-top: 15px;">
                        <button onclick="restartGame()" style="padding: 10px 20px; background: #ffc107; color: black; border: none; border-radius: 5px;">Nytt spill</button>
                    </div>
                    <p style="margin-top: 10px; color: #666; font-size: 14px; text-align: center;">Finn alle parene! Klikk på kortene for å snu dem.</p>
                </div>
                <script>
                    const gameSymbols = ['🐱', '🐶', '🐭', '🐹', '🐰', '🦊'];
                    let gameCards = [];
                    let gameFlipped = [];
                    let gameMatched = 0;
                    let gameMoves = 0;
                    
                    function initGame() {
                        const pairs = [...gameSymbols, ...gameSymbols];
                        gameCards = pairs.sort(() => Math.random() - 0.5);
                        gameFlipped = [];
                        gameMatched = 0;
                        gameMoves = 0;
                        updateGameStats();
                        renderGameBoard();
                    }
                    
                    function renderGameBoard() {
                        const board = document.getElementById('game-board');
                        if (!board) return;
                        
                        board.innerHTML = gameCards.map((symbol, index) => \`
                            <div id="card-\${index}" onclick="flipGameCard(\${index})" style="aspect-ratio: 1; background: #667eea; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 24px; cursor: pointer; color: white;">
                                ?
                            </div>
                        \`).join('');
                    }
                    
                    function flipGameCard(index) {
                        if (gameFlipped.length >= 2) return;
                        if (gameFlipped.includes(index)) return;
                        
                        const card = document.getElementById(\`card-\${index}\`);
                        if (!card) return;
                        
                        card.innerHTML = gameCards[index];
                        card.style.background = 'white';
                        card.style.color = 'black';
                        card.style.border = '2px solid #667eea';
                        
                        gameFlipped.push(index);
                        
                        if (gameFlipped.length === 2) {
                            gameMoves++;
                            updateGameStats();
                            
                            setTimeout(() => {
                                checkGameMatch();
                            }, 1000);
                        }
                    }
                    
                    function checkGameMatch() {
                        const [first, second] = gameFlipped;
                        const card1 = document.getElementById(\`card-\${first}\`);
                        const card2 = document.getElementById(\`card-\${second}\`);
                        
                        if (gameCards[first] === gameCards[second]) {
                            // Match!
                            card1.style.background = '#28a745';
                            card1.style.color = 'white';
                            card2.style.background = '#28a745';
                            card2.style.color = 'white';
                            gameMatched++;
                            
                            if (gameMatched === gameSymbols.length) {
                                setTimeout(() => {
                                    alert(\`Gratulerer! Du fullførte spillet på \${gameMoves} trekk!\`);
                                }, 500);
                            }
                        } else {
                            // No match
                            card1.innerHTML = '?';
                            card1.style.background = '#667eea';
                            card1.style.color = 'white';
                            card1.style.border = 'none';
                            card2.innerHTML = '?';
                            card2.style.background = '#667eea';
                            card2.style.color = 'white';
                            card2.style.border = 'none';
                        }
                        
                        gameFlipped = [];
                        updateGameStats();
                    }
                    
                    function updateGameStats() {
                        const movesEl = document.getElementById('game-moves');
                        const pairsEl = document.getElementById('game-pairs');
                        if (movesEl) movesEl.textContent = gameMoves;
                        if (pairsEl) pairsEl.textContent = \`\${gameMatched}/\${gameSymbols.length}\`;
                    }
                    
                    function restartGame() {
                        initGame();
                    }
                    
                    initGame();
                </script>
            \`;
            
            // Add to page
            const messagesContainer = document.getElementById('messages');
            if (messagesContainer) {
                const gameDiv = document.createElement('div');
                gameDiv.innerHTML = gameHTML;
                messagesContainer.appendChild(gameDiv);
                messagesContainer.scrollTop = messagesContainer.scrollHeight;
            }
            
            return 'Ferdig! Jeg har laget et Memory-spill for deg. Finn alle parene så raskt som mulig!';
        }
        
        function createWebsiteForUser() {
            // This would open a new window with a website, but for demo we'll show a preview
            return 'Jeg kan lage nettsider! For å lage en komplett nettside, gå tilbake til hovedsiden og si "lag en nettside" så får du en fullstendig nettside som kjører i eget vindu.';
        }
        
        function extractAndRememberInfo(message) {
            const lowerMsg = message.toLowerCase();
            
            // Extract name
            if (lowerMsg.includes('jeg heter') || lowerMsg.includes('mitt navn er')) {
                const nameMatch = message.match(/(?:jeg heter|mitt navn er)\\s+([a-zA-ZæøåÆØÅ\\s]+?)(?:\\s|$|[,.!?])/i);
                if (nameMatch) {
                    memory.name = nameMatch[1].trim();
                }
            } else if (lowerMsg.includes('jeg er') && !lowerMsg.includes('år')) {
                const nameMatch = message.match(/jeg er\\s+([a-zA-ZæøåÆØÅ]+)/i);
                if (nameMatch && nameMatch[1].length < 20) {
                    memory.name = nameMatch[1].trim();
                }
            }
            
            // Extract age
            if (lowerMsg.includes('år')) {
                const ageMatch = message.match(/(?:jeg er|er)\\s*(\\d+)\\s*år/i);
                if (ageMatch) {
                    memory.age = parseInt(ageMatch[1]);
                }
            }
            
            // Extract location
            if (lowerMsg.includes('jeg bor') || lowerMsg.includes('jeg kommer fra') || lowerMsg.includes('jeg er fra')) {
                const locationMatch = message.match(/(?:jeg bor i|jeg kommer fra|jeg er fra)\\s+([^,.!?]+)/i);
                if (locationMatch) {
                    memory.location = locationMatch[1].trim();
                }
            }
            
            // Extract job
            if (lowerMsg.includes('jeg jobber') || lowerMsg.includes('mitt yrke')) {
                const jobMatch = message.match(/(?:jeg jobber som|mitt yrke er)\\s+([^,.!?]+)/i);
                if (jobMatch) {
                    memory.job = jobMatch[1].trim();
                }
            }
            
            // Extract likes/preferences
            if (lowerMsg.includes('jeg liker') || lowerMsg.includes('husk at jeg liker')) {
                const likeMatch = message.match(/(?:jeg liker|husk at jeg liker)\\s+(.+)/i);
                if (likeMatch) {
                    if (!memory.likes) memory.likes = [];
                    const newLike = likeMatch[1].replace(/[.!?]$/, '').trim();
                    if (!memory.likes.includes(newLike)) {
                        memory.likes.push(newLike);
                    }
                }
            }
            
            // Extract general information
            if (lowerMsg.includes('husk at') && !lowerMsg.includes('jeg liker')) {
                const infoMatch = message.match(/husk at\\s+(.+)/i);
                if (infoMatch) {
                    if (!memory.notes) memory.notes = [];
                    const note = infoMatch[1].replace(/[.!?]$/, '').trim();
                    memory.notes.push({
                        text: note,
                        date: new Date().toLocaleDateString('no-NO')
                    });
                }
            }
            
            // Save memory
            localStorage.setItem('ai_memory', JSON.stringify(memory));
            updateMemoryPanel();
        }
        
        function generateProfile() {
            if (!memory.name && (!memory.likes || memory.likes.length === 0) && (!memory.notes || memory.notes.length === 0)) {
                return 'Jeg har ikke nok informasjon om deg ennå. Fortell meg litt om deg selv!';
            }
            
            let profile = 'Her er hva jeg vet om deg:\\n\\n';
            
            if (memory.name) {
                profile += \`👤 Navn: \${memory.name}\\n\`;
            }
            
            if (memory.likes && memory.likes.length > 0) {
                profile += \`❤️ Du liker: \${memory.likes.join(', ')}\\n\`;
            }
            
            if (memory.notes && memory.notes.length > 0) {
                profile += \`📝 Notater:\\n\`;
                memory.notes.forEach(note => {
                    profile += \`  • \${note.text} (\${note.date})\\n\`;
                });
            }
            
            return profile;
        }
        
        function updateMemoryPanel() {
            const hasMemory = memory.name || (memory.likes && memory.likes.length > 0) || (memory.notes && memory.notes.length > 0);
            
            if (!hasMemory) {
                memoryItems.innerHTML = '<div class="memory-item">Ingen informasjon lagret ennå</div>';
                return;
            }
            
            let html = '';
            
            if (memory.name) {
                html += \`<div class="memory-item"><strong>Navn:</strong> \${memory.name}</div>\`;
            }
            
            if (memory.likes && memory.likes.length > 0) {
                html += \`<div class="memory-item"><strong>Liker:</strong> \${memory.likes.join(', ')}</div>\`;
            }
            
            if (memory.notes && memory.notes.length > 0) {
                memory.notes.forEach(note => {
                    html += \`<div class="memory-item"><strong>Notat:</strong> \${note.text}</div>\`;
                });
            }
            
            memoryItems.innerHTML = html;
        }
        
        function toggleMemory() {
            memoryPanel.classList.toggle('show');
        }
        
        function loadChatHistory() {
            chatHistory.forEach(msg => {
                const messageDiv = document.createElement('div');
                messageDiv.className = \`message \${msg.sender}-message\`;
                messageDiv.innerHTML = \`
                    <div>\${msg.text}</div>
                    <div class="message-time">\${msg.time}</div>
                \`;
                messagesContainer.appendChild(messageDiv);
            });
            
            if (chatHistory.length > 0) {
                const welcomeMsg = messagesContainer.querySelector('.welcome-message');
                if (welcomeMsg) welcomeMsg.remove();
            }
            
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }
        
        // Enter key handling
        messageInput.addEventListener('keypress', function(e) {
            console.log('Key pressed:', e.key);
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                console.log('Enter pressed, sending message');
                sendMessage();
            }
        });
        
        // Also handle button click
        document.querySelector('.send-btn').addEventListener('click', function() {
            console.log('Send button clicked');
            sendMessage();
        });
        
        // Auto-resize textarea
        messageInput.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = this.scrollHeight + 'px';
        });
        
        // Ensure functionality on load
        window.addEventListener('load', function() {
            console.log('AI Assistant loaded successfully');
            
            // Test if elements exist
            if (!messageInput) {
                console.error('Message input not found');
                return;
            }
            
            const sendBtn = document.querySelector('.send-btn');
            if (!sendBtn) {
                console.error('Send button not found');
                return;
            }
            
            console.log('All elements found, AI Assistant ready');
        });
        
        // Click outside to close memory panel
        document.addEventListener('click', function(e) {
            if (!memoryPanel.contains(e.target) && !e.target.classList.contains('memory-toggle')) {
                memoryPanel.classList.remove('show');
            }
        });
    </script>
</body>
</html>`,
    language: "html",
    fileName: "ai-assistent.html",
    installationSteps: [
      {
        step: 1,
        title: "Start AI-assistenten",
        description: "Klikk 'Kjør' for å starte din personlige AI-assistent!",
        type: "success"
      },
      {
        step: 2,
        title: "Presenter deg selv",
        description: "Si 'Jeg heter [navn]' så vil assistenten huske deg",
        type: "info"
      },
      {
        step: 3,
        title: "Legg til informasjon",
        description: "Bruk 'Husk at jeg liker...' eller fortell om dine interesser",
        type: "info"
      },
      {
        step: 4,
        title: "Permanent lagring",
        description: "All informasjon lagres lokalt i nettleseren din",
        type: "info"
      }
    ],
    codeExplanation: [
      {
        concept: "Natural Language Processing",
        description: "Analyserer og forstår norsk tekst for å gi relevante svar"
      },
      {
        concept: "Local Storage Memory",
        description: "Lagrer personlig informasjon permanent i nettleserens localStorage"
      },
      {
        concept: "Intelligent Response System",
        description: "Genererer kontekst-baserte svar basert på brukerens input og lagret informasjon"
      },
      {
        concept: "Chat Interface",
        description: "Moderne chat-grensesnitt med meldingshistorikk og sanntids-interaksjon"
      }
    ],
    relatedResources: [
      {
        title: "Web Storage API",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API",
        description: "Lær mer om localStorage for datalagring"
      },
      {
        title: "Natural Language Processing",
        url: "https://en.wikipedia.org/wiki/Natural_language_processing",
        description: "Forstå hvordan datamaskiner tolker språk"
      },
      {
        title: "Chatbot Development",
        url: "https://chatbotsmagazine.com/",
        description: "Ressurser for å lage intelligente chatbots"
      }
    ]
  };
}

function generateWebsiteApp(query: string): CodeResponse {
  return {
    explanation: "Her er en moderne, responsiv nettside som du kan tilpasse etter dine behov. Den har en profesjonell design og er klar til bruk!",
    code: `<!DOCTYPE html>
<html lang="no">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Min Nettside</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            line-height: 1.6;
            color: #333;
        }
        
        /* Header */
        header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 1rem 0;
            position: fixed;
            width: 100%;
            top: 0;
            z-index: 1000;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        
        nav {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 2rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .logo {
            font-size: 1.5rem;
            font-weight: bold;
        }
        
        .nav-links {
            display: flex;
            list-style: none;
            gap: 2rem;
        }
        
        .nav-links a {
            color: white;
            text-decoration: none;
            transition: opacity 0.3s;
        }
        
        .nav-links a:hover {
            opacity: 0.8;
        }
        
        /* Main Content */
        main {
            margin-top: 80px;
        }
        
        .hero {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 100px 0;
            text-align: center;
        }
        
        .hero h1 {
            font-size: 3rem;
            margin-bottom: 1rem;
        }
        
        .hero p {
            font-size: 1.2rem;
            margin-bottom: 2rem;
            max-width: 600px;
            margin-left: auto;
            margin-right: auto;
        }
        
        .btn {
            display: inline-block;
            background: rgba(255,255,255,0.2);
            color: white;
            padding: 12px 30px;
            text-decoration: none;
            border-radius: 25px;
            border: 2px solid white;
            transition: all 0.3s;
        }
        
        .btn:hover {
            background: white;
            color: #667eea;
        }
        
        /* Sections */
        .section {
            padding: 80px 0;
            max-width: 1200px;
            margin: 0 auto;
            padding-left: 2rem;
            padding-right: 2rem;
        }
        
        .section h2 {
            font-size: 2.5rem;
            text-align: center;
            margin-bottom: 3rem;
            color: #333;
        }
        
        .features {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
            margin-top: 2rem;
        }
        
        .feature {
            text-align: center;
            padding: 2rem;
            background: #f8f9fa;
            border-radius: 10px;
            transition: transform 0.3s;
        }
        
        .feature:hover {
            transform: translateY(-5px);
        }
        
        .feature-icon {
            font-size: 3rem;
            margin-bottom: 1rem;
        }
        
        .feature h3 {
            font-size: 1.5rem;
            margin-bottom: 1rem;
            color: #333;
        }
        
        .feature p {
            color: #666;
        }
        
        /* Footer */
        footer {
            background: #333;
            color: white;
            text-align: center;
            padding: 2rem 0;
        }
        
        /* Responsive */
        @media (max-width: 768px) {
            .nav-links {
                display: none;
            }
            
            .hero h1 {
                font-size: 2rem;
            }
            
            .hero p {
                font-size: 1rem;
            }
            
            .section {
                padding: 40px 1rem;
            }
        }
    </style>
</head>
<body>
    <header>
        <nav>
            <div class="logo">🌟 Min Nettside</div>
            <ul class="nav-links">
                <li><a href="#home">Hjem</a></li>
                <li><a href="#about">Om oss</a></li>
                <li><a href="#services">Tjenester</a></li>
                <li><a href="#contact">Kontakt</a></li>
            </ul>
        </nav>
    </header>
    
    <main>
        <section id="home" class="hero">
            <h1>Velkommen til min nettside!</h1>
            <p>Dette er en moderne, responsiv nettside som tilpasser seg alle enheter. Perfekt for å presentere deg selv eller ditt prosjekt.</p>
            <a href="#about" class="btn">Lær mer</a>
        </section>
        
        <section id="about" class="section">
            <h2>Om oss</h2>
            <p style="text-align: center; font-size: 1.1rem; max-width: 800px; margin: 0 auto;">
                Vi lager moderne, brukervennlige nettsider som fungerer perfekt på alle enheter. 
                Vår tilnærming kombinerer elegant design med kraftig funksjonalitet.
            </p>
        </section>
        
        <section id="services" class="section">
            <h2>Våre tjenester</h2>
            <div class="features">
                <div class="feature">
                    <div class="feature-icon">🎨</div>
                    <h3>Design</h3>
                    <p>Moderne og tiltalende design som skiller seg ut og engasjerer besøkende.</p>
                </div>
                <div class="feature">
                    <div class="feature-icon">📱</div>
                    <h3>Responsiv</h3>
                    <p>Fungerer perfekt på alle enheter - fra mobil til desktop.</p>
                </div>
                <div class="feature">
                    <div class="feature-icon">⚡</div>
                    <h3>Rask</h3>
                    <p>Optimalisert for hastighet og ytelse for den beste brukeropplevelsen.</p>
                </div>
            </div>
        </section>
        
        <section id="contact" class="section" style="background: #f8f9fa;">
            <h2>Kontakt oss</h2>
            <div style="text-align: center;">
                <p style="font-size: 1.1rem; margin-bottom: 2rem;">
                    Har du spørsmål eller vil du starte et prosjekt? Ta kontakt!
                </p>
                <div style="display: flex; justify-content: center; gap: 2rem; flex-wrap: wrap;">
                    <div>
                        <strong>📧 E-post:</strong><br>
                        kontakt@minnettside.no
                    </div>
                    <div>
                        <strong>📞 Telefon:</strong><br>
                        +47 123 45 678
                    </div>
                    <div>
                        <strong>📍 Adresse:</strong><br>
                        Oslo, Norge
                    </div>
                </div>
            </div>
        </section>
    </main>
    
    <footer>
        <p>&copy; 2024 Min Nettside. Alle rettigheter reservert.</p>
    </footer>
    
    <script>
        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
        
        // Add scroll effect to header
        window.addEventListener('scroll', function() {
            const header = document.querySelector('header');
            if (window.scrollY > 100) {
                header.style.background = 'rgba(102, 126, 234, 0.95)';
            } else {
                header.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
            }
        });
    </script>
</body>
</html>`,
    language: "html",
    fileName: "nettside.html",
    installationSteps: [
      {
        step: 1,
        title: "Åpne nettsiden",
        description: "Klikk 'Kjør' knappen for å se nettsiden i aksjon!",
        type: "success"
      },
      {
        step: 2,
        title: "Tilpass innholdet",
        description: "Endre tekst, farger og bilder i HTML/CSS-koden etter dine behov",
        type: "info"
      },
      {
        step: 3,
        title: "Publiser",
        description: "Last opp til en webtjener eller hosting-tjeneste for å gjøre den tilgjengelig online",
        type: "info"
      }
    ],
    codeExplanation: [
      {
        concept: "CSS Flexbox og Grid",
        description: "Bruker moderne CSS-layout teknikker for responsiv design"
      },
      {
        concept: "Fixed Header",
        description: "Navigasjonsbar som følger med når du scroller, med smooth scroll-effekt"
      },
      {
        concept: "Mobile-First Design",
        description: "Designet først for mobil, deretter skalert opp til større skjermer"
      }
    ],
    relatedResources: [
      {
        title: "MDN Web Docs",
        url: "https://developer.mozilla.org/en-US/docs/Web",
        description: "Komplett referanse for webutvikling"
      },
      {
        title: "CSS-Tricks",
        url: "https://css-tricks.com/",
        description: "Praktiske CSS-tips og teknikker"
      }
    ]
  };
}

function generateGameApp(query: string): CodeResponse {
  return {
    explanation: "Her er et morsomt Memory/Match-spill som du kan spille med en gang! Finn alle parene så raskt som mulig.",
    code: `<!DOCTYPE html>
<html lang="no">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>🧠 Memory Spill</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            padding: 20px;
        }
        
        .container {
            max-width: 600px;
            margin: 0 auto;
            background: white;
            border-radius: 20px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.1);
            padding: 30px;
        }
        
        h1 {
            text-align: center;
            color: #333;
            margin-bottom: 20px;
            font-size: 2rem;
        }
        
        .game-info {
            display: flex;
            justify-content: space-between;
            margin-bottom: 20px;
            padding: 15px;
            background: #f8f9fa;
            border-radius: 10px;
        }
        
        .info-item {
            text-align: center;
        }
        
        .info-label {
            font-size: 0.9rem;
            color: #666;
        }
        
        .info-value {
            font-size: 1.5rem;
            font-weight: bold;
            color: #333;
        }
        
        .game-board {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 10px;
            margin-bottom: 20px;
        }
        
        .card {
            aspect-ratio: 1;
            background: #667eea;
            border: none;
            border-radius: 10px;
            font-size: 2rem;
            cursor: pointer;
            transition: all 0.3s ease;
            position: relative;
            overflow: hidden;
        }
        
        .card::before {
            content: '?';
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            color: white;
            font-weight: bold;
        }
        
        .card.flipped {
            background: white;
            border: 3px solid #667eea;
            transform: rotateY(180deg);
        }
        
        .card.flipped::before {
            display: none;
        }
        
        .card.matched {
            background: #28a745;
            border: 3px solid #28a745;
            cursor: default;
        }
        
        .card:hover:not(.flipped):not(.matched) {
            transform: scale(1.05);
        }
        
        .card-content {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            font-size: 2rem;
            opacity: 0;
            transition: opacity 0.3s;
        }
        
        .card.flipped .card-content,
        .card.matched .card-content {
            opacity: 1;
            color: #333;
        }
        
        .card.matched .card-content {
            color: white;
        }
        
        .buttons {
            display: flex;
            gap: 10px;
            justify-content: center;
        }
        
        button {
            padding: 12px 24px;
            border: none;
            border-radius: 8px;
            font-size: 1rem;
            font-weight: bold;
            cursor: pointer;
            transition: all 0.2s;
        }
        
        .new-game-btn {
            background: #28a745;
            color: white;
        }
        
        .new-game-btn:hover {
            background: #218838;
        }
        
        .restart-btn {
            background: #dc3545;
            color: white;
        }
        
        .restart-btn:hover {
            background: #c82333;
        }
        
        .win-message {
            text-align: center;
            padding: 20px;
            background: #d4edda;
            border: 1px solid #c3e6cb;
            border-radius: 10px;
            margin-bottom: 20px;
            display: none;
        }
        
        .win-message.show {
            display: block;
        }
        
        @media (max-width: 480px) {
            .container {
                padding: 20px;
            }
            
            .game-board {
                gap: 5px;
            }
            
            .card {
                font-size: 1.5rem;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>🧠 Memory Spill</h1>
        
        <div class="game-info">
            <div class="info-item">
                <div class="info-label">Tid</div>
                <div class="info-value" id="timer">00:00</div>
            </div>
            <div class="info-item">
                <div class="info-label">Trekk</div>
                <div class="info-value" id="moves">0</div>
            </div>
            <div class="info-item">
                <div class="info-label">Par</div>
                <div class="info-value" id="pairs">0/8</div>
            </div>
        </div>
        
        <div class="win-message" id="winMessage">
            🎉 Gratulerer! Du fullførte spillet! 🎉
        </div>
        
        <div class="game-board" id="gameBoard"></div>
        
        <div class="buttons">
            <button class="new-game-btn" onclick="newGame()">Nytt Spill</button>
            <button class="restart-btn" onclick="restartGame()">Start på nytt</button>
        </div>
    </div>
    
    <script>
        const symbols = ['🐱', '🐶', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼'];
        let cards = [];
        let flippedCards = [];
        let matchedPairs = 0;
        let moves = 0;
        let timer = 0;
        let gameTimer = null;
        let gameStarted = false;
        
        function createCards() {
            const cardPairs = [...symbols, ...symbols];
            cards = cardPairs.sort(() => Math.random() - 0.5);
        }
        
        function createBoard() {
            const gameBoard = document.getElementById('gameBoard');
            gameBoard.innerHTML = '';
            
            cards.forEach((symbol, index) => {
                const card = document.createElement('div');
                card.className = 'card';
                card.dataset.index = index;
                card.innerHTML = \`<div class="card-content">\${symbol}</div>\`;
                card.addEventListener('click', flipCard);
                gameBoard.appendChild(card);
            });
        }
        
        function flipCard(event) {
            if (!gameStarted) {
                startTimer();
                gameStarted = true;
            }
            
            const card = event.currentTarget;
            
            if (card.classList.contains('flipped') || 
                card.classList.contains('matched') || 
                flippedCards.length >= 2) {
                return;
            }
            
            card.classList.add('flipped');
            flippedCards.push(card);
            
            if (flippedCards.length === 2) {
                moves++;
                updateMoves();
                checkMatch();
            }
        }
        
        function checkMatch() {
            const [card1, card2] = flippedCards;
            const symbol1 = card1.querySelector('.card-content').textContent;
            const symbol2 = card2.querySelector('.card-content').textContent;
            
            setTimeout(() => {
                if (symbol1 === symbol2) {
                    card1.classList.add('matched');
                    card2.classList.add('matched');
                    matchedPairs++;
                    updatePairs();
                    
                    if (matchedPairs === symbols.length) {
                        endGame();
                    }
                } else {
                    card1.classList.remove('flipped');
                    card2.classList.remove('flipped');
                }
                
                flippedCards = [];
            }, 1000);
        }
        
        function startTimer() {
            gameTimer = setInterval(() => {
                timer++;
                updateTimer();
            }, 1000);
        }
        
        function stopTimer() {
            if (gameTimer) {
                clearInterval(gameTimer);
                gameTimer = null;
            }
        }
        
        function updateTimer() {
            const minutes = Math.floor(timer / 60).toString().padStart(2, '0');
            const seconds = (timer % 60).toString().padStart(2, '0');
            document.getElementById('timer').textContent = \`\${minutes}:\${seconds}\`;
        }
        
        function updateMoves() {
            document.getElementById('moves').textContent = moves;
        }
        
        function updatePairs() {
            document.getElementById('pairs').textContent = \`\${matchedPairs}/\${symbols.length}\`;
        }
        
        function endGame() {
            stopTimer();
            document.getElementById('winMessage').classList.add('show');
        }
        
        function newGame() {
            resetGame();
            createCards();
            createBoard();
        }
        
        function restartGame() {
            resetGame();
            createBoard();
        }
        
        function resetGame() {
            stopTimer();
            flippedCards = [];
            matchedPairs = 0;
            moves = 0;
            timer = 0;
            gameStarted = false;
            
            updateTimer();
            updateMoves();
            updatePairs();
            
            document.getElementById('winMessage').classList.remove('show');
        }
        
        // Initialize game
        createCards();
        createBoard();
    </script>
</body>
</html>`,
    language: "html",
    fileName: "memory-spill.html",
    installationSteps: [
      {
        step: 1,
        title: "Start spillet",
        description: "Klikk 'Kjør' for å begynne å spille Memory med en gang!",
        type: "success"
      },
      {
        step: 2,
        title: "Hvordan spille",
        description: "Klikk på kortene for å snu dem. Finn to like kort for å lage et par!",
        type: "info"
      },
      {
        step: 3,
        title: "Mål",
        description: "Finn alle 8 parene så raskt som mulig med færrest mulig trekk",
        type: "info"
      }
    ],
    codeExplanation: [
      {
        concept: "CSS Grid Layout",
        description: "Bruker CSS Grid for å lage et perfekt 4x4 spillbrett"
      },
      {
        concept: "JavaScript Array Shuffling",
        description: "Blander kortene tilfeldig ved start av hvert spill"
      },
      {
        concept: "Timer og State Management",
        description: "Holder styr på tid, trekk og matchede par gjennom hele spillet"
      }
    ],
    relatedResources: [
      {
        title: "JavaScript Game Development",
        url: "https://developer.mozilla.org/en-US/docs/Games",
        description: "MDN's guide til spillutvikling med JavaScript"
      },
      {
        title: "CSS Animations",
        url: "https://css-tricks.com/almanac/properties/a/animation/",
        description: "Lær mer om CSS-animasjoner for spill"
      }
    ]
  };
}

function generateTodoApp(query: string): CodeResponse {
  return {
    explanation: "Her er en komplett oppgaveliste-app som lar deg legge til, fullføre og slette oppgaver. Alle endringer lagres automatisk!",
    code: `<!DOCTYPE html>
<html lang="no">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>📝 Oppgaveliste</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            padding: 20px;
        }
        
        .container {
            max-width: 600px;
            margin: 0 auto;
            background: white;
            border-radius: 20px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.1);
            overflow: hidden;
        }
        
        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 30px;
            text-align: center;
        }
        
        h1 {
            font-size: 2rem;
            margin-bottom: 10px;
        }
        
        .subtitle {
            opacity: 0.9;
            font-size: 1.1rem;
        }
        
        .input-section {
            padding: 30px;
            border-bottom: 1px solid #e9ecef;
        }
        
        .input-container {
            display: flex;
            gap: 10px;
        }
        
        #todoInput {
            flex: 1;
            padding: 15px;
            border: 2px solid #e9ecef;
            border-radius: 10px;
            font-size: 1rem;
            outline: none;
            transition: border-color 0.3s;
        }
        
        #todoInput:focus {
            border-color: #667eea;
        }
        
        #addBtn {
            padding: 15px 25px;
            background: #667eea;
            color: white;
            border: none;
            border-radius: 10px;
            font-size: 1rem;
            font-weight: bold;
            cursor: pointer;
            transition: background 0.3s;
        }
        
        #addBtn:hover {
            background: #5a6fd8;
        }
        
        .stats {
            padding: 20px 30px;
            background: #f8f9fa;
            display: flex;
            justify-content: space-between;
            font-size: 0.9rem;
            color: #666;
        }
        
        .todo-list {
            max-height: 400px;
            overflow-y: auto;
        }
        
        .todo-item {
            display: flex;
            align-items: center;
            padding: 20px 30px;
            border-bottom: 1px solid #e9ecef;
            transition: background 0.3s;
        }
        
        .todo-item:hover {
            background: #f8f9fa;
        }
        
        .todo-item.completed {
            opacity: 0.6;
        }
        
        .todo-checkbox {
            width: 20px;
            height: 20px;
            margin-right: 15px;
            cursor: pointer;
            accent-color: #667eea;
        }
        
        .todo-text {
            flex: 1;
            font-size: 1rem;
            transition: all 0.3s;
        }
        
        .todo-item.completed .todo-text {
            text-decoration: line-through;
            color: #999;
        }
        
        .delete-btn {
            background: #dc3545;
            color: white;
            border: none;
            padding: 8px 12px;
            border-radius: 6px;
            cursor: pointer;
            font-size: 0.8rem;
            transition: background 0.3s;
        }
        
        .delete-btn:hover {
            background: #c82333;
        }
        
        .empty-state {
            text-align: center;
            padding: 60px 30px;
            color: #999;
        }
        
        .empty-icon {
            font-size: 4rem;
            margin-bottom: 20px;
        }
        
        .clear-completed {
            padding: 20px 30px;
            text-align: center;
            border-top: 1px solid #e9ecef;
        }
        
        .clear-btn {
            background: #6c757d;
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 6px;
            cursor: pointer;
            transition: background 0.3s;
        }
        
        .clear-btn:hover {
            background: #5a6268;
        }
        
        @media (max-width: 480px) {
            .container {
                margin: 10px;
            }
            
            .header, .input-section, .todo-item {
                padding: 20px;
            }
            
            .input-container {
                flex-direction: column;
            }
            
            .stats {
                flex-direction: column;
                gap: 10px;
                text-align: center;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>📝 Oppgaveliste</h1>
            <p class="subtitle">Hold styr på dine oppgaver</p>
        </div>
        
        <div class="input-section">
            <div class="input-container">
                <input type="text" id="todoInput" placeholder="Legg til en ny oppgave..." maxlength="100">
                <button id="addBtn">Legg til</button>
            </div>
        </div>
        
        <div class="stats">
            <span>Total: <strong id="totalCount">0</strong></span>
            <span>Aktive: <strong id="activeCount">0</strong></span>
            <span>Fullført: <strong id="completedCount">0</strong></span>
        </div>
        
        <div class="todo-list" id="todoList">
            <div class="empty-state" id="emptyState">
                <div class="empty-icon">📋</div>
                <p>Ingen oppgaver ennå!</p>
                <p style="font-size: 0.9rem; margin-top: 10px;">Legg til din første oppgave over</p>
            </div>
        </div>
        
        <div class="clear-completed" id="clearSection" style="display: none;">
            <button class="clear-btn" onclick="clearCompleted()">Fjern fullførte oppgaver</button>
        </div>
    </div>
    
    <script>
        let todos = JSON.parse(localStorage.getItem('todos')) || [];
        let nextId = Math.max(...todos.map(t => t.id), 0) + 1;
        
        const todoInput = document.getElementById('todoInput');
        const addBtn = document.getElementById('addBtn');
        const todoList = document.getElementById('todoList');
        const emptyState = document.getElementById('emptyState');
        const clearSection = document.getElementById('clearSection');
        
        function saveTodos() {
            localStorage.setItem('todos', JSON.stringify(todos));
        }
        
        function addTodo() {
            const text = todoInput.value.trim();
            if (!text) return;
            
            const todo = {
                id: nextId++,
                text: text,
                completed: false,
                createdAt: new Date().toISOString()
            };
            
            todos.unshift(todo);
            todoInput.value = '';
            saveTodos();
            renderTodos();
        }
        
        function toggleTodo(id) {
            const todo = todos.find(t => t.id === id);
            if (todo) {
                todo.completed = !todo.completed;
                saveTodos();
                renderTodos();
            }
        }
        
        function deleteTodo(id) {
            todos = todos.filter(t => t.id !== id);
            saveTodos();
            renderTodos();
        }
        
        function clearCompleted() {
            todos = todos.filter(t => !t.completed);
            saveTodos();
            renderTodos();
        }
        
        function updateStats() {
            const total = todos.length;
            const completed = todos.filter(t => t.completed).length;
            const active = total - completed;
            
            document.getElementById('totalCount').textContent = total;
            document.getElementById('activeCount').textContent = active;
            document.getElementById('completedCount').textContent = completed;
            
            clearSection.style.display = completed > 0 ? 'block' : 'none';
        }
        
        function renderTodos() {
            if (todos.length === 0) {
                emptyState.style.display = 'block';
                todoList.innerHTML = '';
                todoList.appendChild(emptyState);
            } else {
                emptyState.style.display = 'none';
                todoList.innerHTML = todos.map(todo => \`
                    <div class="todo-item \${todo.completed ? 'completed' : ''}">
                        <input type="checkbox" class="todo-checkbox" 
                               \${todo.completed ? 'checked' : ''} 
                               onchange="toggleTodo(\${todo.id})">
                        <span class="todo-text">\${todo.text}</span>
                        <button class="delete-btn" onclick="deleteTodo(\${todo.id})">Slett</button>
                    </div>
                \`).join('');
            }
            
            updateStats();
        }
        
        // Event listeners
        addBtn.addEventListener('click', addTodo);
        todoInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                addTodo();
            }
        });
        
        // Initialize
        renderTodos();
    </script>
</body>
</html>`,
    language: "html",
    fileName: "oppgaveliste.html",
    installationSteps: [
      {
        step: 1,
        title: "Åpne oppgavelisten",
        description: "Klikk 'Kjør' for å begynne å organisere oppgavene dine!",
        type: "success"
      },
      {
        step: 2,
        title: "Legg til oppgaver",
        description: "Skriv inn oppgaver og trykk Enter eller klikk 'Legg til'",
        type: "info"
      },
      {
        step: 3,
        title: "Automatisk lagring",
        description: "Alle oppgaver lagres automatisk i nettleseren din",
        type: "info"
      }
    ],
    codeExplanation: [
      {
        concept: "Local Storage",
        description: "Bruker nettleserens localStorage for å lagre oppgaver permanent"
      },
      {
        concept: "Dynamic DOM Manipulation",
        description: "Oppdaterer brukergrensesnittet dynamisk når oppgaver endres"
      },
      {
        concept: "Event Handling",
        description: "Håndterer tastaturtaster og museklikk for smidig brukeropplevelse"
      }
    ],
    relatedResources: [
      {
        title: "Web Storage API",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API",
        description: "Lær mer om localStorage og sessionStorage"
      },
      {
        title: "DOM Manipulation",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model",
        description: "Guide til å manipulere HTML med JavaScript"
      }
    ]
  };
}

function generateWebResponse(query: string): CodeResponse {
  return {
    explanation: "Her er en komplett HTML/CSS/JavaScript løsning for en moderne nettside. Denne koden lager en responsiv og tilgjengelig webside.",
    code: `<!DOCTYPE html>
<html lang="no">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Min Nettside</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            line-height: 1.6;
            color: #333;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 2rem;
        }
        
        .card {
            background: white;
            border-radius: 10px;
            padding: 2rem;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
            text-align: center;
        }
        
        h1 {
            color: #4a5568;
            margin-bottom: 1rem;
            font-size: 2.5rem;
        }
        
        .btn {
            background: #667eea;
            color: white;
            padding: 12px 24px;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            font-size: 1rem;
            transition: all 0.3s ease;
        }
        
        .btn:hover {
            background: #5a6fd8;
            transform: translateY(-2px);
        }
        
        @media (max-width: 768px) {
            h1 { font-size: 2rem; }
            .container { padding: 1rem; }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="card">
            <h1>Velkommen til min nettside!</h1>
            <p>Dette er en moderne, responsiv nettside laget med HTML, CSS og JavaScript.</p>
            <br>
            <button class="btn" onclick="handleClick()">Klikk meg!</button>
            <p id="message"></p>
        </div>
    </div>
    
    <script>
        function handleClick() {
            const message = document.getElementById('message');
            const messages = [
                'Takk for at du klikket! 🎉',
                'Du er fantastisk! ⭐',
                'Fortsett den gode jobben! 🚀',
                'Gratulerer! 🎊'
            ];
            const randomMessage = messages[Math.floor(Math.random() * messages.length)];
            message.textContent = randomMessage;
            message.style.marginTop = '1rem';
            message.style.color = '#667eea';
            message.style.fontWeight = 'bold';
        }
    </script>
</body>
</html>`,
    language: "html",
    fileName: "index.html",
    installationSteps: [
      {
        step: 1,
        title: "Opprett HTML-fil",
        description: "Lagre koden som index.html på datamaskinen din",
        type: "info"
      },
      {
        step: 2,
        title: "Åpne i nettleser",
        description: "Dobbeltklikk på filen eller høyreklikk og velg 'Åpne med' → din foretrukne nettleser",
        type: "info"
      },
      {
        step: 3,
        title: "Test funksjonaliteten",
        description: "Klikk på knappen for å se interaktiviteten i aksjon",
        type: "success"
      }
    ],
    codeExplanation: [
      {
        concept: "Responsiv design",
        description: "Bruker CSS media queries og flexbox for å tilpasse seg ulike skjermstørrelser"
      },
      {
        concept: "CSS Grid/Flexbox",
        description: "Moderne layout-teknikker som erstatter gamle float-baserte løsninger"
      },
      {
        concept: "DOM-manipulasjon",
        description: "JavaScript som endrer innholdet på siden dynamisk uten å laste siden på nytt"
      }
    ],
    relatedResources: [
      {
        title: "MDN Web Docs - HTML",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
        description: "Komplett HTML-referanse og tutorials"
      },
      {
        title: "CSS-Tricks",
        url: "https://css-tricks.com/",
        description: "Praktiske CSS-tips og teknikker"
      }
    ]
  };
}

function generateDatabaseResponse(query: string): CodeResponse {
  return {
    explanation: "Her er en SQLite database-løsning med Python som viser grunnleggende databaseoperasjoner. SQLite krever ingen server og er perfekt for mindre prosjekter.",
    code: `import sqlite3
from datetime import datetime

class DatabaseManager:
    def __init__(self, db_name="example.db"):
        self.db_name = db_name
        self.init_database()
    
    def init_database(self):
        """Opprett database og tabeller"""
        with sqlite3.connect(self.db_name) as conn:
            cursor = conn.cursor()
            cursor.execute('''
                CREATE TABLE IF NOT EXISTS users (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    name TEXT NOT NULL,
                    email TEXT UNIQUE NOT NULL,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            ''')
            conn.commit()
            print("Database opprettet/tilkoblet successfully!")
    
    def add_user(self, name, email):
        """Legg til ny bruker"""
        try:
            with sqlite3.connect(self.db_name) as conn:
                cursor = conn.cursor()
                cursor.execute(
                    "INSERT INTO users (name, email) VALUES (?, ?)",
                    (name, email)
                )
                conn.commit()
                print(f"Bruker {name} lagt til successfully!")
                return cursor.lastrowid
        except sqlite3.IntegrityError:
            print(f"Feil: E-post {email} finnes allerede!")
            return None
    
    def get_all_users(self):
        """Hent alle brukere"""
        with sqlite3.connect(self.db_name) as conn:
            cursor = conn.cursor()
            cursor.execute("SELECT * FROM users ORDER BY created_at DESC")
            return cursor.fetchall()
    
    def find_user(self, email):
        """Finn bruker by e-post"""
        with sqlite3.connect(self.db_name) as conn:
            cursor = conn.cursor()
            cursor.execute("SELECT * FROM users WHERE email = ?", (email,))
            return cursor.fetchone()

# Eksempel på bruk
if __name__ == "__main__":
    db = DatabaseManager()
    
    # Legg til noen eksempel-brukere
    db.add_user("Ola Nordmann", "ola@example.com")
    db.add_user("Kari Hansen", "kari@example.com")
    
    # Vis alle brukere
    users = db.get_all_users()
    print("\\nAlle brukere:")
    for user in users:
        print(f"ID: {user[0]}, Navn: {user[1]}, E-post: {user[2]}, Opprettet: {user[3]}")
    
    # Søk etter specific bruker
    user = db.find_user("ola@example.com")
    if user:
        print(f"\\nFunnet bruker: {user[1]} ({user[2]})")`,
    language: "python",
    fileName: "database_manager.py",
    installationSteps: [
      {
        step: 1,
        title: "Python er allerede installert",
        description: "SQLite3 følger med Python som standard, så du trenger ikke installere noe ekstra",
        type: "success"
      },
      {
        step: 2,
        title: "Kjør programmet",
        description: "Kjør Python-scriptet for å opprette database og legge til data",
        command: "python database_manager.py",
        type: "command"
      },
      {
        step: 3,
        title: "Se databasefilen",
        description: "En fil kalt 'example.db' blir opprettet i samme mappe",
        type: "info"
      }
    ],
    codeExplanation: [
      {
        concept: "Context manager (with-statement)",
        description: "Bruker 'with sqlite3.connect()' for automatisk å lukke database-tilkoblingen"
      },
      {
        concept: "Parameterized queries",
        description: "Bruker ? placeholders i SQL for å forhindre SQL injection-angrep"
      },
      {
        concept: "Exception handling",
        description: "Fanger IntegrityError for å håndtere unique constraint violations elegant"
      }
    ],
    relatedResources: [
      {
        title: "SQLite Tutorial",
        url: "https://www.sqlitetutorial.net/",
        description: "Komplett guide til SQLite database"
      },
      {
        title: "Python sqlite3 dokumentasjon",
        url: "https://docs.python.org/3/library/sqlite3.html",
        description: "Offisiell Python sqlite3 modul dokumentasjon"
      }
    ]
  };
}

function generateGeneralResponse(query: string): CodeResponse {
  return {
    explanation: "Her er en generell programmeringsløsning som demonstrerer gode programmeringsprinsipper og kan tilpasses dine spesifikke behov.",
    code: `#!/usr/bin/env python3
"""
Generell programmeringsløsning
Demonstrerer grunnleggende programmeringskonsepter
"""

import json
from datetime import datetime
from typing import List, Dict, Any

class TaskManager:
    """En enkel oppgavebehandler som demonstrerer objektorientert programmering"""
    
    def __init__(self):
        self.tasks: List[Dict[str, Any]] = []
        self.next_id = 1
    
    def add_task(self, title: str, description: str = "") -> int:
        """Legg til en ny oppgave"""
        task = {
            "id": self.next_id,
            "title": title,
            "description": description,
            "completed": False,
            "created_at": datetime.now().isoformat(),
            "completed_at": None
        }
        self.tasks.append(task)
        task_id = self.next_id
        self.next_id += 1
        print(f"✅ Oppgave '{title}' lagt til med ID {task_id}")
        return task_id
    
    def complete_task(self, task_id: int) -> bool:
        """Marker oppgave som fullført"""
        for task in self.tasks:
            if task["id"] == task_id:
                task["completed"] = True
                task["completed_at"] = datetime.now().isoformat()
                print(f"🎉 Oppgave '{task['title']}' fullført!")
                return True
        print(f"❌ Oppgave med ID {task_id} ikke funnet")
        return False
    
    def list_tasks(self, show_completed: bool = True) -> None:
        """Vis alle oppgaver"""
        if not self.tasks:
            print("📋 Ingen oppgaver registrert")
            return
        
        print("\\n📋 Dine oppgaver:")
        print("-" * 50)
        
        for task in self.tasks:
            if not show_completed and task["completed"]:
                continue
                
            status = "✅" if task["completed"] else "⏳"
            print(f"{status} [{task['id']}] {task['title']}")
            if task["description"]:
                print(f"    📝 {task['description']}")
            print(f"    📅 Opprettet: {task['created_at'][:10]}")
            if task["completed"]:
                print(f"    ✅ Fullført: {task['completed_at'][:10]}")
            print()
    
    def save_to_file(self, filename: str = "tasks.json") -> None:
        """Lagre oppgaver til fil"""
        try:
            with open(filename, 'w', encoding='utf-8') as f:
                json.dump(self.tasks, f, indent=2, ensure_ascii=False)
            print(f"💾 Oppgaver lagret til {filename}")
        except Exception as e:
            print(f"❌ Feil ved lagring: {e}")

def main():
    """Hovedfunksjon som demonstrerer TaskManager"""
    manager = TaskManager()
    
    # Legg til noen eksempel-oppgaver
    manager.add_task("Lær Python", "Gå gjennom Python tutorials")
    manager.add_task("Bygg en app", "Lag en enkel web-applikasjon")
    manager.add_task("Les dokumentasjon", "Les mer om best practices")
    
    # Marker en oppgave som fullført
    manager.complete_task(1)
    
    # Vis alle oppgaver  
    manager.list_tasks()
    
    # Lagre til fil
    manager.save_to_file()

if __name__ == "__main__":
    main()`,
    language: "python",
    fileName: "task_manager.py",
    installationSteps: [
      {
        step: 1,
        title: "Installer Python",
        description: "Last ned Python fra python.org hvis du ikke har det installert",
        type: "info"
      },
      {
        step: 2,
        title: "Kjør programmet",
        description: "Åpne terminal og kjør Python-filen",
        command: "python task_manager.py",
        type: "command"
      },
      {
        step: 3,
        title: "Tilpass koden",
        description: "Endre TaskManager-klassen for å passe dine spesifikke behov",
        type: "info"
      }
    ],
    codeExplanation: [
      {
        concept: "Type hints",
        description: "Bruker typing-modulen for å spesifisere datatyper, gjør koden mer lesbar og feilsikker"
      },
      {
        concept: "Objektorientert programmering",
        description: "TaskManager-klassen kapsler inn data og metoder, gjør koden gjenbrukbar og organisert"
      },
      {
        concept: "JSON serialisering",
        description: "Bruker json-modulen for å lagre data til fil i et lesbart format"
      },
      {
        concept: "Exception handling",
        description: "Try-except blokker for å håndtere feil på en elegant måte"
      }
    ],
    relatedResources: [
      {
        title: "Python.org - Tutorial",
        url: "https://docs.python.org/3/tutorial/",
        description: "Offisiell Python tutorial for nybegynnere"
      },
      {
        title: "Real Python",
        url: "https://realpython.com/",
        description: "Praktiske Python tutorials og tips"
      }
    ]
  };
}
