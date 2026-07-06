import React, { useState, useEffect } from 'react';
import { 
  Database, Code, CheckCircle, XCircle, AlertTriangle, Play, 
  BookOpen, Layers, Award, UserCheck, Activity, Cpu, 
  ChevronRight, RefreshCw, Lock, Unlock, FileText, ArrowRight, Lightbulb
} from 'lucide-react';

// --- COMPONENTES UI REUTILIZABLES ---
const Card = ({ children, className = '' }) => (
  <div className={`bg-white rounded-xl shadow-md border border-slate-100 overflow-hidden ${className}`}>
    {children}
  </div>
);

const Button = ({ children, onClick, variant = 'primary', className = '', disabled = false }) => {
  const baseStyle = "px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed";
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg",
    secondary: "bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200",
    success: "bg-green-500 text-white hover:bg-green-600 shadow-md",
    outline: "border-2 border-slate-600 text-slate-200 hover:bg-slate-700 hover:border-slate-500",
    white: "bg-white text-blue-900 hover:bg-blue-50 shadow-xl border border-blue-100"
  };
  return (
    <button onClick={onClick} className={`${baseStyle} ${variants[variant]} ${className}`} disabled={disabled}>
      {children}
    </button>
  );
};

// --- MÓDULOS INTERACTIVOS (EXCLUSIVO DDL) ---

