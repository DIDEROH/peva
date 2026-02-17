import React, { useState } from 'react';
import useShowConfirm from '../../hooks/UseShowConfirm';

// Configuration des questions (Total = 20 points)
const QUESTIONS = [
  { id: 1, pts: 1, type: 'binary', title: 'La Souris', task: 'À quoi sert la souris ?', img: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400', options: [{id: 'in', label: 'Envoyer des ordres (Entrée)'}, {id: 'out', label: 'Afficher des images (Sortie)'}], correct: 'in' },

  { id: 2, pts: 1, type: 'binary', title: 'L\'Écran', task: 'Que fait l\'écran ?', img: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400', options: [{id: 'in', label: 'Entrer du texte'}, {id: 'out', label: 'Montrer le travail (Sortie)'}], correct: 'out' },

  { id: 3, pts: 1, type: 'binary', title: 'Le Clavier', task: 'C\'est un périphérique de...', img: 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?w=400&q=80', options: [{id: 'in', label: 'Entrée'}, {id: 'out', label: 'Sortie'}], correct: 'in' },

  { id: 4, pts: 1, type: 'choice', title: 'L\'Imprimante', task: 'L\'imprimante fait sortir le papier de l\'ordinateur.', img: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=400', options: [{id: 'true', label: 'Vrai'}, {id: 'false', label: 'Faux'}], correct: 'true' },

  { id: 5, pts: 1, type: 'binary', title: 'Les Haut-parleurs', task: 'Ils servent à faire sortir le son.', img: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=400', options: [{id: 'in', label: 'Entrée'}, {id: 'out', label: 'Sortie'}], correct: 'out' },

  { id: 6, pts: 1, type: 'binary', title: 'Le Microphone', task: 'Il sert à enregistrer ta voix.', img: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=400', options: [{id: 'in', label: 'Entrée'}, {id: 'out', label: 'Sortie'}], correct: 'in' },

  { id: 7, pts: 1, type: 'choice', title: 'La Webcam', task: 'Elle capture ton image pour l\'envoyer dans l\'ordinateur.', img: 'https://spaces-cdn.clipsafari.com/i3f9a828l49fqfjkyd9m06dw7wqx', options: [{id: 'in', label: 'C\'est une Entrée'}, {id: 'out', label: 'C\'est une Sortie'}], correct: 'in' },

  { id: 8, pts: 1, type: 'logic', title: 'Le Casque', task: 'Si j\'écoute de la musique, le casque est un périphérique de...', img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', options: [{id: 'in', label: 'Entrée'}, {id: 'out', label: 'Sortie'}], correct: 'out' },
];

const ComputerQuizCE2 = () => {
  const [studentName, setStudentName] = useState('');
  const [answers, setAnswers] = useState({});
  const [isFinished, setIsFinished] = useState(false);
  const showConfirm = useShowConfirm();

  const handleSelect = (qId, optId) => {
    if (isFinished) return;
    setAnswers({ ...answers, [qId]: optId });
  };

  const calculateTotal = () => {
    return QUESTIONS.reduce((acc, q) => {
      return answers[q.id] === q.correct ? acc + q.pts : acc;
    }, 0);
  };

  const handleSubmit = () => {
      if (!studentName) {
        showConfirm({
          title: 'Confirmer la soumission',
          message: 'N\'oubliez pas d\'écrire vos numeros !',
          onSuccess: () => {
              window.scrollTo(0, 0);
          }
        });
        
    }
    else {
        setIsFinished(true);
        window.scrollTo(0, 0);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-4 md:p-8">
      {/* Header Section */}
      <header className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl border-b-8 border-blue-600 p-6 mb-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h1 className="text-3xl font-black text-blue-800 uppercase tracking-tight">Informatique : Les Périphériques</h1>
            <div className="flex gap-4 justify-center md:justify-start">
              <span className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full font-bold text-sm">Niveau : CE2</span>
              <span className="bg-slate-100 text-slate-600 px-4 py-1 rounded-full font-bold text-sm">Temps : 45 min</span>
            </div>
          </div>
          <div className="bg-blue-50 border-2 border-blue-200 p-4 rounded-xl text-center min-w-[120px]">
            <p className="text-xs font-bold text-blue-400 uppercase">Note</p>
            <p className="text-4xl font-black text-blue-600">
              {isFinished ? calculateTotal() : '--'} <span className="text-xl text-blue-300">/ 8</span>
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2">
          <label className="text-sm font-bold text-slate-500 uppercase ml-1">Nom et Prénom de l'élève</label>
          <input 
            type="text" 
            placeholder="Écris ton numero ici..."
            className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl p-4 text-lg focus:border-blue-500 outline-none transition-all shadow-inner"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            disabled={isFinished}
          />
        </div>
      </header>

      {/* Questions Grid */}
      <main className="max-w-4xl mx-auto space-y-8">
        {QUESTIONS.map((q, idx) => (
          <section 
            key={q.id} 
            className={`bg-white rounded-2xl shadow-md overflow-hidden border-2 transition-all ${
              answers[q.id] ? 'border-blue-200 shadow-blue-100' : 'border-white'
            }`}
          >
            <div className="bg-slate-50 border-b border-slate-100 p-4 flex justify-between items-center">
              <span className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">
                {idx + 1}
              </span>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Question à {q.pts} points
              </span>
            </div>

            <div className="p-6 md:p-8 flex flex-col md:flex-row gap-8 items-center">
              <div className="w-full md:w-1/3">
                <img 
                  src={q.img} 
                  alt={q.title} 
                  className="rounded-xl w-full h-48 object-cover shadow-sm border border-slate-100"
                />
              </div>
              
              <div className="flex-1 space-y-4">
                <h3 className="text-xl font-bold text-blue-900">{q.title}</h3>
                <p className="text-slate-600 text-lg">{q.task}</p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {q.options.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => handleSelect(q.id, opt.id)}
                      disabled={isFinished}
                      className={`p-4 rounded-xl border-2 font-bold transition-all text-left flex justify-between items-center ${
                        answers[q.id] === opt.id 
                        ? 'bg-blue-600 border-blue-600 text-white scale-[1.02] shadow-lg shadow-blue-200' 
                        : 'bg-white border-slate-200 text-slate-600 hover:border-blue-300 hover:bg-blue-50'
                      }`}
                    >
                      {opt.label}
                      {answers[q.id] === opt.id && (
                        <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>
        ))}

        {/* Footer actions */}
        <footer className="py-12 text-center space-y-6">
          {!isFinished ? (
            <button 
              onClick={handleSubmit}
              className="bg-blue-600 hover:bg-blue-700 text-white px-12 py-5 rounded-2xl text-xl font-black shadow-xl shadow-blue-200 transform hover:-translate-y-1 transition-all active:scale-95"
            >
              Valider mon épreuve 🚀
            </button>
          ) : (
            <div className="p-8 bg-green-50 rounded-3xl border-4 border-dashed border-green-200">
              <p className="text-2xl font-bold text-green-700 mb-2">Bravo {studentName} ! 🎉</p>
              <p className="text-slate-500 font-medium">Tes réponses ont été envoyées.</p>
            </div>
          )}
          <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">
            Bonne chance à tous les élèves !
          </p>
        </footer>
      </main>
    </div>
  );
};

export default ComputerQuizCE2;