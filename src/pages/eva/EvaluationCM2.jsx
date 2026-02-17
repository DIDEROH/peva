import React, { useState } from 'react';
import { 
  Settings, 
  Layers, 
  Cpu, 
  CheckCircle, 
  XCircle, 
  Play, 
  RotateCcw,
  Info,
  Keyboard,
  Globe,
  FileText,
  MousePointer2
} from 'lucide-react';

// --- DATA STRUCTURE (Total: 20 Points - 10 Questions x 2 pts) ---
const QUESTIONS_DATA = [
  {
    id: 1,
    category: "Théorie Système",
    instruction: "Quel est le rôle principal du Système d'Exploitation (OS) ?",
    points: 2,
    type: "select",
    options: [
      { id: 'a', text: "Gérer le matériel et lancer les applications", isCorrect: true },
      { id: 'b', text: "Permettre uniquement de jouer à des jeux", isCorrect: false },
      { id: 'c', text: "Nettoyer l'écran de l'ordinateur", isCorrect: false },
    ]
  },
  {
    id: 2,
    category: "Saisie : Mobile",
    instruction: "Tape le nom du système d'exploitation utilisé par les téléphones Samsung ou Huawei (Commence par A) :",
    points: 2,
    type: "input",
    target: "ANDROID",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Android_robot.svg/512px-Android_robot.svg.png"
  },
  {
    id: 3,
    category: "Logiciels d'Application",
    instruction: "Lequel de ces logiciels est une APPLICATION de traitement de texte ?",
    points: 2,
    type: "select",
    options: [
      { id: 'vlc', text: "VLC Media Player", isCorrect: false },
      { id: 'word', text: "Microsoft Word", isCorrect: true },
      { id: 'win', text: "Windows 11", isCorrect: false },
    ]
  },
  {
    id: 4,
    category: "Saisie : Ordinateur",
    instruction: "Quel est le nom du système d'exploitation créé par Microsoft ? (Tape ta réponse) :",
    points: 2,
    type: "input",
    target: "WINDOWS",
    image: "https://images.unsplash.com/photo-1633419461186-7d40a38105ec?w=400"
  },
  {
    id: 5,
    category: "Architecture",
    instruction: "Vrai ou Faux : On peut utiliser Google Chrome sans avoir installé de système d'exploitation.",
    points: 2,
    type: "select",
    options: [
      { id: 'v', text: "VRAI", isCorrect: false },
      { id: 'f', text: "FAUX (L'OS est indispensable)", isCorrect: true },
    ]
  },
  {
    id: 6,
    category: "Saisie : Internet",
    instruction: "Tape le nom de ce navigateur web très connu qui commence par C :",
    points: 2,
    type: "input",
    target: "CHROME",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Google_Chrome_icon_%28February_2022%29.svg/512px-Google_Chrome_icon_%28February_2022%29.svg.png"
  },
  {
    id: 7,
    category: "Sécurité",
    instruction: "Quel logiciel protège l'ordinateur contre les virus ?",
    points: 2,
    type: "select",
    options: [
      { id: 'ant', text: "Un Antivirus", isCorrect: true },
      { id: 'dri', text: "Un Pilote d'imprimante", isCorrect: false },
      { id: 'sou', text: "Une souris sans fil", isCorrect: false },
    ]
  },
  {
    id: 8,
    category: "Saisie : Interface",
    instruction: "Comment appelle-t-on l'écran d'accueil qui s'affiche après le démarrage ? (Le B _ _ _ _ _)",
    points: 2,
    type: "input",
    target: "BUREAU",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400"
  },
  {
    id: 9,
    category: "Distinction",
    instruction: "Laquelle de ces propositions désigne du MATÉRIEL (Hardware) ?",
    points: 2,
    type: "select",
    options: [
      { id: 'h1', text: "Le Disque Dur", isCorrect: true },
      { id: 'h2', text: "Le menu Démarrer", isCorrect: false },
      { id: 'h3', text: "Le logiciel Paint", isCorrect: false },
    ]
  },
  {
    id: 10,
    category: "Saisie : Fichiers",
    instruction: "Tape l'extension universelle des documents que l'on ne peut pas modifier (Ex: . _ _ _ )",
    points: 2,
    type: "input",
    target: "PDF",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/PDF_file_icon.svg/400px-PDF_file_icon.svg.png"
  }
];

