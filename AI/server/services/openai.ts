import { CodeResponse } from "@shared/schema";
import { generateCleanAIAssistant } from './clean-ai-assistant';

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
    } else if (lowerQuery.includes('klokke') || lowerQuery.includes('klokka') || lowerQuery.includes('tid') || lowerQuery.includes('clock')) {
      response = generateClockApp(query);
    } else {
      // Default to a calculator app for any general request
      response = generateCalculatorApp(query);
    }
    
    return response;
  } catch (error) {
    console.error("Error generating code response:", error);
    return {
      explanation: "Beklager, det oppstod en feil under genereringen av koden. Prøv igjen med en annen forespørsel.",
      code: "<h1>Feil oppstod</h1><p>Prøv igjen senere.</p>",
      language: "html",
      fileName: "feil.html",
      installationSteps: [],
      codeExplanation: [],
      relatedResources: []
    };
  }
}

function generateCalculatorApp(query: string): CodeResponse {
  return {
    explanation: "Her er en fungerende kalkulator med alle grunnleggende funksjoner. Du kan bruke den til å utføre matematiske beregninger direkte i nettleseren.",
    language: "html",
    fileName: "kalkulator.html",
    installationSteps: [],
    codeExplanation: [],
    relatedResources: [],
    code: `<!DOCTYPE html>
<html lang="no">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Kalkulator</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            margin: 0;
            padding: 20px;
        }
        
        .calculator {
            background: white;
            border-radius: 20px;
            padding: 30px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.1);
            max-width: 320px;
            width: 100%;
        }
        
        .display {
            width: 100%;
            height: 80px;
            font-size: 2rem;
            text-align: right;
            border: none;
            background: #f8f9fa;
            border-radius: 10px;
            padding: 0 20px;
            margin-bottom: 20px;
            outline: none;
        }
        
        .buttons {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 15px;
        }
        
        button {
            height: 60px;
            border: none;
            border-radius: 10px;
            font-size: 1.2rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s;
        }
        
        .number, .decimal {
            background: #e9ecef;
            color: #333;
        }
        
        .operator {
            background: #667eea;
            color: white;
        }
        
        .equals {
            background: #28a745;
            color: white;
        }
        
        .clear {
            background: #dc3545;
            color: white;
        }
        
        button:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        }
        
        .zero {
            grid-column: span 2;
        }
    </style>
</head>
<body>
    <div class="calculator">
        <input type="text" class="display" id="display" readonly>
        <div class="buttons">
            <button class="clear" onclick="clearDisplay()">C</button>
            <button class="operator" onclick="appendToDisplay('/')">/</button>
            <button class="operator" onclick="appendToDisplay('*')">×</button>
            <button class="clear" onclick="deleteLast()">⌫</button>
            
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
            <button class="decimal" onclick="appendToDisplay('.')">.</button>
        </div>
    </div>
    
    <script>
        let display = document.getElementById('display');
        let currentInput = '0';
        let shouldResetDisplay = false;
        
        function updateDisplay() {
            display.value = currentInput;
        }
        
        function appendToDisplay(value) {
            if (shouldResetDisplay) {
                currentInput = '0';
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
                let result = eval(currentInput.replace(/×/g, '*').replace(/÷/g, '/'));
                currentInput = result.toString();
                shouldResetDisplay = true;
                updateDisplay();
            } catch (error) {
                currentInput = 'Feil';
                shouldResetDisplay = true;
                updateDisplay();
            }
        }
        
        // Initialize display
        updateDisplay();
        
        // Keyboard support
        document.addEventListener('keydown', function(event) {
            const key = event.key;
            if ('0123456789'.includes(key)) {
                appendToDisplay(key);
            } else if ('+-*/'.includes(key)) {
                appendToDisplay(key === '*' ? '×' : key === '/' ? '÷' : key);
            } else if (key === 'Enter' || key === '=') {
                calculate();
            } else if (key === 'Escape' || key === 'c' || key === 'C') {
                clearDisplay();
            } else if (key === 'Backspace') {
                deleteLast();
            } else if (key === '.') {
                appendToDisplay('.');
            }
        });
    </script>
</body>
</html>`
  };
}

