import React, { useState } from 'react';

// Données de l'évaluation
const QUESTIONS = [
  {
    id: 1,
    points: 3,
    type: 'choice',
    title: 'Question 1 : Reconnaissance',
    instruction: 'Regarde cette image. Est-ce un périphérique d’entrée (pour donner des ordres) ou de sortie (pour voir le résultat) ?',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&q=80', // Souris
    options: [
      { id: 'in', label: 'Périphérique d\'ENTRÉE', icon: '📥' },
      { id: 'out', label: 'Périphérique de SORTIE', icon: '📤' }
    ]
  },
  {
    id: 2,
    points: 3,
    type: 'choice',
    title: 'Question 2 : Identification',
    instruction: 'Et cet écran, à ton avis ? Il sert à faire entrer des informations ou à les montrer ?',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&q=80', // Ecran
    options: [
      { id: 'in', label: 'Périphérique d\'ENTRÉE', icon: '📥' },
      { id: 'out', label: 'Périphérique de SORTIE', icon: '📤' }
    ]
  },
  {
    id: 3,
    points: 4,
    type: 'text',
    title: 'Question 3 : Logique',
    instruction: 'Le clavier sert à écrire des lettres vers l\'ordinateur. C\'est donc un périphérique d\'entrée. Vrai ou Faux ?',
    image: 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?w=400&q=80', // Clavier
    options: [
      { id: 'true', label: 'VRAI', icon: '✅' },
      { id: 'false', label: 'FAUX', icon: '❌' }
    ]
  },
  {
    id: 4,
    points: 4,
    type: 'odd-one-out',
    title: 'Question 4 : L\'intrus',
    instruction: 'Parmi ces 3 objets, clique sur celui qui est un périphérique de SORTIE (celui qui sort de l\'information).',
    choices: [
      { id: 'mic', name: 'Microphone', img: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=400&q=80' },
      { id: 'printer', name: 'Imprimante', img: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=400&q=80' },

    //   { id: 'webcam', name: 'Webcam', img: 'https://images.unsplash.com/photo-1593642532973-d31b6557fa68?w=800&q=80' } // Laptop avec pour les autres epreuves

      { id: 'webcam', name: 'Webcam', img: 'https://spaces-cdn.clipsafari.com/i3f9a828l49fqfjkyd9m06dw7wqx' } // Laptop avec pour les autres epreuves
    ]
  },
  {
    id: 5,
    points: 6,
    type: 'scenario',
    title: 'Question 5 : Mise en situation',
    instruction: 'Tu veux écouter de la musique sur ton ordinateur. Quel périphérique dois-tu absolument brancher ? Clique sur la bonne image.',
    choices: [
      { id: 'mouse', name: 'Souris', img: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=400&q=80' },
      { id: 'speakers', name: 'Enceintes', img: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=400&q=80' },
      { id: 'keyboard', name: 'Clavier', img: 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?w=400&q=80' }
    ]
  }
];

const EvaluationCE2 = () => {
  const [studentName, setStudentName] = useState('');
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleOptionSelect = (questionId, value) => {
    if (submitted) return;
    setAnswers(prev => ({
      ...prev,
      [questionId]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!studentName.trim()) {
      alert("N'oublie pas d'écrire ton nom tout en haut !");
      return;
    }
    const confirmSubmit = window.confirm("Es-tu sûr d'avoir fini ton évaluation ?");
    if (confirmSubmit) {
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const isAnswered = (qId) => answers[qId] !== undefined;

  // Calcul du score (Simulation simple pour l'exemple)
  const calculateScore = () => {
    let score = 0;
    if (answers[1] === 'in') score += 3;
    if (answers[2] === 'out') score += 3;
    if (answers[3] === 'true') score += 4;
    if (answers[4] === 'printer') score += 4;
    if (answers[5] === 'speakers') score += 6;
    return score;
  };

  return (
    <div className="min-h-screen bg-blue-50 font-sans text-slate-700 pb-12">
      {/* En-tête de l'épreuve */}
      <header className="bg-white border-b-4 border-blue-500 shadow-sm p-6 mb-8 sticky top-0 z-50">
        <div className="max-w-3xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-blue-700 uppercase tracking-wide">
                Évaluation Informatique
              </h1>
              <div className="flex gap-3 text-sm font-medium mt-1">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">Classe : CE2</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">Durée : 45 min</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold text-blue-600">
                {submitted ? calculateScore() : '--'}<span className="text-xl text-gray-400">/20</span>
              </div>
              <div className="text-xs text-gray-500 uppercase">Note finale</div>
            </div>
          </div>

          {/* Champ Nom de l'élève */}
          <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200 flex flex-col sm:flex-row items-center gap-3">
            <label htmlFor="studentName" className="font-bold text-blue-900 whitespace-nowrap">
              Nom de l'élève :
            </label>
            <input
              type="text"
              id="studentName"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              disabled={submitted}
              placeholder="Écris ton prénom et ton nom ici..."
              className="w-full p-2 border border-blue-300 rounded focus:ring-2 focus:ring-blue-400 outline-none text-lg"
            />
          </div>
        </div>
      </header>

      {/* Contenu des questions */}
      <main className="max-w-3xl mx-auto px-4 space-y-8">
        
        {!submitted && (
          <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-yellow-400 text-yellow-800 mb-6">
            💡 <strong>Consigne :</strong> Lis bien chaque question. Regarde les images et clique sur la bonne réponse.
          </div>
        )}

        {submitted && (
          <div className="bg-green-100 p-6 rounded-lg text-center border-2 border-green-400 mb-8 animate-bounce-short">
            <h2 className="text-2xl font-bold text-green-700 mb-2">Bravo {studentName} !</h2>
            <p className="text-green-800">Tu as terminé ton évaluation sur les périphériques.</p>
          </div>
        )}

        {QUESTIONS.map((q, index) => (
          <article 
            key={q.id} 
            className={`bg-white rounded-xl shadow-md overflow-hidden transition-all border-2 ${
              isAnswered(q.id) ? 'border-blue-400' : 'border-transparent'
            }`}
          >
            {/* En-tête de la carte question */}
            <div className="bg-blue-600 text-white p-4 flex justify-between items-center">
              <h2 className="font-bold text-lg">{q.title}</h2>
              <span className="bg-blue-800 text-blue-100 text-xs px-2 py-1 rounded font-mono">
                {q.points} points
              </span>
            </div>

            <div className="p-6">
              {/* Image et Consigne */}
              <div className="flex flex-col md:flex-row gap-6 mb-6">
                {q.image && (
                  <div className="w-full md:w-1/3 shrink-0">
                    <img 
                      src={q.image} 
                      alt="Illustration" 
                      className="w-full h-40 object-cover rounded-lg border border-gray-200 shadow-sm hover:scale-105 transition-transform"
                    />
                  </div>
                )}
                <div className="flex-1">
                  <p className="text-lg text-gray-800 font-medium leading-relaxed">
                    {q.instruction}
                  </p>
                </div>
              </div>

              {/* Zone de réponse adaptative */}
              <div className="mt-4">
                
                {/* Type : Choix Binaire / Texte */}
                {q.options && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {q.options.map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => handleOptionSelect(q.id, opt.id)}
                        disabled={submitted}
                        className={`p-4 rounded-lg border-2 flex items-center justify-center gap-3 transition-all ${
                          answers[q.id] === opt.id
                            ? 'bg-blue-100 border-blue-600 text-blue-800 shadow-inner scale-95 ring-2 ring-blue-300'
                            : 'bg-gray-50 border-gray-200 hover:bg-blue-50 hover:border-blue-300'
                        }`}
                      >
                        <span className="text-2xl">{opt.icon}</span>
                        <span className="font-bold">{opt.label}</span>
                      </button>
                    ))}
                  </div>
                )}

                {/* Type : Choix Image (Odd one out & Scenario) */}
                {q.choices && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {q.choices.map((choice) => (
                      <button
                        key={choice.id}
                        onClick={() => handleOptionSelect(q.id, choice.id)}
                        disabled={submitted}
                        className={`group relative p-3 rounded-lg border-2 transition-all flex flex-col items-center ${
                          answers[q.id] === choice.id
                            ? 'bg-blue-100 border-blue-600 ring-2 ring-blue-300 transform scale-95'
                            : 'bg-white border-gray-200 hover:border-blue-300 hover:shadow-md'
                        }`}
                      >
                        <div className="w-full aspect-video mb-3 overflow-hidden rounded-md bg-gray-100">
                          <img 
                            src={choice.img} 
                            alt={choice.name} 
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                        </div>
                        <span className="font-bold text-gray-700 group-hover:text-blue-600">
                          {choice.name}
                        </span>
                        {answers[q.id] === choice.id && (
                          <div className="absolute top-2 right-2 bg-blue-600 text-white rounded-full p-1 shadow">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </article>
        ))}

        {/* Pied de page et Soumission */}
        <div className="mt-12 mb-20 text-center">
          {!submitted ? (
            <button
              onClick={handleSubmit}
              className="bg-green-500 hover:bg-green-600 text-white text-xl font-bold py-4 px-12 rounded-full shadow-lg transform hover:-translate-y-1 transition-all active:scale-95 flex items-center gap-3 mx-auto"
            >
              <span>Terminer l'évaluation</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>
          ) : (
            <div className="text-gray-500 italic">
              Évaluation terminée. Appelle ton maître ou ta maîtresse pour voir le résultat.
            </div>
          )}
          <p className="mt-6 text-blue-300 font-medium">Bonne chance ! 🍀</p>
        </div>

      </main>
    </div>
  );
};

export default EvaluationCE2;