export default function EvaluationCM2Complete() {
  const [gameState, setGameState] = useState('welcome'); 
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [userInput, setUserInput] = useState("");
  const [showFeedback, setShowFeedback] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);

  const startQuiz = () => {
    setGameState('playing');
    setScore(0);
    setCurrentQIndex(0);
    setUserInput("");
  };

  const validateAnswer = (isCorrect) => {
    if (showFeedback) return;
    setShowFeedback(true);
    if (isCorrect) setScore(prev => prev + QUESTIONS_DATA[currentQIndex].points);

    setTimeout(() => {
      setShowFeedback(false);
      setSelectedOption(null);
      setUserInput("");
      if (currentQIndex < QUESTIONS_DATA.length - 1) {
        setCurrentQIndex(prev => prev + 1);
      } else {
        setGameState('finished');
      }
    }, 2200);
  };

  const handleInputSubmit = (e) => {
    e.preventDefault();
    const isCorrect = userInput.trim().toUpperCase() === QUESTIONS_DATA[currentQIndex].target;
    validateAnswer(isCorrect);
  };

  if (gameState === 'welcome') return (
    <div className="min-h-screen bg-blue-600 flex items-center justify-center p-6 text-white font-sans">
      <div className="bg-white text-slate-800 max-w-2xl w-full rounded-3xl shadow-2xl overflow-hidden border-4 border-white">
        <div className="bg-blue-700 p-12 text-white text-center">
          <Settings size={70} className="mx-auto mb-4 animate-spin-slow text-blue-200" />
          <h1 className="text-5xl font-black mb-2 uppercase tracking-tight">EXAMEN CM2</h1>
          <p className="text-xl font-bold opacity-80 uppercase tracking-widest">Informatique Théorique & Pratique</p>
        </div>
        <div className="p-10 space-y-8">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 p-4 rounded-2xl border-2 border-blue-100 flex items-center gap-3">
              <Info className="text-blue-600" />
              <span className="font-bold text-sm">Barème : /20 Points</span>
            </div>
            <div className="bg-blue-50 p-4 rounded-2xl border-2 border-blue-100 flex items-center gap-3">
              <Keyboard className="text-blue-600" />
              <span className="font-bold text-sm">Saisie : Obligatoire</span>
            </div>
          </div>
          <button onClick={startQuiz} className="w-full py-6 bg-blue-600 text-white rounded-2xl text-2xl font-black hover:bg-blue-800 transition-all shadow-xl flex items-center justify-center gap-4">
            LANCER L'ÉPREUVE <Play fill="white" size={24}/>
          </button>
        </div>
      </div>
    </div>
  );

  if (gameState === 'finished') return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center p-6">
      <div className="bg-white max-w-lg w-full rounded-3xl shadow-2xl p-12 text-center border-t-8 border-blue-600">
        <h2 className="text-3xl font-black text-slate-400 mb-2 uppercase">Verdict Final</h2>
        <div className="text-9xl font-black text-blue-600 mb-6 drop-shadow-sm">{score}<span className="text-3xl text-blue-200">/20</span></div>
        <div className={`p-6 rounded-3xl mb-10 text-xl font-black ${score >= 10 ? 'bg-green-100 text-green-700 border-2 border-green-200' : 'bg-red-100 text-red-700 border-2 border-red-200'}`}>
          {score >= 18 ? "Niveau Expert (Génie informatique) !" : score >= 14 ? "Très Bon Travail !" : score >= 10 ? "Admis (Mention Passable)." : "Échec. Révise les Systèmes d'Exploitation."}
        </div>
        <button onClick={startQuiz} className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black text-xl flex items-center justify-center gap-3 hover:bg-black">
          <RotateCcw /> RECOMMENCER
        </button>
      </div>
    </div>
  );

  const q = QUESTIONS_DATA[currentQIndex];

  return (
    <div className="min-h-screen bg-blue-50 flex flex-col p-4 md:p-8 font-sans">
      <div className="max-w-6xl mx-auto w-full">
        
        {/* Progress Tracker */}
        <div className="bg-white p-6 rounded-3xl shadow-sm mb-6 flex justify-between items-center border border-blue-100">
          <div className="flex items-center gap-6 flex-1">
            <div className="bg-blue-600 text-white w-12 h-12 rounded-xl flex items-center justify-center font-black text-xl">
              {currentQIndex + 1}
            </div>
            <div className="h-4 w-full bg-blue-50 rounded-full border border-blue-100 overflow-hidden">
              <div className="h-full bg-blue-600 transition-all duration-700" style={{ width: `${((currentQIndex + 1) / 10) * 100}%` }}></div>
            </div>
          </div>
          <div className="ml-10 bg-blue-900 text-white px-6 py-2 rounded-xl font-black text-xl italic whitespace-nowrap">
            Points : {score} / 20
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[550px] border border-blue-50">
          
          {/* Illustration Side */}
          <div className="md:w-1/2 bg-slate-50 flex flex-col items-center justify-center p-8 relative overflow-hidden">
            <div className="absolute top-4 left-4 bg-white/80 backdrop-blur px-4 py-1 rounded-full text-xs font-black text-blue-600 border border-blue-100 uppercase tracking-widest">
              {q.category}
            </div>
            {q.image ? (
              <img src={q.image} alt="Task" className="max-w-full max-h-[300px] object-contain rounded-3xl shadow-xl border-8 border-white transform -rotate-1" />
            ) : (
              <div className="w-40 h-40 bg-blue-600 rounded-[40px] flex items-center justify-center text-white shadow-2xl rotate-6">
                <Layers size={80} />
              </div>
            )}
            <div className="mt-8 text-blue-900/30 font-black text-4xl uppercase select-none">CM2 SESSION</div>
          </div>

          {/* Interaction Side */}
          <div className="md:w-1/2 p-12 flex flex-col justify-center bg-white">
            <h2 className="text-3xl md:text-4xl font-black text-slate-800 mb-10 leading-[1.2]">
              {q.instruction}
            </h2>

            {q.type === 'select' ? (
              <div className="space-y-4">
                {q.options.map(opt => (
                  <button
                    key={opt.id}
                    disabled={showFeedback}
                    onClick={() => {
                      setSelectedOption(opt);
                      validateAnswer(opt.isCorrect);
                    }}
                    className={`w-full p-6 rounded-2xl border-2 text-left text-lg font-black transition-all flex justify-between items-center group
                      ${showFeedback 
                        ? (opt.isCorrect ? 'border-green-500 bg-green-50 text-green-700' : (selectedOption?.id === opt.id ? 'border-red-500 bg-red-50 text-red-700' : 'opacity-40'))
                        : 'border-slate-100 hover:border-blue-600 hover:bg-blue-50 text-slate-700 translate-x-0 hover:translate-x-2'}`}
                  >
                    {opt.text}
                    <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${showFeedback && opt.isCorrect ? 'bg-green-500 border-green-500' : 'border-slate-200'}`}>
                       {showFeedback && opt.isCorrect && <CheckCircle className="text-white" size={18} />}
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <form onSubmit={handleInputSubmit} className="space-y-6">
                <div className="relative group">
                  <input 
                    autoFocus
                    type="text"
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    disabled={showFeedback}
                    placeholder="Écris ta réponse ici..."
                    className={`w-full p-8 text-3xl font-black rounded-3xl border-4 outline-none transition-all uppercase tracking-tighter
                      ${showFeedback 
                        ? (userInput.trim().toUpperCase() === q.target ? 'border-green-500 bg-green-50 text-green-700' : 'border-red-500 bg-red-50 text-red-700')
                        : 'border-blue-100 focus:border-blue-600 focus:shadow-2xl text-blue-900'}`}
                  />
                  <Keyboard className="absolute right-6 top-1/2 -translate-y-1/2 text-blue-100 group-focus-within:text-blue-400 transition-colors" size={40} />
                </div>
                {!showFeedback && (
                  <button type="submit" className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black text-xl uppercase shadow-lg hover:bg-blue-700 hover:-translate-y-1 transition-all active:scale-95">
                    Valider ma saisie (Entrée)
                  </button>
                )}
              </form>
            )}

            {/* Live Feedback */}
            {showFeedback && (
              <div className={`mt-10 p-5 rounded-2xl flex items-center gap-4 font-black text-2xl animate-bounce border-2 ${
                (q.type === 'input' ? userInput.trim().toUpperCase() === q.target : selectedOption?.isCorrect) 
                ? 'bg-green-50 border-green-200 text-green-600' 
                : 'bg-red-50 border-red-200 text-red-600'
              }`}>
                {(q.type === 'input' ? userInput.trim().toUpperCase() === q.target : selectedOption?.isCorrect) 
                  ? <CheckCircle size={32}/> 
                  : <XCircle size={32}/>}
                <span>
                  {(q.type === 'input' ? userInput.trim().toUpperCase() === q.target : selectedOption?.isCorrect) 
                    ? "EXCELLENT !" 
                    : `ERREUR ! (Réponse: ${q.type === 'input' ? q.target : 'La bonne option'})`}
                </span>
              </div>
            )}
          </div>

        </div>
        
        <div className="mt-8 text-center text-blue-300 font-bold uppercase text-xs tracking-[0.3em]">
          Certification Primaire TIC - 2024/2025
        </div>
      </div>

      <style>{`
        @keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .animate-spin-slow { animation: spin-slow 15s linear infinite; }
        ::placeholder { color: #bfdbfe; font-weight: 500; text-transform: none; }
      `}</style>
    </div>
  );
}