function generateAIAssistantApp(query: string): CodeResponse {
  return {
    explanation: "Her er din personlige AI-assistent som fungerer som en ekte intelligent samtalepartner! Den husker informasjon om deg, svarer på spørsmål, og hjelper med daglige oppgaver. Dette er en ren samtale-assistent - ingen kode eller kalkulatorer, bare intelligent samtale.",
    code: generateCleanAIAssistant(),
    language: "html",
    fileName: "ai-assistent.html",
    installationSteps: [],
    codeExplanation: [],
    relatedResources: []
  };
}

function generateWebsiteApp(query: string): CodeResponse {
  return {
    explanation: "Her er en moderne, responsiv nettside-mal som du kan tilpasse etter dine behov.",
    language: "html",
    fileName: "nettside.html",
    installationSteps: [],
    codeExplanation: [],
    relatedResources: [],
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
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 20px;
        }
        
        header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 2rem 0;
            text-align: center;
        }
        
        nav {
            background: white;
            padding: 1rem 0;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            position: sticky;
            top: 0;
            z-index: 100;
        }
        
        nav ul {
            list-style: none;
            display: flex;
            justify-content: center;
            gap: 2rem;
        }
        
        nav a {
            text-decoration: none;
            color: #333;
            font-weight: 500;
            transition: color 0.3s;
        }
        
        nav a:hover {
            color: #667eea;
        }
        
        main {
            padding: 4rem 0;
        }
        
        .hero {
            text-align: center;
            margin-bottom: 4rem;
        }
        
        .hero h2 {
            font-size: 2.5rem;
            margin-bottom: 1rem;
            color: #333;
        }
        
        .hero p {
            font-size: 1.2rem;
            color: #666;
            max-width: 600px;
            margin: 0 auto;
        }
        
        .grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
            margin-top: 3rem;
        }
        
        .card {
            background: white;
            padding: 2rem;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
            transition: transform 0.3s;
        }
        
        .card:hover {
            transform: translateY(-5px);
        }
        
        .card h3 {
            color: #667eea;
            margin-bottom: 1rem;
        }
        
        footer {
            background: #333;
            color: white;
            text-align: center;
            padding: 2rem 0;
            margin-top: 4rem;
        }
        
        @media (max-width: 768px) {
            .hero h2 {
                font-size: 2rem;
            }
            
            nav ul {
                flex-direction: column;
                gap: 1rem;
            }
        }
    </style>
</head>
<body>
    <header>
        <div class="container">
            <h1>Velkommen til Min Nettside</h1>
            <p>En moderne og responsiv nettside</p>
        </div>
    </header>
    
    <nav>
        <div class="container">
            <ul>
                <li><a href="#hjem">Hjem</a></li>
                <li><a href="#om">Om Oss</a></li>
                <li><a href="#tjenester">Tjenester</a></li>
                <li><a href="#kontakt">Kontakt</a></li>
            </ul>
        </div>
    </nav>
    
    <main>
        <div class="container">
            <section id="hjem" class="hero">
                <h2>Innovativ Webutvikling</h2>
                <p>Vi lager moderne nettsider som imponerer brukerne dine og driver forretningen din fremover.</p>
            </section>
            
            <section id="tjenester" class="grid">
                <div class="card">
                    <h3>🎨 Design</h3>
                    <p>Moderne og brukervennlig design som får merkevaren din til å skille seg ut.</p>
                </div>
                
                <div class="card">
                    <h3>💻 Utvikling</h3>
                    <p>Teknisk ekspertise for å bygge raske og pålitelige nettsider.</p>
                </div>
                
                <div class="card">
                    <h3>📱 Responsiv</h3>
                    <p>Nettsider som fungerer perfekt på alle enheter og skjermstørrelser.</p>
                </div>
            </section>
        </div>
    </main>
    
    <footer>
        <div class="container">
            <p>&copy; 2024 Min Nettside. Alle rettigheter reservert.</p>
        </div>
    </footer>
    
    <script>
        // Smooth scrolling for navigation links
        document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
        
        // Add animation to cards on scroll
        const cards = document.querySelectorAll('.card');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        });
        
        cards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.6s, transform 0.6s';
            observer.observe(card);
        });
    </script>