// 1. Mapas Conceptuales Ciclables
const ConceptCards = () => {
  const [activeCard, setActiveCard] = useState(0);
  const cards = [
    { title: "CREATE", subtitle: "Construcción Estructural", desc: "Instancia un nuevo objeto en la base de datos desde cero. En el modelo relacional, esto incluye bases de datos, tablas, vistas, índices y procedimientos. Define el esquema principal, los nombres de columnas y sus tipos de datos específicos (ej. INT, VARCHAR). Es el punto de partida técnico de cualquier diseño.", keywords: ["CREATE TABLE", "CREATE DATABASE"], color: "bg-blue-500" },
    { title: "ALTER", subtitle: "Modificación Evolutiva", desc: "Cambia la estructura de un objeto que ya existe sin tener que destruirlo. Es una herramienta indispensable en entornos de producción cuando los requerimientos de la empresa cambian. Permite agregar nuevas columnas, eliminar columnas obsoletas o incluso modificar los tipos de datos existentes sin perder los registros históricos.", keywords: ["ALTER TABLE", "ADD COLUMN", "DROP COLUMN"], color: "bg-indigo-500" },
    { title: "DROP", subtitle: "Destrucción Irreversible", desc: "Elimina por completo un objeto y absolutamente todos los datos que contiene. Es una sentencia altamente destructiva. A diferencia de un borrado común, DROP desintegra las columnas y el esquema físico, haciendo que la tabla u objeto deje de existir permanentemente en el motor de bases de datos.", keywords: ["DROP TABLE", "DROP DATABASE"], color: "bg-red-500" },
    { title: "TRUNCATE", subtitle: "Limpieza Rápida", desc: "Vacía todos los registros de una tabla en una sola operación ultrarrápida, pero con una ventaja crucial: mantiene intacta su estructura (columnas, tipos de datos, restricciones). Es perfecto para limpiar entornos de prueba o reiniciar registros cíclicos sin tener que usar un nuevo CREATE TABLE.", keywords: ["TRUNCATE TABLE"], color: "bg-orange-500" }
  ];

  return (
    <div className="p-6">
      <h3 className="text-xl font-bold mb-4 text-slate-800">Familia de Comandos DDL</h3>
      <p className="text-slate-600 mb-6">Haz clic en las tarjetas para explorar los comandos exclusivos del Lenguaje de Definición de Datos.</p>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {cards.map((card, idx) => (
          <div 
            key={idx} 
            onClick={() => setActiveCard(idx)}
            className={`cursor-pointer transition-all duration-300 rounded-xl p-6 border-2 flex flex-col h-full
              ${activeCard === idx ? `border-blue-500 shadow-lg scale-105 ${card.color} text-white` : 'border-slate-200 bg-white text-slate-800 hover:border-blue-300'}`}
          >
            <h4 className="text-2xl font-black">{card.title}</h4>
            <p className={`text-xs font-bold mb-4 ${activeCard === idx ? 'text-white/80' : 'text-slate-500'}`}>{card.subtitle}</p>
            {activeCard === idx && (
              <div className="animate-fade-in mt-auto">
                <p className="text-sm mb-4 leading-relaxed">{card.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {card.keywords.map(kw => (
                    <span key={kw} className="bg-white/20 px-2 py-1 rounded text-xs font-mono">{kw}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// 2. Mini-juego de Memoria (5 Pares DDL)
const MemoryGame = () => {
  const initialCards = [
    { id: 1, type: 'term', text: 'CREATE TABLE', pairId: 1 }, { id: 2, type: 'def', text: 'Crea una estructura de tabla nueva', pairId: 1 },
    { id: 3, type: 'term', text: 'ALTER TABLE', pairId: 2 }, { id: 4, type: 'def', text: 'Modifica una estructura existente', pairId: 2 },
    { id: 5, type: 'term', text: 'DROP TABLE', pairId: 3 }, { id: 6, type: 'def', text: 'Elimina la tabla y sus datos', pairId: 3 },
    { id: 7, type: 'term', text: 'TRUNCATE TABLE', pairId: 4 }, { id: 8, type: 'def', text: 'Vacía registros, conserva estructura', pairId: 4 },
    { id: 9, type: 'term', text: 'ADD COLUMN', pairId: 5 }, { id: 10, type: 'def', text: 'Se usa con ALTER para sumar un campo', pairId: 5 },
  ].sort(() => Math.random() - 0.5);

  const [cards, setCards] = useState(initialCards.map(c => ({ ...c, flipped: false, matched: false })));
  const [flippedIdxs, setFlippedIdxs] = useState([]);
  const [matches, setMatches] = useState(0);

  const handleCardClick = (idx) => {
    if (flippedIdxs.length === 2 || cards[idx].flipped || cards[idx].matched) return;
    
    const newCards = [...cards];
    newCards[idx].flipped = true;
    setCards(newCards);
    
    const newFlipped = [...flippedIdxs, idx];
    setFlippedIdxs(newFlipped);

    if (newFlipped.length === 2) {
      const match = cards[newFlipped[0]].pairId === cards[newFlipped[1]].pairId;
      setTimeout(() => {
        const resetCards = [...cards];
        if (match) {
          resetCards[newFlipped[0]].matched = true;
          resetCards[newFlipped[1]].matched = true;
          setMatches(m => m + 1);
        } else {
          resetCards[newFlipped[0]].flipped = false;
          resetCards[newFlipped[1]].flipped = false;
        }
        setCards(resetCards);
        setFlippedIdxs([]);
      }, 1000);
    }
  };

  return (
    <div className="p-6 bg-slate-50">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h3 className="text-xl font-bold text-slate-800">Memoria DDL (5 pares)</h3>
          <p className="text-slate-600">Encuentra los pares entre el comando DDL y su acción.</p>
        </div>
        <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-bold">
          Pares: {matches} / 5
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {cards.map((card, idx) => (
          <div 
            key={idx}
            onClick={() => handleCardClick(idx)}
            className={`h-28 perspective-1000 cursor-pointer ${card.matched ? 'opacity-30' : ''}`}
          >
            <div className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${card.flipped || card.matched ? 'rotate-y-180' : ''}`}>
              <div className="absolute w-full h-full bg-slate-800 rounded-xl shadow border-2 border-slate-700 flex items-center justify-center backface-hidden">
                <Database className="text-slate-400 w-8 h-8" />
              </div>
              <div className="absolute w-full h-full bg-white rounded-xl shadow border-2 border-blue-500 flex items-center justify-center p-2 text-center backface-hidden rotate-y-180">
                <span className={`font-bold ${card.type === 'term' ? 'text-sm md:text-base text-blue-700 font-mono' : 'text-xs text-slate-700 leading-tight'}`}>
                  {card.text}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
      {matches === 5 && (
        <div className="mt-4 p-4 bg-green-100 text-green-800 rounded-lg flex items-center gap-2 animate-bounce">
          <Award /> ¡Excelente memoria! Conoces perfectamente el vocabulario DDL.
        </div>
      )}
    </div>
  );
};

// 3. Juego de Constructor de Sintaxis
const SyntaxBuilder = () => {
  const exercises = [
    { id: 1, target: ["CREATE", "TABLE", "alumnos", "(", "id INT", ");"], initial: ["id INT", "CREATE", ");", "TABLE", "alumnos", "("], desc: "Crea una tabla básica 'alumnos' con un id entero." },
    { id: 2, target: ["CREATE", "TABLE", "cursos", "(", "id INT PRIMARY KEY", ");"], initial: ["TABLE", ");", "id INT PRIMARY KEY", "CREATE", "(", "cursos"], desc: "Crea la tabla 'cursos' asignando una Llave Primaria al id." },
    { id: 3, target: ["ALTER", "TABLE", "alumnos", "ADD COLUMN", "edad INT", ";"], initial: ["alumnos", "ALTER", "edad INT", "ADD COLUMN", ";", "TABLE"], desc: "Agrega la columna 'edad' (entero) a la tabla 'alumnos'." },
    { id: 4, target: ["ALTER", "TABLE", "alumnos", "DROP COLUMN", "edad", ";"], initial: ["DROP COLUMN", "TABLE", "edad", ";", "alumnos", "ALTER"], desc: "Elimina la columna 'edad' de la tabla 'alumnos'." },
    { id: 5, target: ["DROP", "TABLE", "cursos", ";"], initial: [";", "TABLE", "DROP", "cursos"], desc: "Destruye por completo la tabla 'cursos'." }
  ];

  const [currentEx, setCurrentEx] = useState(0);
  const [availableBlocks, setAvailableBlocks] = useState([]);
  const [builtSyntax, setBuiltSyntax] = useState([]);
  const [isCorrect, setIsCorrect] = useState(null);

  useEffect(() => {
    setAvailableBlocks([...exercises[currentEx].initial].sort(() => Math.random() - 0.5));
    setBuiltSyntax([]);
    setIsCorrect(null);
  }, [currentEx]);

  const addBlock = (block) => {
    setBuiltSyntax([...builtSyntax, block]);
    setAvailableBlocks(availableBlocks.filter(b => b !== block));
  };

  const removeBlock = (block, idx) => {
    const newBuilt = [...builtSyntax];
    newBuilt.splice(idx, 1);
    setBuiltSyntax(newBuilt);
    setAvailableBlocks([...availableBlocks, block]);
  };

  const checkSyntax = () => {
    const target = exercises[currentEx].target.join(" ");
    const built = builtSyntax.join(" ");
    setIsCorrect(built === target);
  };

  const reset = () => {
    setAvailableBlocks([...exercises[currentEx].initial].sort(() => Math.random() - 0.5));
    setBuiltSyntax([]);
    setIsCorrect(null);
  };

  const nextExercise = () => {
    if (currentEx < exercises.length - 1) setCurrentEx(c => c + 1);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-xl font-bold text-slate-800">Constructor de Estructuras</h3>
        <span className="bg-slate-200 text-slate-700 px-3 py-1 rounded-full text-sm font-bold">Nivel {currentEx + 1}/5</span>
      </div>
      <p className="text-slate-600 mb-2">Toca los bloques en el orden correcto para formar la sentencia DDL.</p>
      <div className="mb-6 p-3 bg-blue-50 border-l-4 border-blue-500 text-blue-800 font-medium text-sm rounded-r-lg">
        Misión: {exercises[currentEx].desc}
      </div>
      
      <div className="bg-slate-900 rounded-xl p-4 min-h-[100px] mb-4 flex flex-wrap gap-2 content-start border-2 border-slate-700">
        {builtSyntax.length === 0 && <span className="text-slate-500 font-mono italic">Tu código aparecerá aquí...</span>}
        {builtSyntax.map((block, idx) => (
          <div key={idx} onClick={() => removeBlock(block, idx)} className="bg-blue-600 text-white px-3 py-2 rounded shadow font-mono text-sm cursor-pointer hover:bg-red-500 transition-colors flex items-center gap-1 group">
             {block} <XCircle className="w-4 h-4 opacity-0 group-hover:opacity-100" />
          </div>
        ))}
      </div>

      <div className="bg-slate-100 rounded-xl p-4 flex flex-wrap gap-2 mb-4 min-h-[80px]">
        {availableBlocks.map((block, idx) => (
          <div key={idx} onClick={() => addBlock(block)} className="bg-white border-2 border-slate-300 text-slate-700 px-3 py-2 rounded shadow-sm font-mono text-sm cursor-pointer hover:border-blue-500 hover:text-blue-600 transition-colors">
            {block}
          </div>
        ))}
        {availableBlocks.length === 0 && <span className="text-slate-400 italic">No hay más bloques.</span>}
      </div>

      <div className="flex gap-4 items-center flex-wrap">
        <Button onClick={checkSyntax} disabled={builtSyntax.length < exercises[currentEx].target.length || isCorrect}>Verificar Código</Button>
        <Button onClick={reset} variant="secondary"><RefreshCw className="w-4 h-4" /> Reiniciar</Button>
        {isCorrect && currentEx < exercises.length - 1 && (
          <Button onClick={nextExercise} variant="success">Siguiente Nivel <ArrowRight className="w-4 h-4"/></Button>
        )}
      </div>

      {isCorrect === true && <div className="mt-4 p-3 bg-green-100 text-green-800 rounded flex gap-2 font-bold"><CheckCircle /> ¡Sintaxis Perfecta!</div>}
      {isCorrect === false && <div className="mt-4 p-3 bg-red-100 text-red-800 rounded flex gap-2 font-bold"><AlertTriangle /> Hay un error en el orden lógico. Revisa la estructura DDL.</div>}
    </div>
  );
};

// 4. Juego Clasificador: DDL vs Otros
const SorterGame = () => {
  const initialItems = [
    { id: 1, term: "CREATE TABLE", isDDL: true },
    { id: 2, term: "SELECT * FROM", isDDL: false },
    { id: 3, term: "ALTER TABLE", isDDL: true },
    { id: 4, term: "INSERT INTO", isDDL: false },
    { id: 5, term: "DROP DATABASE", isDDL: true },
    { id: 6, term: "UPDATE usuarios", isDDL: false },
    { id: 7, term: "TRUNCATE TABLE", isDDL: true },
    { id: 8, term: "DELETE FROM", isDDL: false }
  ].sort(() => Math.random() - 0.5);

  const [items] = useState(initialItems);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleGuess = (guessDDL) => {
    const correct = items[currentIndex].isDDL === guessDDL;
    if (correct) setScore(s => s + 1);

    setFeedback({ correct, text: correct ? "¡Correcto!" : "Incorrecto." });

    setTimeout(() => {
      setFeedback(null);
      if (currentIndex < items.length - 1) {
        setCurrentIndex(c => c + 1);
      } else {
        setShowResult(true);
      }
    }, 1200);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold text-slate-800">Clasificador: ¿Es DDL?</h3>
        <span className="bg-slate-200 text-slate-700 px-3 py-1 rounded-full text-sm font-bold">Puntos: {score}</span>
      </div>
      <p className="text-slate-600 mb-6">Determina rápidamente si el siguiente comando pertenece al Lenguaje de Definición de Datos (DDL) o es de otro tipo (DML).</p>

      {!showResult ? (
        <div className="flex flex-col items-center">
          <div className="bg-slate-800 text-white p-8 rounded-xl w-full md:w-2/3 text-center shadow-lg relative h-48 flex flex-col justify-center">
            <span className="text-sm text-blue-300 font-bold mb-2 uppercase tracking-wider">Comando:</span>
            <span className="text-3xl font-mono font-bold text-green-400">{items[currentIndex].term}</span>

            {feedback && (
              <div className={`absolute inset-0 flex items-center justify-center rounded-xl bg-opacity-90 transition-all ${feedback.correct ? 'bg-green-600' : 'bg-red-600'}`}>
                 <span className="text-white text-2xl font-bold flex items-center gap-2">
                    {feedback.correct ? <CheckCircle className="w-8 h-8"/> : <XCircle className="w-8 h-8"/>}
                    {feedback.text}
                 </span>
              </div>
            )}
          </div>

          <div className="flex gap-4 mt-8 w-full md:w-2/3">
            <button
              onClick={() => handleGuess(true)}
              disabled={feedback !== null}
              className="flex-1 bg-blue-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-blue-700 shadow flex flex-col items-center transition-all disabled:opacity-50"
            >
              <Database className="mb-1" />
              SÍ ES DDL
            </button>
            <button
              onClick={() => handleGuess(false)}
              disabled={feedback !== null}
              className="flex-1 bg-slate-200 text-slate-800 py-4 rounded-lg font-bold text-lg hover:bg-slate-300 shadow flex flex-col items-center transition-all disabled:opacity-50"
            >
              <Layers className="mb-1" />
              NO ES DDL
            </button>
          </div>
          <p className="mt-4 text-sm text-slate-500">Progreso: {currentIndex + 1} de {items.length}</p>
        </div>
      ) : (
        <div className="text-center p-8 bg-blue-50 rounded-xl border border-blue-100">
          <Award className="w-16 h-16 text-blue-600 mx-auto mb-4" />
          <h4 className="text-2xl font-bold text-slate-800 mb-2">¡Clasificación Terminada!</h4>
          <p className="text-lg text-slate-600 mb-6">Puntuación: {score} de {items.length}</p>
          <Button onClick={() => {setCurrentIndex(0); setScore(0); setShowResult(false); setFeedback(null);}}>Reintentar</Button>
        </div>
      )}
    </div>
  );
};

// 5. Cuestionario (5 preguntas DDL)
const Quiz = () => {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const questions = [
    { q: "¿Qué tipo de dato usarías para guardar un número de teléfono celular (ej. 55-1234-5678)?", options: ["INT", "VARCHAR", "DECIMAL"], answer: 1, explanation: "Aunque parezcan números, los teléfonos contienen guiones y no se usan para matemáticas. VARCHAR es el adecuado en el diseño físico." },
    { q: "¿Qué restricción (constraint) asegura que una columna sirva como identificador único en una tabla?", options: ["NOT NULL", "FOREIGN KEY", "PRIMARY KEY"], answer: 2, explanation: "PRIMARY KEY garantiza unicidad e indexa la tabla automáticamente. Es vital en el DDL." },
    { q: "Si deseas eliminar TODOS los datos de una tabla de golpe, pero sin destruir las columnas (estructura), ¿qué usas?", options: ["DROP TABLE", "DELETE FROM", "TRUNCATE TABLE"], answer: 2, explanation: "TRUNCATE vacía la tabla rápidamente conservando el esquema DDL. DROP la destruiría por completo." },
    { q: "¿Qué comando DDL se utiliza para agregar una nueva columna a una tabla que ya fue creada?", options: ["CREATE COLUMN", "ALTER TABLE", "UPDATE TABLE"], answer: 1, explanation: "ALTER TABLE permite modificar la estructura (como ADD COLUMN). UPDATE es DML y modifica datos, no columnas." },
    { q: "¿Cuál de los siguientes comandos NO pertenece al lenguaje DDL?", options: ["CREATE", "ALTER", "SELECT"], answer: 2, explanation: "SELECT pertenece al DML (Data Manipulation Language) y se usa para consultar datos, no para definir estructuras." }
  ];

  const handleAnswer = (idx) => {
    if (feedback !== null) return;
    const isCorrect = idx === questions[currentQ].answer;
    if (isCorrect) setScore(s => s + 1);
    
    setFeedback({
      correct: isCorrect,
      text: isCorrect ? "¡Correcto!" : "Incorrecto.",
      explanation: questions[currentQ].explanation,
      selected: idx
    });
  };

  const nextQuestion = () => {
    setFeedback(null);
    if (currentQ + 1 < questions.length) {
      setCurrentQ(c => c + 1);
    } else {
      setShowResult(true);
    }
  };

  return (
    <div className="p-6">
      <h3 className="text-xl font-bold text-slate-800 mb-4">Cuestionario: Diseño y DDL</h3>
      
      {!showResult ? (
        <div className="bg-white rounded-lg border border-slate-200 p-5 shadow-sm">
          <div className="flex justify-between text-sm text-slate-500 mb-4">
            <span>Pregunta {currentQ + 1} de {questions.length}</span>
            <span>Puntos: {score}</span>
          </div>
          <h4 className="font-bold text-lg text-slate-800 mb-6">{questions[currentQ].q}</h4>
          
          <div className="space-y-3">
            {questions[currentQ].options.map((opt, idx) => (
              <button 
                key={idx}
                onClick={() => handleAnswer(idx)}
                disabled={feedback !== null}
                className={`w-full text-left p-3 rounded-lg border-2 transition-all duration-200
                  ${feedback === null ? 'hover:bg-blue-50 border-slate-200' : 
                    idx === questions[currentQ].answer ? 'bg-green-100 border-green-500 text-green-800 font-bold' : 
                    feedback.correct === false && feedback.selected === idx ? 'bg-red-100 border-red-500 text-red-800' : 'border-slate-200 opacity-50'}`}
              >
                {opt}
              </button>
            ))}
          </div>

          {feedback && (
            <div className={`mt-6 p-4 rounded-lg ${feedback.correct ? 'bg-green-50 text-green-900 border border-green-200' : 'bg-orange-50 text-orange-900 border border-orange-200'}`}>
              <p className="font-bold mb-1 flex items-center gap-2">
                {feedback.correct ? <CheckCircle className="w-5 h-5 text-green-600"/> : <XCircle className="w-5 h-5 text-orange-600"/>}
                {feedback.text}
              </p>
              <p className="text-sm">{feedback.explanation}</p>
              <Button onClick={nextQuestion} className="mt-4 w-full">Siguiente</Button>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center p-8 bg-blue-50 rounded-xl border border-blue-100">
          <Award className="w-16 h-16 text-blue-600 mx-auto mb-4" />
          <h4 className="text-2xl font-bold text-slate-800 mb-2">¡Cuestionario Completado!</h4>
          <p className="text-lg text-slate-600 mb-6">Tu puntuación: {score} de {questions.length}</p>
          <Button onClick={() => {setShowResult(false); setCurrentQ(0); setScore(0); setFeedback(null);}}>Reintentar</Button>
        </div>
      )}
    </div>
  );
};


// --- ACTIVIDAD INTEGRADORA (SANDBOX CON 10 NIVELES Y RESCATE) ---
const Sandbox = () => {
  const [currentLevel, setCurrentLevel] = useState(0);
  const [code, setCode] = useState(`-- Escribe tu código DDL aquí\n\n`);
  const [consoleMsg, setConsoleMsg] = useState({ type: 'info', title: 'Sistema Listo', msg: 'Esperando ejecución del script.' });
  const [successStatus, setSuccessStatus] = useState(false);
  const [attempts, setAttempts] = useState(0);
  
  // NUEVOS ESTADOS PARA EL REPORTE DE CLASSROOM
  const [totalErrors, setTotalErrors] = useState(0); 
  const [studentName, setStudentName] = useState("");
  const [copied, setCopied] = useState(false);

  const levels = [
    {
      title: "Nivel 1: Tabla Básica",
      reqs: ["Crea una tabla llamada 'videojuegos'.", "Debe tener una columna 'id' de tipo INT."],
      solution: "CREATE TABLE videojuegos (\n  id INT\n);",
      validate: (str) => {
        if (!str.includes("createtable")) return {type: 'error', msg: 'Falta CREATE TABLE.'};
        if (!str.includes("videojuegos")) return {type: 'error', msg: 'La tabla debe llamarse videojuegos.'};
        if (!str.includes("id")) return {type: 'error', msg: 'Falta la columna id.'};
        if (!str.includes("int") && !str.includes("integer")) return {type: 'error', msg: 'El tipo de id debe ser INT.'};
        if (!str.includes("(") || !str.includes(")")) return {type: 'error', msg: 'Faltan paréntesis para encapsular.'};
        return {type: 'success', msg: 'Tabla creada.'};
      }
    },
    {
      title: "Nivel 2: Restricciones (Primary Key)",
      reqs: ["Crea la tabla 'videojuegos'.", "La columna 'id' (INT) debe ser PRIMARY KEY."],
      solution: "CREATE TABLE videojuegos (\n  id INT PRIMARY KEY\n);",
      validate: (str) => {
        if (!str.includes("createtablevideojuegos")) return {type: 'error', msg: 'Recrea la tabla videojuegos.'};
        if (!str.includes("id")) return {type: 'error', msg: 'Falta la columna id.'};
        if (!str.includes("primarykey")) return {type: 'error', msg: 'Falta establecer id como PRIMARY KEY.'};
        return {type: 'success', msg: 'Restricción aplicada.'};
      }
    },
    {
      title: "Nivel 3: Múltiples Columnas",
      reqs: ["Crea la tabla 'videojuegos' con 'id' INT PRIMARY KEY.", "Agrega la columna 'titulo' de tipo VARCHAR(100)."],
      solution: "CREATE TABLE videojuegos (\n  id INT PRIMARY KEY,\n  titulo VARCHAR(100)\n);",
      validate: (str) => {
        if (!str.includes("primarykey")) return {type: 'error', msg: 'No olvides el PRIMARY KEY para id.'};
        if (!str.includes("titulo")) return {type: 'error', msg: 'Falta la columna titulo.'};
        if (!str.includes("varchar")) return {type: 'error', msg: 'El título debe ser VARCHAR.'};
        if (!str.includes("100")) return {type: 'warning', msg: 'Se te olvidó definir la longitud (100) para el VARCHAR.'};
        return {type: 'success', msg: 'Tabla multiclomuna creada.'};
      }
    },
    {
      title: "Nivel 4: Modificando Estructuras (ALTER ADD)",
      reqs: ["El cliente olvidó el precio.", "Usa ALTER TABLE para añadir a 'videojuegos' una columna 'precio' de tipo DECIMAL."],
      solution: "ALTER TABLE videojuegos ADD precio DECIMAL;",
      validate: (str) => {
        if (!str.includes("altertablevideojuegos")) return {type: 'error', msg: 'Debes usar ALTER TABLE videojuegos.'};
        if (!str.includes("add")) return {type: 'error', msg: 'Usa la palabra reservada ADD.'};
        if (!str.includes("precio")) return {type: 'error', msg: 'Falta el nombre de la nueva columna (precio).'};
        if (!str.includes("decimal")) return {type: 'error', msg: 'El tipo debe ser DECIMAL.'};
        return {type: 'success', msg: 'Columna agregada exitosamente.'};
      }
    },
    {
      title: "Nivel 5: Más Alteraciones",
      reqs: ["Añade una columna 'fecha_lanzamiento' de tipo DATE a 'videojuegos' mediante ALTER TABLE."],
      solution: "ALTER TABLE videojuegos ADD fecha_lanzamiento DATE;",
      validate: (str) => {
        if (!str.includes("altertablevideojuegos") || !str.includes("add")) return {type: 'error', msg: 'Sintaxis básica de ALTER ADD incorrecta.'};
        if (!str.includes("fecha_lanzamiento")) return {type: 'error', msg: 'Nombre de columna incorrecto.'};
        if (!str.includes("date")) return {type: 'error', msg: 'El tipo debe ser DATE.'};
        return {type: 'success', msg: 'Segunda columna agregada.'};
      }
    },
    {
      title: "Nivel 6: Eliminando Columnas (ALTER DROP)",
      reqs: ["El campo 'precio' ya no se usará.", "Usa ALTER TABLE para eliminar (DROP COLUMN) la columna 'precio' de 'videojuegos'."],
      solution: "ALTER TABLE videojuegos DROP COLUMN precio;",
      validate: (str) => {
        if (!str.includes("altertablevideojuegos")) return {type: 'error', msg: 'Debes usar ALTER TABLE.'};
        if (!str.includes("drop")) return {type: 'error', msg: 'Usa DROP o DROP COLUMN dentro del ALTER.'};
        if (!str.includes("precio")) return {type: 'error', msg: 'Debes indicar la columna precio a eliminar.'};
        return {type: 'success', msg: 'Columna eliminada del esquema.'};
      }
    },
    {
      title: "Nivel 7: Limpieza de Datos (TRUNCATE)",
      reqs: ["Necesitamos vaciar los registros de prueba de 'videojuegos', pero mantener su estructura.", "Usa el comando DDL de limpieza rápida."],
      solution: "TRUNCATE TABLE videojuegos;",
      validate: (str) => {
        if (str.includes("delete")) return {type: 'error', msg: 'DELETE es DML. Usa el comando DDL para limpiezas masivas.'};
        if (str.includes("droptable")) return {type: 'error', msg: 'DROP destruiría la estructura entera. Usa TRUNCATE.'};
        if (!str.includes("truncatetablevideojuegos")) return {type: 'error', msg: 'Falta TRUNCATE TABLE apuntando a la tabla correcta.'};
        return {type: 'success', msg: 'Tabla truncada (vacía). Estructura intacta.'};
      }
    },
    {
      title: "Nivel 8: Destrucción Total (DROP)",
      reqs: ["El proyecto se canceló.", "Elimina completamente la tabla 'videojuegos' y todo lo que contiene usando DROP."],
      solution: "DROP TABLE videojuegos;",
      validate: (str) => {
        if (!str.includes("droptablevideojuegos")) return {type: 'error', msg: 'Falta DROP TABLE apuntando a la tabla correcta.'};
        return {type: 'success', msg: 'Tabla destruida. El objeto ya no existe.'};
      }
    },
    {
      title: "Nivel 9: Nueva Tabla, Nuevos Tipos",
      reqs: ["Crea una nueva tabla 'jugadores'.", "Columnas: 'id' INT PRIMARY KEY y 'es_pro' de tipo BOOLEAN."],
      solution: "CREATE TABLE jugadores (\n  id INT PRIMARY KEY,\n  es_pro BOOLEAN\n);",
      validate: (str) => {
        if (!str.includes("createtablejugadores")) return {type: 'error', msg: 'Inicia el CREATE TABLE jugadores.'};
        if (!str.includes("primarykey")) return {type: 'error', msg: 'Falta la llave primaria.'};
        if (!str.includes("boolean") && !str.includes("bool")) return {type: 'error', msg: 'Te falta el tipo BOOLEAN.'};
        return {type: 'success', msg: 'Tabla con booleano creada.'};
      }
    },
    {
      title: "Nivel 10: Maestro DDL",
      reqs: ["Reto final.", "1. Crea 'jugadores' (id INT).", "2. Modifícala (ALTER) para añadir 'nickname' VARCHAR(50)."],
      solution: "CREATE TABLE jugadores (id INT);\nALTER TABLE jugadores ADD nickname VARCHAR(50);",
      validate: (str) => {
        if (!str.includes("createtablejugadores") || !str.includes("id")) return {type: 'error', msg: 'Paso 1 fallido: Crea la tabla jugadores con id INT.'};
        if (!str.includes("altertablejugadores") || !str.includes("add") || !str.includes("nicknamevarchar")) return {type: 'error', msg: 'Paso 2 fallido: Alterar para agregar nickname VARCHAR.'};
        if (!str.includes(";")) return {type: 'warning', msg: 'Para múltiples instrucciones, usa punto y coma (;).'};
        return {type: 'success', msg: '¡Script DDL Complejo ejecutado!'};
      }
    }
  ];

  const analyzeCode = () => {
    // Para validación lógica más precisa e infalible a espacios extraños de los alumnos:
    const str = code.toLowerCase().replace(/\s/g, ''); 
    
    // Validar escritura común incorrecta
    if (str.includes("tabel") || str.includes("tabla")) {
      setAttempts(a => a + 1);
      setTotalErrors(e => e + 1);
      return setConsoleMsg({ type: 'error', title: 'Error de Sintaxis', msg: 'Cuidado con "TABLE", parece haber un error tipográfico.' });
    }

    const result = levels[currentLevel].validate(str);
    setConsoleMsg({ type: result.type, title: result.type === 'success' ? '¡Éxito!' : 'Revisión Necesaria', msg: result.msg });
    
    if (result.type === 'success') {
       setSuccessStatus(true);
    } else {
       setAttempts(a => a + 1);
       setTotalErrors(e => e + 1);
    }
  };

  const loadSolution = () => {
    setCode(levels[currentLevel].solution);
    setConsoleMsg({ type: 'info', title: 'Pista Cargada', msg: 'Lee el código para entenderlo y presiona Ejecutar para avanzar.' });
    setAttempts(0); // Reiniciar para que no se quede atascado
  };

  const nextLevel = () => {
    setCode(`-- Escribe tu código DDL aquí\n\n`);
    setConsoleMsg({ type: 'info', title: 'Sistema Listo', msg: 'Esperando ejecución del script.' });
    setSuccessStatus(false);
    setAttempts(0);
    setCurrentLevel(c => c + 1);
  };

  // Efecto que limpia la consola si el alumno empieza a corregir su error
  const handleEditorChange = (e) => {
    setCode(e.target.value);
    if(successStatus) setSuccessStatus(false);
    if(consoleMsg.type === 'error' || consoleMsg.type === 'warning') {
       setConsoleMsg({ type: 'info', title: 'Editando...', msg: 'Haz clic en "Ejecutar DDL" para validar tus cambios.' });
    }
  };

  return (
    <div className="grid md:grid-cols-2 gap-6 p-6 bg-slate-900 rounded-xl shadow-2xl text-slate-300 border border-slate-700">
      
      {/* Panel Izquierdo: Requerimientos */}
      <div className="flex flex-col h-full">
        <div className="flex items-center gap-2 text-blue-400 font-bold mb-4 justify-between">
          <div className="flex items-center gap-2"><Code className="w-6 h-6" /> Consola de Requerimientos</div>
          <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full text-xs font-mono">NIVEL {currentLevel + 1}</span>
        </div>
        <div className="bg-slate-800 p-5 rounded-lg border border-slate-600 flex-grow flex flex-col">
          <h4 className="text-white font-bold text-lg mb-2">{levels[currentLevel].title}</h4>
          
          <ul className="space-y-3 text-sm mt-4">
            {levels[currentLevel].reqs.map((req, i) => (
               <li key={i} className="flex items-start gap-2">
                 <ChevronRight className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                 <span>{req}</span>
               </li>
            ))}
          </ul>

          <div className="mt-auto pt-6">
            <div className="bg-blue-900/30 p-4 rounded border border-blue-800/50">
              <p className="text-xs text-blue-300 italic flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" /> Entorno estricto DDL. Ejecuta el código para validarlo.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Panel Derecho: Editor y Feedback */}
      <div className="flex flex-col h-full">
        <div className="bg-slate-950 p-2 rounded-t-lg border-t border-x border-slate-700 flex justify-between items-center">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <span className="text-xs font-mono text-slate-500">script.sql</span>
        </div>
        <textarea 
          className="w-full bg-slate-800 text-green-400 font-mono text-sm p-4 h-56 border-x border-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none"
          value={code}
          onChange={handleEditorChange}
          spellCheck="false"
        />
        <div className="bg-slate-900 p-3 border-b border-x border-slate-700 rounded-b-lg flex justify-end gap-3 flex-wrap">
          {/* Botón de rescate si fallan 3 veces o más */}
          {attempts >= 3 && !successStatus && (
            <Button onClick={loadSolution} variant="outline" className="gap-2 border-yellow-600/50 text-yellow-400 hover:bg-yellow-500/20 hover:text-yellow-300 mr-auto">
               <Lightbulb className="w-4 h-4"/> Mostrar Solución
            </Button>
          )}

          {successStatus && currentLevel < 9 && (
            <Button onClick={nextLevel} variant="outline" className="gap-2">
               Siguiente Nivel <ArrowRight className="w-4 h-4"/>
            </Button>
          )}
          <Button onClick={analyzeCode} variant="success" className="gap-2" disabled={successStatus && currentLevel < 9}>
            <Play className="w-4 h-4" /> {successStatus ? 'Ejecutado' : 'Ejecutar DDL'}
          </Button>
        </div>

        {/* Consola de Feedback */}
        <div className={`mt-4 p-4 rounded-lg border flex gap-3 transition-colors
          ${consoleMsg.type === 'error' ? 'bg-red-900/20 border-red-800 text-red-200' : 
            consoleMsg.type === 'warning' ? 'bg-yellow-900/20 border-yellow-800 text-yellow-200' : 
            consoleMsg.type === 'success' ? 'bg-green-900/20 border-green-800 text-green-200' : 
            'bg-slate-800 border-slate-700 text-slate-400'}`}
        >
          <div className="flex-shrink-0 mt-1">
            {consoleMsg.type === 'error' && <XCircle className="w-5 h-5 text-red-400"/>}
            {consoleMsg.type === 'warning' && <AlertTriangle className="w-5 h-5 text-yellow-400"/>}
            {consoleMsg.type === 'success' && <CheckCircle className="w-5 h-5 text-green-400"/>}
            {consoleMsg.type === 'info' && <TerminalIcon className="w-5 h-5 text-slate-500"/>}
          </div>
          <div>
            <h5 className={`font-bold text-sm ${consoleMsg.type === 'success' ? 'text-green-400' : ''}`}>{consoleMsg.title}</h5>
            <p className="text-sm mt-1">{consoleMsg.msg}</p>
          </div>
        </div>

        {/* Rúbrica Final al terminar los 10 niveles */}
        {successStatus && currentLevel === 9 && (
          <div className="mt-4 p-4 bg-slate-800 rounded-lg border border-slate-600 animate-slide-up">
            <h4 className="font-bold text-white mb-2 flex items-center gap-2"><Award className="w-5 h-5 text-yellow-400"/> ¡Módulo DDL Completado!</h4>
            <p className="text-sm text-slate-300 mb-2">Has demostrado dominio en la estructuración de bases de datos.</p>
            
            {/* NUEVO: GENERADOR DE COMPROBANTE PARA CLASSROOM */}
            <div className="bg-slate-950 p-4 rounded-lg border border-slate-700 mt-4">
              <h5 className="font-bold text-blue-400 mb-2 flex items-center gap-2">
                <FileText className="w-4 h-4"/> Comprobante para Classroom
              </h5>
              <p className="text-xs text-slate-400 mb-3">
                Ingresa tu nombre para generar tu certificado de finalización. Pégalo en la entrega de tu tarea.
              </p>
              <input
                type="text"
                placeholder="Escribe tu nombre completo..."
                className="w-full p-2 rounded bg-slate-800 text-white border border-slate-600 mb-3 text-sm focus:outline-none focus:border-blue-500"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
              />
              <Button
                disabled={!studentName}
                onClick={() => {
                  const receipt = `🎓 CERTIFICADO DE COMPLETACIÓN DDL 🎓\n---------------------------------------\n👤 Alumno: ${studentName}\n✅ Actividad: Sandbox Arquitecto de Datos\n📈 Niveles completados: 10/10\n🐛 Errores corregidos durante la práctica: ${totalErrors}\n⏱️ Fecha de término: ${new Date().toLocaleString()}\n---------------------------------------`;
                  // Copiar al portapapeles
                  const textArea = document.createElement("textarea");
                  textArea.value = receipt;
                  document.body.appendChild(textArea);
                  textArea.select();
                  document.execCommand("copy");
                  textArea.remove();
                  setCopied(true);
                  setTimeout(() => setCopied(false), 4000);
                }}
                className="w-full text-sm py-2"
              >
                {copied ? <><CheckCircle className="w-4 h-4"/> ¡Copiado! Ahora pégalo en Classroom</> : 'Generar y Copiar Comprobante'}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const TerminalIcon = ({className}) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="4 17 10 11 4 5"></polyline><line x1="12" y1="19" x2="20" y2="19"></line></svg>;


// --- PANEL DE EVALUACIÓN PARA EL DOCENTE ---
const TeacherPanel = () => {
  return (
    <div className="p-8 space-y-8 bg-white rounded-xl shadow">
      <div>
        <h2 className="text-3xl font-black text-slate-800 mb-2 flex items-center gap-3">
          <BookOpen className="text-blue-600" /> Kit de Evaluación Docente
        </h2>
        <p className="text-slate-600">Herramientas integradas para medir el cumplimiento de los objetivos de aprendizaje en estudiantes de 3er cuatrimestre (Enfocado a DDL).</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
          <h3 className="text-xl font-bold text-blue-900 mb-4 flex items-center gap-2"><Activity /> Evaluación Formativa</h3>
          <p className="text-sm text-blue-800 mb-4">Indicadores monitoreados en tiempo real durante la interacción con la cápsula:</p>
          <ul className="space-y-3">
            <li className="bg-white p-3 rounded shadow-sm text-sm border-l-4 border-blue-500">
              <span className="font-bold text-slate-700">Módulo Sintaxis (5 niveles):</span> Progreso secuencial para armar comandos DDL complejos paso a paso.
            </li>
            <li className="bg-white p-3 rounded shadow-sm text-sm border-l-4 border-blue-500">
              <span className="font-bold text-slate-700">Sandbox DDL:</span> Avance desde la creación básica hasta la arquitectura compleja. Mide precisión tipográfica, lógica y uso de pistas.
            </li>
          </ul>
        </div>

        <div className="bg-purple-50 p-6 rounded-xl border border-purple-100">
          <h3 className="text-xl font-bold text-purple-900 mb-4 flex items-center gap-2"><FileText /> Evaluación Sumativa</h3>
          <p className="text-sm text-purple-800 mb-4">Productos esperados fuera de la plataforma web para certificar la competencia:</p>
          <ul className="space-y-3">
            <li className="bg-white p-3 rounded shadow-sm text-sm border-l-4 border-purple-500">
              <span className="font-bold text-slate-700">1. Resolución de Casos Sandbox:</span><br/>
              Completar todos los niveles del reto de arquitectura. Generación de Hash/Certificado de logro.
            </li>
            <li className="bg-white p-3 rounded shadow-sm text-sm border-l-4 border-purple-500">
              <span className="font-bold text-slate-700">2. Producción Escrita (150-300 palabras):</span><br/>
              El alumno debe justificar: "¿Por qué es riesgoso utilizar un comando DDL como DROP en un entorno de producción comparado con TRUNCATE?"
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};


// --- COMPONENTE PRINCIPAL (APP) ---
export default function App() {
  const [activeTab, setActiveTab] = useState('intro');
  const [activeModuleIndex, setActiveModuleIndex] = useState(0);

  const moduleTabs = [
    { label: "1. Conceptos", component: <ConceptCards /> },
    { label: "2. Memoria", component: <MemoryGame /> },
    { label: "3. Constructor", component: <SyntaxBuilder /> },
    { label: "4. Clasificador", component: <SorterGame /> },
    { label: "5. Cuestionario", component: <Quiz /> }
  ];

  return (
    <div className="min-h-screen bg-slate-100 font-sans pb-12">
      {/* Navegación Superior */}
      <nav className="bg-slate-900 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2 font-black text-xl tracking-tight">
              <Database className="text-blue-400" />
              <span>SQL<span className="text-blue-400">Mastery</span></span>
            </div>
            <div className="hidden md:flex space-x-1">
              {[
                { id: 'intro', label: '1. Introducción' },
                { id: 'modules', label: '2. Módulos Interactivos' },
                { id: 'sandbox', label: '3. Sandbox DDL' },
                { id: 'teacher', label: 'Zona Docente' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors
                    ${activeTab === tab.id ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400 bg-slate-800 px-3 py-1 rounded-full">
              ⏱ ~240 min
            </div>
          </div>
        </div>
        {/* Mobile Nav */}
        <div className="md:hidden flex overflow-x-auto bg-slate-800 pb-2 px-2 no-scrollbar">
          {[
                { id: 'intro', label: '1. Intro' },
                { id: 'modules', label: '2. Módulos' },
                { id: 'sandbox', label: '3. Sandbox' },
                { id: 'teacher', label: 'Docente' }
              ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`whitespace-nowrap px-4 py-2 mt-2 mx-1 rounded text-sm transition-colors
                ${activeTab === tab.id ? 'bg-blue-600 text-white font-bold' : 'text-slate-300'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Contenedor Principal */}
      <main className="max-w-6xl mx-auto px-4 mt-8 animate-fade-in">
        
        {/* SECCIÓN 1: INTRODUCCIÓN */}
        {activeTab === 'intro' && (
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-blue-900 to-indigo-900 rounded-2xl p-8 md:p-12 text-white shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
              <div className="relative z-10 md:w-2/3">
                <div className="inline-block px-3 py-1 bg-blue-500/30 border border-blue-400/50 rounded-full text-blue-200 text-sm font-bold mb-6">
                  Desarrollo de Software Multiplataforma • 3er Cuatrimestre
                </div>
                <h1 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
                  Antes de los datos, <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">existe la estructura.</span>
                </h1>
                <p className="text-lg text-blue-100 mb-8 leading-relaxed">
                  Todo comienza definiendo reglas claras y arquitecturas sólidas. Bienvenido a tu entrenamiento intensivo y exclusivo sobre el <strong>Lenguaje de Definición de Datos (DDL)</strong>.
                </p>
                <Button onClick={() => setActiveTab('modules')} variant="white" className="text-lg px-8 py-4 text-blue-900 font-bold">
                  Iniciar Aprendizaje <ChevronRight />
                </Button>
              </div>
            </div>

            <Card className="p-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                <CheckCircle className="text-green-500" /> Objetivos de la Cápsula (DDL Focus)
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  "Identificar el Lenguaje de Definición de Datos dentro de un SGBD.",
                  "Describir la sintaxis de sentencias estructurales (CREATE, ALTER, DROP, TRUNCATE).",
                  "Configurar tipos de datos específicos en el diseño (INT, VARCHAR, DECIMAL, DATE).",
                  "Aplicar restricciones estructurales a nivel de columna (PRIMARY KEY).",
                  "Modificar estructuras existentes sin perder integridad (ALTER ADD/DROP).",
                  "Construir bases de datos progresivamente mediante scripts en un entorno Sandbox."
                ].map((obj, i) => (
                  <div key={i} className="flex gap-3 items-start bg-slate-50 p-4 rounded-lg border border-slate-100">
                    <div className="bg-blue-100 text-blue-700 font-bold rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0">{i+1}</div>
                    <p className="text-slate-700 text-sm">{obj}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* SECCIÓN 2: MÓDULOS INTERACTIVOS (NUEVO MENÚ SUPERIOR) */}
        {activeTab === 'modules' && (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-3xl font-black text-slate-800 mb-2">Entrenamiento Estructural DDL</h2>
            <p className="text-slate-600 mb-8">Navega por las pestañas para construir tu conocimiento de forma ordenada.</p>
            
            {/* Navegación por pestañas de los módulos */}
            <div className="flex border-b-2 border-slate-200 overflow-x-auto no-scrollbar bg-white rounded-t-xl shadow-sm px-2 pt-2">
              {moduleTabs.map((tab, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveModuleIndex(idx)}
                  className={`px-6 py-3 font-bold whitespace-nowrap transition-colors border-b-4 
                    ${activeModuleIndex === idx ? 'border-blue-600 text-blue-700' : 'border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50'}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Contenedor del módulo activo */}
            <Card className="rounded-t-none border-t-0 shadow-lg min-h-[400px]">
              {moduleTabs[activeModuleIndex].component}
            </Card>

            <div className="flex justify-between mt-8">
              {activeModuleIndex < moduleTabs.length - 1 ? (
                <Button onClick={() => setActiveModuleIndex(i => i + 1)} variant="secondary" className="ml-auto">
                  Siguiente Módulo <ChevronRight className="w-4 h-4"/>
                </Button>
              ) : (
                <Button onClick={() => setActiveTab('sandbox')} className="ml-auto text-lg py-3 px-6 shadow-lg animate-pulse">
                  Ir al Reto Final: Sandbox DDL <Play className="ml-2 w-5 h-5" fill="currentColor"/>
                </Button>
              )}
            </div>
          </div>
        )}

        {/* SECCIÓN 3: ACTIVIDAD INTEGRADORA */}
        {activeTab === 'sandbox' && (
          <div className="space-y-6 animate-slide-up">
            <div>
              <h2 className="text-3xl font-black text-slate-800 mb-2">Arquitecto de Datos</h2>
              <p className="text-slate-600">Codifica las estructuras DDL requeridas en cada nivel. Si te equivocas, **corrige tu código y presiona Ejecutar**.</p>
            </div>
            
            <Sandbox />
          </div>
        )}

        {/* SECCIÓN 4: PANEL DOCENTE */}
        {activeTab === 'teacher' && (
          <div className="animate-fade-in">
            <TeacherPanel />
          </div>
        )}

      </main>
      
      <style dangerouslySetInnerHTML={{__html: `
        .perspective-1000 { perspective: 1000px; }
        .transform-style-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
        .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        .animate-slide-up { animation: slideUp 0.5s ease-out forwards; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
      `}} />
    </div>
  );
}