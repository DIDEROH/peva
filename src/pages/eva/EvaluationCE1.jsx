import React, { useState, useEffect } from 'react';
import { Timer, CheckCircle, XCircle, Play, RotateCcw, GraduationCap, Keyboard as KbIcon } from 'lucide-react';

const QUESTIONS_DATA = [
  {
    id: 1,
    category: "Identification",
    instruction: "Clique sur l'Ordinateur de Bureau.",
    points: 1,
    type: "select",
    options: [
      { id: 'lap', label: 'Portable', img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400', isCorrect: false },
      { id: 'desk', label: 'Bureau', img: 'https://images.unsplash.com/photo-1547082299-de196ea013d6?w=400', isCorrect: true },
    ]
  },
  {
    id: 2,
    category: "Identification",
    instruction: "Lequel est une Tablette tactile ?",
    points: 1,
    type: "select",
    options: [
      { id: 'phone', label: 'Téléphone', img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', isCorrect: false },
      { id: 'tab', label: 'Tablette', img: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&q=80', isCorrect: true },
    ]
  },
  {
    id: 3,
    category: "PRATIQUE : ÉCRITURE",
    instruction: "Regarde bien l'image. Tape le mot 'CLAVIER' dans la case ci-dessous :",
    points: 3, // La pratique vaut le plus de points
    type: "input",
    targetWord: "CLAVIER",
    img: "https://images.unsplash.com/photo-1587829741301-dc798b83bac1?w=600"
  },
  {
    id: 4,
    category: "Usage",
    instruction: "Pour imprimer un dessin, clique sur l'Imprimante.",
    points: 1.5,
    type: "select",
    options: [
      { id: 'prnt', label: 'Imprimante', img: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=400', isCorrect: true },
      { id: 'mous', label: 'Souris', img: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400', isCorrect: false },
    ]
  },
  {
    id: 5,
    category: "Logique",
    instruction: "À l'école, l'ordinateur sert à :",
    points: 1.5,
    type: "select",
    options: [
      { id: 'eat', label: 'Manger', img: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400', isCorrect: false },
      { id: 'learn', label: 'Apprendre', img: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400', isCorrect: true },
    ]
  }
];

export default function EvaluationCE1() {
  const [gameState, setGameState] = useState('welcome');
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [userInput, setUserInput] = useState("");
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const currentQuestion = QUESTIONS_DATA[currentQIndex];

  const handleSelect = (option) => {
    if (showFeedback) return;
    const correct = option.isCorrect;
    setIsCorrect(correct);
    setShowFeedback(true);
    if (correct) setScore(s => s + currentQuestion.points);
    nextQuestion();
  };

  const handleInputSubmit = (e) => {
    e.preventDefault();
    if (showFeedback) return;
    const correct = userInput.toUpperCase().trim() === currentQuestion.targetWord;
    setIsCorrect(correct);
    setShowFeedback(true);
    if (correct) setScore(s => s + currentQuestion.points);
    nextQuestion();
  };

  const nextQuestion = () => {
    setTimeout(() => {
      setShowFeedback(false);
      setUserInput("");
      if (currentQIndex < QUESTIONS_DATA.length - 1) {
        setCurrentQIndex(currentQIndex + 1);
      } else {
        setGameState('finished');
      }
    }, 2000);
  };

  if (gameState === 'welcome') return (
    <div className="min-h-screen bg-blue-600 flex items-center justify-center p-6 font-sans">
      <div className="bg-white rounded-3xl p-10 text-center shadow-2xl max-w-md w-full">
        <GraduationCap size={80} className="text-blue-600 mx-auto mb-4" />
        <h1 className="text-3xl font-black text-blue-900 mb-2">SESSION PRATIQUE</h1>
        <p className="text-blue-500 mb-8 font-bold text-lg">Prépare tes mains pour taper au clavier !</p>
        <button onClick={() => setGameState('playing')} className="w-full bg-blue-600 text-white py-4 rounded-2xl text-xl font-bold hover:bg-blue-700 transition transform hover:scale-105 shadow-lg">COMMENCER (Sur 8)</button>
      </div>
    </div>
  );

  if (gameState === 'finished') return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center p-6">
      <div className="bg-white rounded-3xl p-8 text-center shadow-xl max-w-sm w-full border-b-8 border-blue-600">
        <h2 className="text-2xl font-bold text-blue-900 mb-6">Évaluation Terminée</h2>
        <div className="text-6xl font-black text-blue-600 mb-2">{score} <span className="text-2xl text-blue-300">/ 8</span></div>
        <button onClick={() => window.location.reload()} className="mt-8 flex items-center justify-center gap-2 w-full py-3 bg-blue-100 text-blue-700 rounded-xl font-bold"><RotateCcw size={20}/> Recommencer</button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-blue-50 p-4 md:p-8 font-sans">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden min-h-[600px] flex flex-col">
        {/* Header */}
        <div className="bg-blue-600 p-6 text-white flex justify-between items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest opacity-80">{currentQuestion.category}</span>
            <h2 className="text-2xl font-bold">{currentQuestion.instruction}</h2>
          </div>
          <div className="bg-blue-800 px-4 py-2 rounded-xl font-bold">{currentQIndex + 1} / 5</div>
        </div>

        {/* Question Body */}
        <div className="p-6 flex-1 flex flex-col items-center justify-center">
          
          {/* TYPE: SELECTION D'IMAGE */}
          {currentQuestion.type === 'select' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
              {currentQuestion.options.map(opt => (
                <button 
                  key={opt.id}
                  disabled={showFeedback}
                  onClick={() => handleSelect(opt)}
                  className={`group p-4 border-4 rounded-3xl transition-all ${showFeedback ? (opt.isCorrect ? 'border-green-500 bg-green-50' : 'border-red-200 opacity-50') : 'border-blue-50 hover:border-blue-300 bg-white'}`}
                >
                  <img src={opt.img} alt={opt.label} className="w-full h-48 object-cover rounded-2xl mb-4 shadow-sm" onError={(e) => e.target.src='https://placehold.co/400x300/3b82f6/ffffff?text=Image'} />
                  <span className="text-xl font-black text-blue-900">{opt.label}</span>
                </button>
              ))}
            </div>
          )}

          {/* TYPE: PRATIQUE SAISIE (Composition) */}
          {currentQuestion.type === 'input' && (
            <div className="w-full max-w-md text-center">
              <div className="mb-6 relative">
                 <img 
                  src={currentQuestion.img} 
                  alt="Clavier" 
                  className="w-full h-56 object-cover rounded-3xl mb-4 border-4 border-blue-100 shadow-lg"
                  onError={(e) => e.target.src='https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=600'}
                />
                <div className="absolute top-2 right-2 bg-blue-600 text-white p-2 rounded-full shadow-lg">
                  <KbIcon size={30} />
                </div>
              </div>
              
              <form onSubmit={handleInputSubmit} className="space-y-4">
                <input 
                  autoFocus
                  type="text" 
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value.toUpperCase())}
                  placeholder="Écris le mot ici..."
                  disabled={showFeedback}
                  className={`w-full text-center text-3xl font-black p-4 rounded-2xl border-4 transition-all outline-none ${showFeedback ? (isCorrect ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50') : 'border-blue-200 focus:border-blue-600 text-blue-900'}`}
                />
                {!showFeedback && (
                  <button type="submit" className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg hover:bg-blue-700 w-full text-xl uppercase tracking-wider">Valider mon écriture</button>
                )}
              </form>
            </div>
          )}

          {/* Feedback Overlay */}
          {showFeedback && (
            <div className={`mt-8 flex items-center gap-3 p-4 rounded-2xl ${isCorrect ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'} animate-bounce`}>
              {isCorrect ? <CheckCircle size={40} /> : <XCircle size={40} />}
              <span className="text-2xl font-black">{isCorrect ? "BRAVO !" : "DOMMAGE !"}</span>
            </div>
          )}
        </div>

        {/* Footer Score */}
        <div className="bg-blue-50 p-4 text-center font-bold text-blue-400 border-t border-blue-100">
           Note actuelle : {score} / 8 points
        </div>
      </div>
    </div>
  );
}