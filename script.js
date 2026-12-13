const challenges = [
    {
        script: "Workspace / Trampa.lua",
        level: "Nivel 1 • Propiedades",
        question: "¿Qué le ocurrirá a esta pieza en cuanto empiece la partida?",
        code: `local part = script.Parent\npart.Anchored = false\npart.CanCollide = false`,
        options: [
            "Flotará en el aire y será sólida",
            "Caerá por gravedad y atravesará el suelo",
            "Cambiará de color a rojo brillante",
            "Se duplicará cada segundo"
        ],
        answer: 1,
        explanation: "Al poner Anchored = false le afecta la gravedad, y con CanCollide = false atraviesa cualquier superficie."
    },
    {
        script: "DetectorDeLenguaje.lua",
        level: "Nivel 2 • Sintaxis Lua",
        question: "¿Cuál de estos bloques está escrito correctamente en Luau (Roblox)?",
        code: `-- Observa cómo se escriben los condicionales:\n-- ¿Cuál pertenece a Lua / Luau?`,
        options: [
            "if puntos >= 10 then print('Ganaste') end",
            "if (puntos >= 10) { console.log('Ganaste'); }",
            "if puntos >= 10: print('Ganaste')",
            "if puntos >= 10 begin print('Ganaste') finish"
        ],
        answer: 0,
        explanation: "En Lua/Luau los bloques 'if' siempre llevan 'then' y se cierran con la palabra 'end', sin llaves ni dos puntos."
    },
    {
        script: "Workspace / Lava.lua",
        level: "Nivel 3 • Eventos",
        question: "¿Qué hace este script cuando un jugador toca la pieza?",
        code: `script.Parent.Touched:Connect(function(hit)\n    local hum = hit.Parent:FindFirstChild("Humanoid")\n    if hum then\n        hum.Health = 0\n    end\nend)`,
        options: [
            "Le da 100 puntos de velocidad al jugador",
            "Elimina al jugador poniendo su vida en 0 (bloque de lava)",
            "Cambia el material de la pieza a madera",
            "Expulsa al jugador del servidor"
        ],
        answer: 1,
        explanation: "Busca el objeto 'Humanoid' del personaje que tocó la pieza y reduce su propiedad Health a 0."
    },
    {
        script: "ServerScriptService / Loop.lua",
        level: "Nivel 4 • Ciclos",
        question: "¿Cuántas veces se imprimirá '¡Hola Roblox!' en la ventana Output?",
        code: `for i = 1, 5 do\n    print("¡Hola Roblox!")\n    task.wait(1)\nend`,
        options: [
            "Infinitas veces",
            "4 veces",
            "5 veces, esperando 1 segundo entre cada una",
            "Ninguna, falta un punto y coma"
        ],
        answer: 2,
        explanation: "El ciclo 'for i = 1, 5 do' se ejecuta exactamente 5 veces y task.wait(1) pausa 1 segundo en cada vuelta."
    },
    {
        script: "Workspace / LuzNeón.lua",
        level: "Nivel 5 • Apariencia",
        question: "¿Cómo se verá la pieza después de ejecutar estas líneas?",
        code: `local bloque = workspace.MiBloque\nbloque.Material = Enum.Material.Neon\nbloque.Transparency = 1`,
        options: [
            "Brillará intensamente como neón",
            "Será completamente invisible",
            "Tendrá textura de ladrillo rojo",
            "Se hará gigante"
        ],
        answer: 1,
        explanation: "Aunque tenga Material Neon, Transparency = 1 significa 100% transparente (totalmente invisible)."
    },
    {
        script: "BugHunter.lua",
        level: "Nivel 6 • Encuentra el Bug",
        question: "Este script da error en Roblox Studio. ¿Por qué falla?",
        code: `local jugador = game.Players.LocalPlayer\nwhile true do\n    jugador.Character.Humanoid.WalkSpeed = 50\nend`,
        options: [
            "WalkSpeed no existe en Humanoid",
            "Falta task.wait() dentro del while true y congela el juego",
            "LocalPlayer se escribe con minúsculas",
            "No se puede cambiar la velocidad a 50"
        ],
        answer: 1,
        explanation: "Un ciclo 'while true do' sin task.wait() se ejecuta millones de veces por segundo y provoca un 'Script Timeout'."
    },
    {
        script: "StarterPlayerScripts / Camara.lua",
        level: "Nivel 7 • Tipos de Script",
        question: "¿Qué tipo de script debes usar si quieres acceder a 'game.Players.LocalPlayer'?",
        code: `local player = game.Players.LocalPlayer\nprint(player.Name .. " se ha unido")`,
        options: [
            "Un Script normal en Workspace",
            "Un LocalScript (del lado del cliente)",
            "Un ModuleScript en Lighting",
            "Cualquier script funciona igual"
        ],
        answer: 1,
        explanation: "LocalPlayer solo existe en la computadora del jugador, por lo que únicamente funciona dentro de un LocalScript."
    },
    {
        script: "Workspace / Teletransporte.lua",
        level: "Nivel 8 • Coordenadas",
        question: "¿Qué cambia exactamente esta línea de código en una pieza?",
        code: `part.Position = Vector3.new(0, 50, 0)`,
        options: [
            "La hace medir 50 studs de ancho",
            "La mueve a 50 studs de altura en el eje Y",
            "La gira 50 grados hacia la derecha",
            "La vuelve 50% transparente"
        ],
        answer: 1,
        explanation: "En Vector3.new(X, Y, Z), el segundo valor (50) corresponde al eje vertical Y (altura)."
    },
    {
        script: "ServerScriptService / Monedas.lua",
        level: "Nivel 9 • Tablas en Lua",
        question: "En Lua, ¿qué valor imprimirá este código con una tabla/lista?",
        code: `local armas = {"Espada", "Arco", "Láser"}\nprint(armas[1])`,
        options: [
            "Arco",
            "Espada",
            "Láser",
            "nil (vacío)"
        ],
        answer: 1,
        explanation: "¡Trampa clásica! A diferencia de Python o JavaScript, en Lua los índices de las tablas empiezan en 1, no en 0."
    },
    {
        script: "Workspace / PuertaSecreta.lua",
        level: "Nivel 10 • Lógica Final",
        question: "¿Qué hace esta función cuando es llamada?",
        code: `local function abrirPuerta(puerta)\n    puerta.Transparency = 0.8\n    puerta.CanCollide = false\nend`,
        options: [
            "Destruye la puerta para siempre",
            "La vuelve casi transparente y permite pasar a través de ella",
            "Bloquea la puerta para que nadie pase",
            "Cambia el nombre de la puerta a 0.8"
        ],
        answer: 1,
        explanation: "Transparency = 0.8 la hace fantasmagórica y CanCollide = false desactiva sus colisiones para que los jugadores pasen."
    }
];
let currentIdx = 0;
let score = 0;
let streak = 0;
let correctCount = 0;