</body>
</html>`
  };
}

function generateGameApp(query: string): CodeResponse {
  return {
    explanation: "Her er et morsomt Memory-spill hvor du skal finne alle matching par! Spillet teller tiden og antall trekk.",
    language: "html",
    fileName: "memory-spill.html",
    installationSteps: [],
    codeExplanation: [],
    relatedResources: [],
    code: `<!DOCTYPE html>
<html lang="no">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Memory Spill</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            margin: 0;
            padding: 20px;
            display: flex;
            flex-direction: column;
            align-items: center;
        }
        
        .game-container {
            background: white;
            border-radius: 20px;
            padding: 30px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.1);
            max-width: 600px;
            width: 100%;
        }
        
        h1 {
            text-align: center;
            color: #333;
            margin-bottom: 20px;
        }
        
        .stats {
            display: flex;
            justify-content: space-between;
            margin-bottom: 30px;
            padding: 15px;
            background: #f8f9fa;
            border-radius: 10px;
        }
        
        .stat {
            text-align: center;
        }
        
        .stat-value {
            font-size: 1.5rem;
            font-weight: bold;
            color: #667eea;
        }
        
        .game-board {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 15px;
            margin-bottom: 30px;
        }
        
        .card {
            aspect-ratio: 1;
            background: #667eea;
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 2rem;
            cursor: pointer;
            transition: all 0.3s;
            user-select: none;
        }
        
        .card.flipped {
            background: white;
            border: 2px solid #667eea;
        }
        
        .card.matched {
            background: #28a745;
            color: white;
            cursor: default;
        }
        
        .card:hover:not(.flipped):not(.matched) {
            transform: scale(1.05);
        }
        
        .controls {
            text-align: center;
        }
        
        button {
            background: #667eea;
            color: white;
            border: none;
            padding: 12px 24px;
            border-radius: 25px;
            font-size: 1rem;
            cursor: pointer;
            transition: background 0.3s;
        }
        
        button:hover {
            background: #5a6fd8;
        }
        
        .win-message {
            text-align: center;
            padding: 20px;
            background: #d4edda;
            border-radius: 10px;
            margin-top: 20px;
            display: none;
        }
    </style>
</head>
<body>
    <div class="game-container">
        <h1>🧠 Memory Spill</h1>
        
        <div class="stats">
            <div class="stat">
                <div class="stat-value" id="moves">0</div>
                <div>Trekk</div>
            </div>
            <div class="stat">
                <div class="stat-value" id="pairs">0/8</div>
                <div>Par</div>
            </div>
            <div class="stat">
                <div class="stat-value" id="time">00:00</div>
                <div>Tid</div>
            </div>
        </div>
        
        <div class="game-board" id="gameBoard"></div>
        
        <div class="controls">
            <button onclick="newGame()">Nytt Spill</button>
        </div>
        
        <div class="win-message" id="winMessage">
            <h2>🎉 Gratulerer!</h2>
            <p>Du fullførte spillet!</p>
        </div>
    </div>
    
    <script>
        const symbols = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼'];
        let cards = [];
        let flippedCards = [];
        let matchedPairs = 0;
        let moves = 0;
        let gameTime = 0;
        let gameTimer;
        let gameStarted = false;
        
        function initGame() {
            const gameBoard = document.getElementById('gameBoard');
            gameBoard.innerHTML = '';
            
            // Create pairs and shuffle
            cards = [...symbols, ...symbols].sort(() => Math.random() - 0.5);
            flippedCards = [];
            matchedPairs = 0;
            moves = 0;
            gameTime = 0;
            gameStarted = false;
            
            // Create card elements
            cards.forEach((symbol, index) => {
                const card = document.createElement('div');
                card.className = 'card';
                card.dataset.symbol = symbol;
                card.dataset.index = index;
                card.addEventListener('click', flipCard);
                gameBoard.appendChild(card);
            });
            
            updateStats();
            clearInterval(gameTimer);
            document.getElementById('winMessage').style.display = 'none';
        }
        
        function flipCard(event) {
            const card = event.target;
            const index = parseInt(card.dataset.index);
            
            if (card.classList.contains('flipped') || 
                card.classList.contains('matched') || 
                flippedCards.length === 2) {
                return;
            }
            
            if (!gameStarted) {
                startTimer();
                gameStarted = true;
            }
            
            card.classList.add('flipped');
            card.textContent = card.dataset.symbol;
            flippedCards.push({ card, index });
            
            if (flippedCards.length === 2) {
                moves++;
                updateStats();
                checkMatch();
            }
        }
        
        function checkMatch() {
            const [first, second] = flippedCards;
            
            if (first.card.dataset.symbol === second.card.dataset.symbol) {
                // Match found
                setTimeout(() => {
                    first.card.classList.add('matched');
                    second.card.classList.add('matched');
                    first.card.classList.remove('flipped');
                    second.card.classList.remove('flipped');
                    matchedPairs++;
                    flippedCards = [];
                    updateStats();
                    
                    if (matchedPairs === symbols.length) {
                        endGame();
                    }
                }, 500);
            } else {
                // No match
                setTimeout(() => {
                    first.card.classList.remove('flipped');
                    second.card.classList.remove('flipped');
                    first.card.textContent = '';
                    second.card.textContent = '';
                    flippedCards = [];
                }, 1000);
            }
        }
        
        function updateStats() {
            document.getElementById('moves').textContent = moves;
            document.getElementById('pairs').textContent = \`\${matchedPairs}/\${symbols.length}\`;
            
            const minutes = Math.floor(gameTime / 60);
            const seconds = gameTime % 60;
            document.getElementById('time').textContent = 
                \`\${minutes.toString().padStart(2, '0')}:\${seconds.toString().padStart(2, '0')}\`;
        }
        
        function startTimer() {
            gameTimer = setInterval(() => {
                gameTime++;
                updateStats();
            }, 1000);
        }
        
        function endGame() {
            clearInterval(gameTimer);
            document.getElementById('winMessage').style.display = 'block';
        }
        
        function newGame() {
            clearInterval(gameTimer);
            initGame();
        }
        
        // Initialize game on load
        initGame();
    </script>
</body>
</html>`
  };
}

