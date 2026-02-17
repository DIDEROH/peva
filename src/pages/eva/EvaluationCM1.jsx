import React, { useState } from 'react';
import useShowConfirm from '../../hooks/UseShowConfirm';

// --- CONFIGURATION DE L'ÉPREUVE (Logique de données) ---
const EXAM_DATA = {
  title: "Évaluation TIC : Périphériques & Fichiers",
  level: "CM1",
  duration: "45 min",
  totalPoints: 20,
  questions: [
    {
      id: 1,
      pts: 2,
      subject: "Périphériques",
      title: "Le trajet de l'information",
      text: "Un périphérique qui envoie des informations VERS l'ordinateur est un périphérique de...",
      options: ["Entrée", "Sortie"],
      correct: "Entrée",
      img: "https://images.unsplash.com/photo-1547394765-185e1e68f34e?w=500&q=80"
    },
    {
      id: 2,
      pts: 3,
      subject: "Périphériques",
      title: "Le Scanner",
      text: "Tu veux transformer un dessin papier en image sur ton écran. Quel périphérique vas-tu utiliser ?",
      options: ["L'imprimante", "Le scanner", "Le haut-parleur"],
      correct: "Le scanner",
      img: "https://images.unsplash.com/photo-1627916607164-7b20241db935?w=500&q=80"
    },
    {
      id: 3,
      pts: 3,
      subject: "Périphériques",
      title: "Entrée ou Sortie ?",
      text: "Le vidéoprojecteur permet de montrer ton travail sur un grand mur. C'est donc un périphérique de :",
      options: ["Entrée", "Sortie"],
      correct: "Sortie",
      img: "https://cdn.pixabay.com/photo/2016/04/19/17/46/projector-1339168_960_720.jpg"
    },
    {
      id: 4,
      pts: 2,
      subject: "Périphériques",
      title: "Le Microphone",
      text: "Le microphone capture ta voix. Dans quelle catégorie le classes-tu ?",
      options: ["Entrée", "Sortie"],
      correct: "Entrée",
      img: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=500&q=80"
    },
    {
      id: 5,
      pts: 3,
      subject: "Fichiers",
      title: "Qu'est-ce qu'un fichier ?",
      text: "En informatique, un fichier est :",
      options: [
        "Un meuble pour ranger des papiers",
        "Un ensemble de données enregistrées sous un nom",
        "Le moteur de l'ordinateur"
      ],
      correct: "Un ensemble de données enregistrées sous un nom",
      img: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=500&q=80"
    },
    {
      id: 6,
      pts: 2,
      subject: "Fichiers",
      title: "Les extensions",
      text: "Lequel de ces noms correspond à un fichier image ?",
      options: ["devoir.txt", "dessin.jpg", "musique.mp3"],
      correct: "dessin.jpg",
      img: "https://images.unsplash.com/photo-1593642532871-8b12e02d091c?w=500&q=80"
    },
    {
      id: 7,
      pts: 3,
      subject: "Fichiers",
      title: "Créer un fichier",
      text: "Pour créer un nouveau document sur mon ordinateur, je dois souvent faire :",
      options: [
        "Clic droit > Nouveau > Document",
        "Éteindre et rallumer l'ordinateur",
        "Appuyer sur toutes les touches du clavier"
      ],
      correct: "Clic droit > Nouveau > Document",
      img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&q=80"
    },
    {
      id: 8,
      pts: 2,
      subject: "Fichiers",
      title: "Organisation",
      text: "Où range-t-on généralement plusieurs fichiers pour mieux les organiser ?",
      options: ["Dans la corbeille", "Dans un dossier", "Dans l'écran"],
      correct: "Dans un dossier",
      img: "https://plus.unsplash.com/premium_photo-1677402408071-232d1c3c3787?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    }
  ]
};

// --- COMPOSANT PRINCIPAL ---
export default function EvaluationCM1() {
  const [studentName, setStudentName] = useState('');
  const [answers, setAnswers] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const showConfirm = useShowConfirm();

  const handleSelect = (qId, option) => {
    if (isSubmitted) return;
    setAnswers({ ...answers, [qId]: option });
  };

  const calculateScore = () => {
    return EXAM_DATA.questions.reduce((acc, q) => {
      return answers[q.id] === q.correct ? acc + q.pts : acc;
    }, 0);
  };

   const handleSubmit = () => {
      if (!studentName.trim()) {
        showConfirm({
          title: 'Confirmer la soumission',
          message: 'N\'oubliez pas d\'écrire vos numeros !',
          onSuccess: () => {
              window.scrollTo(0, 0);
          }
        });
        
    }
    else {
        setIsSubmitted(true);
        window.scrollTo(0, 0);
    }
  };


  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 pb-16">
      {/* HEADER SECTION */}
      <header className="bg-white border-b border-blue-100 shadow-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h1 className="text-2xl font-black text-blue-600 tracking-tight uppercase">
              {EXAM_DATA.title}
            </h1>
            <div className="flex gap-3 mt-1">
              <span className="bg-blue-600 text-white text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                {EXAM_DATA.level}
              </span>
              <span className="text-slate-400 text-xs font-medium italic">
                Durée : {EXAM_DATA.duration}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="text-center">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-none">Note</p>
              <p className="text-3xl font-black text-blue-600">
                {isSubmitted ? calculateScore() : '--'}<span className="text-slate-300 text-lg">/20</span>
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 mt-10">
        {/* IDENTIFICATION BLOCK */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-blue-50 mb-10 flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-1 w-full">
            <label className="block text-xs font-bold text-blue-400 uppercase mb-2 ml-1">Nom de l'élève</label>
            <input 
              type="text" 
              placeholder="Ex: 2 - 65 - 12"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              disabled={isSubmitted}
              className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl p-3 focus:border-blue-500 outline-none transition-all text-blue-900 font-bold"
            />
          </div>
          {isSubmitted && (
            <div className="bg-green-100 text-green-700 px-6 py-3 rounded-xl font-bold animate-pulse">
              Évaluation terminée !
            </div>
          )}
        </div>

        {/* QUESTIONS LOOP */}
        <div className="space-y-12">
          {EXAM_DATA.questions.map((q, index) => (
            <div 
              key={q.id} 
              className={`bg-white rounded-3xl overflow-hidden border-2 transition-all duration-300 ${
                answers[q.id] ? 'border-blue-500 shadow-xl shadow-blue-50' : 'border-white shadow-sm'
              }`}
            >
              <div className="flex flex-col md:flex-row">
                {/* Illustration */}
                <div className="md:w-1/3 relative h-48 md:h-auto">
                  <img src={q.img} alt={q.title} className="w-full h-full object-cover" />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur shadow-sm px-3 py-1 rounded-lg">
                    <span className="text-blue-600 font-black text-sm uppercase">{q.subject}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 md:w-2/3">
                  <div className="flex justify-between items-start mb-4">
                    <h2 className="text-slate-400 font-bold text-xs uppercase tracking-widest">Question {index + 1}</h2>
                    <span className="bg-slate-100 text-slate-500 text-[10px] px-2 py-1 rounded-md font-bold">
                      {q.pts} PTS
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-800 mb-4">{q.text}</h3>

                  <div className="grid grid-cols-1 gap-3">
                    {q.options.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => handleSelect(q.id, opt)}
                        disabled={isSubmitted}
                        className={`text-left p-4 rounded-xl border-2 font-bold transition-all flex justify-between items-center ${
                          answers[q.id] === opt 
                            ? 'bg-blue-600 border-blue-600 text-white translate-x-2' 
                            : 'bg-white border-slate-100 text-slate-600 hover:border-blue-200 hover:bg-blue-50'
                        }`}
                      >
                        {opt}
                        {answers[q.id] === opt && (
                          <div className="bg-blue-400 rounded-full p-1">
                            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* SUBMIT SECTION */}
        <div className="mt-16 text-center border-t-2 border-dashed border-slate-200 pt-10">
          {!isSubmitted ? (
            <button 
              onClick={handleSubmit}
              className="group bg-blue-600 hover:bg-blue-700 text-white px-10 py-5 rounded-2xl text-xl font-black shadow-2xl shadow-blue-200 transition-all active:scale-95 flex items-center gap-4 mx-auto"
            >
              Envoyer ma copie
              <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          ) : (
            <div className="space-y-4">
              <p className="text-slate-400 font-bold uppercase tracking-tighter italic text-2xl">Bonne chance pour la suite ! 🚀</p>
              <button 
                onClick={() => window.location.reload()}
                className="text-blue-600 font-bold hover:underline"
              >
                Recommencer l'exercice
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}