const qNumberEl = document.getElementById("q-number");
const streakEl = document.getElementById("streak");
const scoreEl = document.getElementById("score");
const scriptNameEl = document.getElementById("script-name");
const difficultyBadgeEl = document.getElementById("difficulty-badge");
const questionTitleEl = document.getElementById("question-title");
const codeSnippetEl = document.getElementById("code-snippet");
const optionsGridEl = document.getElementById("options-grid");
const feedbackBoxEl = document.getElementById("feedback-box");
const feedbackTextEl = document.getElementById("feedback-text");
const nextBtn = document.getElementById("next-btn");

const quizCardEl = document.getElementById("quiz-card");
const resultCardEl = document.getElementById("result-card");
const devRankEl = document.getElementById("dev-rank");
const finalScoreEl = document.getElementById("final-score");
const finalCorrectEl = document.getElementById("final-correct");
const restartBtn = document.getElementById("restart-btn");

// Resaltado básico de sintaxis Lua (Corregido)
function highlightLua(code) {
    return code
        .replace(/(".*?"|'.*?')/g, '<span class="str">$1</span>')
        .replace(/\b(local|function|if|then|else|end|for|do|while|true|false)\b/g, '<span class="kw">$1</span>')
        .replace(/\b(print|task\.wait|Vector3\.new|FindFirstChild|Connect)\b/g, '<span class="fn">$1</span>')
        .replace(/\b(\d+(\.\d+)?)\b/g, '<span class="num">$1</span>')
        .replace(/(--.*)/g, '<span class="cm">$1</span>');
}

function loadChallenge() {
    const item = challenges[currentIdx];
    qNumberEl.textContent = currentIdx + 1;
    scriptNameEl.textContent = item.script;
    difficultyBadgeEl.textContent = item.level;
    questionTitleEl.textContent = item.question;
    codeSnippetEl.innerHTML = highlightLua(item.code);

    optionsGridEl.innerHTML = "";
    feedbackBoxEl.classList.add("hidden");

    item.options.forEach((optText, index) => {
        const btn = document.createElement("button");
        btn.className = "option-btn";
        btn.textContent = optText;
        btn.addEventListener("click", () => checkAnswer(index, btn));
        optionsGridEl.appendChild(btn);
    });
}

function checkAnswer(selectedIndex, clickedBtn) {
    const item = challenges[currentIdx];
    const allButtons = optionsGridEl.querySelectorAll(".option-btn");

    allButtons.forEach(btn => btn.disabled = true);

    if (selectedIndex === item.answer) {
        clickedBtn.classList.add("correct");
        streak++;
        correctCount++;
        const bonus = streak >= 3 ? 50 : 0;
        score += 100 + bonus;
        feedbackTextEl.innerHTML = `✅ <strong>¡Correcto!</strong> ${item.explanation}`;
    } else {
        clickedBtn.classList.add("wrong");
        allButtons[item.answer].classList.add("correct");
        streak = 0;
        feedbackTextEl.innerHTML = `❌ <strong>Casi...</strong> ${item.explanation}`;
    }

    streakEl.textContent = streak;
    scoreEl.textContent = score;
    nextBtn.textContent = currentIdx === challenges.length - 1 ? "Ver Resultados 🏆" : "Siguiente Reto ➔";
    feedbackBoxEl.classList.remove("hidden");
}

nextBtn.addEventListener("click", () => {
    currentIdx++;
    if (currentIdx < challenges.length) {
        loadChallenge();
    } else {
        showResults();
    }
});

function showResults() {
    quizCardEl.classList.add("hidden");
    resultCardEl.classList.remove("hidden");
    finalScoreEl.textContent = `${score} XP`;
    finalCorrectEl.textContent = `${correctCount} / ${challenges.length}`;

    if (correctCount >= 9) {
        devRankEl.textContent = "👑 Lead Luau Architect";
    } else if (correctCount >= 7) {
        devRankEl.textContent = "🚀 Roblox Game Developer";
    } else if (correctCount >= 5) {
        devRankEl.textContent = "⚡ Junior Luau Scripter";
    } else {
        devRankEl.textContent = "🧱 Aprendiz de Roblox Studio";
    }
}

restartBtn.addEventListener("click", () => {
    currentIdx = 0;
    score = 0;
    streak = 0;
    correctCount = 0;
    streakEl.textContent = 0;
    scoreEl.textContent = 0;
    resultCardEl.classList.add("hidden");
    quizCardEl.classList.remove("hidden");
    loadChallenge();
});

loadChallenge();