function generateTodoApp(query: string): CodeResponse {
  return {
    explanation: "Her er en komplett oppgaveliste-app hvor du kan legge til, fullføre og slette oppgaver. Den lagrer automatisk i nettleseren.",
    language: "html",
    fileName: "oppgaveliste.html",
    installationSteps: [],
    codeExplanation: [],
    relatedResources: [],
    code: `<!DOCTYPE html>
<html lang="no">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Min Oppgaveliste</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            margin: 0;
            padding: 20px;
            display: flex;
            justify-content: center;
            align-items: center;
        }
        
        .container {
            background: white;
            border-radius: 20px;
            padding: 30px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.1);
            max-width: 500px;
            width: 100%;
        }
        
        h1 {
            text-align: center;
            color: #333;
            margin-bottom: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
        }
        
        .input-section {
            display: flex;
            gap: 10px;
            margin-bottom: 30px;
        }
        
        .task-input {
            flex: 1;
            padding: 15px;
            border: 2px solid #e1e5e9;
            border-radius: 25px;
            font-size: 16px;
            outline: none;
            transition: border-color 0.3s;
        }
        
        .task-input:focus {
            border-color: #667eea;
        }
        
        .add-btn {
            padding: 15px 25px;
            background: #667eea;
            color: white;
            border: none;
            border-radius: 25px;
            cursor: pointer;
            font-weight: 600;
            transition: background 0.3s;
        }
        
        .add-btn:hover {
            background: #5a6fd8;
        }
        
        .task-list {
            max-height: 400px;
            overflow-y: auto;
        }
        
        .task-item {
            display: flex;
            align-items: center;
            gap: 15px;
            padding: 15px;
            border-radius: 10px;
            margin-bottom: 10px;
            background: #f8f9fa;
            transition: all 0.3s;
        }
        
        .task-item:hover {
            background: #e9ecef;
        }
        
        .task-item.completed {
            opacity: 0.6;
            text-decoration: line-through;
        }
        
        .task-checkbox {
            width: 20px;
            height: 20px;
            cursor: pointer;
        }
        
        .task-text {
            flex: 1;
            font-size: 16px;
        }
        
        .delete-btn {
            background: #dc3545;
            color: white;
            border: none;
            padding: 8px 12px;
            border-radius: 5px;
            cursor: pointer;
            font-size: 14px;
            transition: background 0.3s;
        }
        
        .delete-btn:hover {
            background: #c82333;
        }
        
        .stats {
            text-align: center;
            margin-top: 20px;
            padding: 15px;
            background: #e3f2fd;
            border-radius: 10px;
            color: #1976d2;
        }
        
        .empty-state {
            text-align: center;
            padding: 40px;
            color: #666;
        }
        
        .empty-state-icon {
            font-size: 3rem;
            margin-bottom: 15px;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>📝 Min Oppgaveliste</h1>
        
        <div class="input-section">
            <input type="text" class="task-input" id="taskInput" placeholder="Legg til en ny oppgave...">
            <button class="add-btn" onclick="addTask()">Legg til</button>
        </div>
        
        <div class="task-list" id="taskList"></div>
        
        <div class="stats" id="stats"></div>
    </div>
    
    <script>
        let tasks = JSON.parse(localStorage.getItem('todoTasks') || '[]');
        let taskIdCounter = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1;
        
        function saveTasks() {
            localStorage.setItem('todoTasks', JSON.stringify(tasks));
        }
        
        function addTask() {
            const input = document.getElementById('taskInput');
            const text = input.value.trim();
            
            if (!text) return;
            
            const task = {
                id: taskIdCounter++,
                text: text,
                completed: false,
                createdAt: new Date().toISOString()
            };
            
            tasks.unshift(task);
            input.value = '';
            saveTasks();
            renderTasks();
        }
        
        function toggleTask(id) {
            const task = tasks.find(t => t.id === id);
            if (task) {
                task.completed = !task.completed;
                saveTasks();
                renderTasks();
            }
        }
        
        function deleteTask(id) {
            tasks = tasks.filter(t => t.id !== id);
            saveTasks();
            renderTasks();
        }
        
        function renderTasks() {
            const taskList = document.getElementById('taskList');
            const statsDiv = document.getElementById('stats');
            
            if (tasks.length === 0) {
                taskList.innerHTML = \`
                    <div class="empty-state">
                        <div class="empty-state-icon">✨</div>
                        <p>Ingen oppgaver ennå!</p>
                        <p>Legg til din første oppgave ovenfor.</p>
                    </div>
                \`;
                statsDiv.style.display = 'none';
                return;
            }
            
            taskList.innerHTML = tasks.map(task => \`
                <div class="task-item \${task.completed ? 'completed' : ''}">
                    <input 
                        type="checkbox" 
                        class="task-checkbox" 
                        \${task.completed ? 'checked' : ''}
                        onchange="toggleTask(\${task.id})"
                    >
                    <span class="task-text">\${task.text}</span>
                    <button class="delete-btn" onclick="deleteTask(\${task.id})">Slett</button>
                </div>
            \`).join('');
            
            // Update stats
            const completedCount = tasks.filter(t => t.completed).length;
            const totalCount = tasks.length;
            
            statsDiv.innerHTML = \`
                <strong>\${completedCount} av \${totalCount} oppgaver fullført</strong>
                \${completedCount === totalCount && totalCount > 0 ? '<br>🎉 Alle oppgaver er fullført!' : ''}
            \`;
            statsDiv.style.display = 'block';
        }
        
        // Event listeners
        document.getElementById('taskInput').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                addTask();
            }
        });
        
        // Initial render
        renderTasks();
    </script>
</body>
</html>`
  };
}

function generateClockApp(query: string): CodeResponse {
  return {
    explanation: "Her er en digital klokke som viser nøyaktig lokal tid med dato. Klokken oppdateres automatisk hvert sekund og viser tiden på din enhet.",
    language: "html",
    fileName: "digital-klokke.html",
    installationSteps: [],
    codeExplanation: [],
    relatedResources: [],
    code: `<!DOCTYPE html>
<html lang="no">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Digital Klokke</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
            min-height: 100vh;
            margin: 0;
            display: flex;
            justify-content: center;
            align-items: center;
            color: white;
            text-align: center;
        }
        
        .clock-container {
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(10px);
            border-radius: 30px;
            padding: 60px;
            box-shadow: 0 25px 60px rgba(0, 0, 0, 0.3);
            border: 1px solid rgba(255, 255, 255, 0.2);
            max-width: 600px;
        }
        
        .time {
            font-size: 4rem;
            font-weight: 300;
            letter-spacing: 2px;
            margin-bottom: 20px;
            text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
            font-variant-numeric: tabular-nums;
        }
        
        .date {
            font-size: 1.5rem;
            opacity: 0.9;
            margin-bottom: 30px;
            font-weight: 400;
        }
        
        .timezone {
            font-size: 1rem;
            opacity: 0.7;
            margin-bottom: 20px;
        }
        
        .digital-display {
            background: rgba(0, 0, 0, 0.3);
            border-radius: 15px;
            padding: 20px;
            margin: 20px 0;
            border: 2px solid rgba(255, 255, 255, 0.1);
        }
        
        .seconds {
            font-size: 1.2rem;
            opacity: 0.8;
            font-weight: 300;
        }
        
        .format-toggle {
            margin-top: 30px;
        }
        
        .toggle-btn {
            background: rgba(255, 255, 255, 0.2);
            border: none;
            color: white;
            padding: 12px 24px;
            border-radius: 25px;
            cursor: pointer;
            font-size: 16px;
            margin: 0 10px;
            transition: all 0.3s;
            backdrop-filter: blur(5px);
        }
        
        .toggle-btn:hover {
            background: rgba(255, 255, 255, 0.3);
            transform: translateY(-2px);
        }
        
        .toggle-btn.active {
            background: rgba(255, 255, 255, 0.4);
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        }
        
        @media (max-width: 768px) {
            .clock-container {
                padding: 40px 20px;
                margin: 20px;
            }
            
            .time {
                font-size: 2.5rem;
            }
            
            .date {
                font-size: 1.2rem;
            }
        }
        
        .fade-in {
            animation: fadeIn 0.5s ease-in;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; transform: scale(0.9); }
            to { opacity: 1; transform: scale(1); }
        }
    </style>
</head>
<body>
    <div class="clock-container fade-in">
        <div class="digital-display">
            <div class="time" id="time">00:00:00</div>
            <div class="seconds" id="seconds"></div>
        </div>
        
        <div class="date" id="date">Laster...</div>
        <div class="timezone" id="timezone"></div>
        
        <div class="format-toggle">
            <button class="toggle-btn active" id="toggle24" onclick="setTimeFormat(24)">24-timer</button>
            <button class="toggle-btn" id="toggle12" onclick="setTimeFormat(12)">12-timer</button>
        </div>
    </div>
    
    <script>
        let timeFormat = 24;
        
        function updateClock() {
            const now = new Date();
            
            // Time formatting
            let hours = now.getHours();
            let minutes = now.getMinutes();
            let seconds = now.getSeconds();
            let ampm = '';
            
            if (timeFormat === 12) {
                ampm = hours >= 12 ? ' PM' : ' AM';
                hours = hours % 12;
                hours = hours ? hours : 12; // 0 should be 12
            }
            
            const timeString = \`\${hours.toString().padStart(2, '0')}:\${minutes.toString().padStart(2, '0')}:\${seconds.toString().padStart(2, '0')}\${ampm}\`;
            
            document.getElementById('time').textContent = timeString;
            
            // Date formatting
            const options = { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
            };
            const dateString = now.toLocaleDateString('no-NO', options);
            document.getElementById('date').textContent = dateString;
            
            // Timezone
            const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
            document.getElementById('timezone').textContent = \`Tidssone: \${timezone}\`;
            
            // Seconds indicator
            const secondsText = \`\${seconds} sekunder\`;
            document.getElementById('seconds').textContent = secondsText;
        }
        
        function setTimeFormat(format) {
            timeFormat = format;
            
            // Update button states
            document.getElementById('toggle24').classList.toggle('active', format === 24);
            document.getElementById('toggle12').classList.toggle('active', format === 12);
        }
        
        // Initialize clock
        updateClock();
        
        // Update every second
        setInterval(updateClock, 1000);
        
        // Add some interactivity
        document.querySelector('.clock-container').addEventListener('click', function(e) {
            if (e.target.classList.contains('toggle-btn')) return;
            
            // Add a subtle animation on click
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 100);
        });
        
        // Keyboard shortcuts
        document.addEventListener('keydown', function(e) {
            if (e.key === '1') setTimeFormat(12);
            if (e.key === '2') setTimeFormat(24);
        });
    </script>
</body>
</html>`
  };
}