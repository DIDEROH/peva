import React, { useState } from 'react';
import { BookOpen, Star, ArrowLeft, MousePointer, Monitor, Cpu, Code, Home, Award, Sparkles } from 'lucide-react';
import { BrowserRouter } from 'react-router-dom';



// --- DATA STRUCTURE (MOCK DATA) ---
// En tant que dev Laravel, imagine que ceci vient de ton API backend.
// Structure: Class -> Modules -> Lessons
const curriculum = {
  CE1: {
    title: "Les Explorateurs du Numérique",
    color: "bg-blue-400",
    icon: <MousePointer size={32} />,
    description: "Découvrons la souris et le clavier en s'amusant !",
    lessons: [
      { id: 1, title: "La Souris Magique", description: "Apprendre à cliquer et bouger." },
      { id: 2, title: "Le Clavier des Lettres", description: "Où sont les lettres de ton prénom ?" }
    ]
  },
  CE2: {
    title: "Les Aventuriers de l'Écran",
    color: "bg-blue-500",
    icon: <Monitor size={32} />,
    description: "Comment fonctionne mon ordinateur ?",
    lessons: [
      { id: 1, title: "Le Bureau de l'Ordi", description: "Ranger ses fichiers comme sa chambre." },
      { id: 2, title: "Internet, c'est quoi ?", description: "Le grand réseau du monde." }
    ]
  },
  CM1: {
    title: "Les Inventeurs Logiques",
    color: "bg-blue-600",
    icon: <Cpu size={32} />,
    description: "Premiers pas vers la logique et les algorithmes.",
    lessons: [
      { id: 1, title: "L'Algorithme du Petit Déjeuner", description: "Comprendre les étapes logiques." },
      { id: 2, title: "Sécurité : Le Mot de Passe Fort", description: "Protéger ses secrets." }
    ]
  },
  CM2: {
    title: "Les Experts du Code",
    color: "bg-blue-700",
    icon: <Code size={32} />,
    description: "Création, programmation et maîtrise.",
    lessons: [
      { id: 1, title: "Introduction à Scratch", description: "Faire bouger le chat." },
      { id: 2, title: "Les Boucles Infinies", description: "Répéter sans se fatiguer." }
    ]
  }
};

// --- COMPONENTS ---

// 1. Card Component for Class Selection
const ClassCard = ({ grade, data, onClick }) => (
  <div 
    onClick={() => onClick(grade)}
    className="group relative bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer border-2 border-blue-50 hover:border-blue-200 flex flex-col items-center text-center overflow-hidden"
  >
    <div className={`absolute top-0 left-0 w-full h-2 ${data.color}`} />
    
    <div className={`p-4 rounded-full ${data.color} bg-opacity-10 text-blue-600 mb-4 group-hover:scale-110 transition-transform duration-300`}>
      {data.icon}
    </div>
    
    <h3 className="text-2xl font-bold text-slate-700 mb-2">{grade}</h3>
    <h4 className="text-sm font-semibold text-blue-500 uppercase tracking-wide mb-3">{data.title}</h4>
    <p className="text-slate-500 text-sm">{data.description}</p>
    
    <div className="mt-6 px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      Ouvrir la classe
    </div>
  </div>
);

// 2. Lesson List Component (Dashboard per class)
const ClassDashboard = ({ grade, data, onBack, onSelectLesson }) => (
  <div className="animate-fade-in-up">
    {/* Header of the specific class */}
    <div className="bg-white rounded-3xl p-8 shadow-sm border border-blue-100 mb-8 flex flex-col md:flex-row items-center justify-between">
      <div className="flex items-center gap-6 mb-4 md:mb-0">
        <button 
          onClick={onBack}
          className="p-3 rounded-full bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <div>
          <h2 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
            {grade} <span className="text-blue-500 text-xl font-normal">| {data.title}</span>
          </h2>
          <p className="text-slate-500 mt-1">Prêt pour une nouvelle aventure ?</p>
        </div>
      </div>
      <div className={`hidden md:flex items-center justify-center w-16 h-16 rounded-2xl ${data.color} text-white shadow-lg`}>
        {data.icon}
      </div>
    </div>

    {/* Lessons Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {data.lessons.map((lesson) => (
        <div 
          key={lesson.id}
          onClick={() => onSelectLesson(lesson)}
          className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-blue-300 hover:shadow-md transition-all cursor-pointer flex flex-col"
        >
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
              <BookOpen size={20} />
            </div>
            <span className="bg-yellow-100 text-yellow-700 text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
              <Star size={12} fill="currentColor" /> Nouveau
            </span>
          </div>
          <h3 className="text-lg font-bold text-slate-700 mb-2">{lesson.title}</h3>
          <p className="text-slate-500 text-sm mb-4 flex-grow">{lesson.description}</p>
          <button className="w-full py-2 rounded-xl bg-blue-50 text-blue-600 font-semibold text-sm hover:bg-blue-600 hover:text-white transition-colors">
            Commencer le cours
          </button>
        </div>
      ))}
      
      {/* Placeholder for "Coming Soon" */}
      <div className="border-2 border-dashed border-slate-200 p-6 rounded-2xl flex flex-col items-center justify-center text-slate-400 min-h-[200px]">
        <Sparkles size={32} className="mb-2 opacity-50" />
        <p className="font-medium">Bientôt de nouveaux cours...</p>
      </div>
    </div>
  </div>
);

// 3. Simple Lesson Viewer Placeholder (Where content will go later)
const LessonViewer = ({ lesson, onBack }) => (
  <div className="bg-white min-h-[60vh] rounded-3xl p-8 shadow-lg border border-blue-100 animate-fade-in">
    <button 
      onClick={onBack}
      className="flex items-center gap-2 text-blue-600 font-semibold mb-6 hover:underline"
    >
      <ArrowLeft size={20} /> Retour aux cours
    </button>
    <div className="text-center max-w-2xl mx-auto py-12">
      <h1 className="text-4xl font-bold text-slate-800 mb-4">{lesson.title}</h1>
      <p className="text-xl text-slate-500 mb-8">{lesson.description}</p>
      <div className="p-8 bg-blue-50 rounded-2xl border-2 border-blue-100 border-dashed">
        <p className="text-blue-800 font-medium">
          Ici s'affichera le contenu interactif du cours que nous générerons ensemble !
        </p>
      </div>
    </div>
  </div>
);

function Home () {
  const [view, setView] = useState('home'); // 'home', 'dashboard', 'lesson'
  const [selectedGrade, setSelectedGrade] = useState(null);
  const [selectedLesson, setSelectedLesson] = useState(null);

  // Navigation Logic
  const handleClassSelect = (grade) => {
    setSelectedGrade(grade);
    setView('dashboard');
  };

  const handleBackToHome = () => {
    setView('home');
    setSelectedGrade(null);
  };

  const handleLessonSelect = (lesson) => {
    setSelectedLesson(lesson);
    setView('lesson');
  };

  const handleBackToDashboard = () => {
    setView('dashboard');
    setSelectedLesson(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-200">
      
      {/* Global Navbar */}
      <nav className="bg-white border-b border-blue-100 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={handleBackToHome}
          >
            <div className="bg-blue-600 text-white p-2 rounded-xl group-hover:rotate-12 transition-transform">
              <Home size={24} />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-slate-800 tracking-tight">
                PEVA par <span className="text-blue-600">DURINFO</span>
              </h1>
              <p className="text-xs text-slate-500 font-medium">Espace Informatique</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-full text-blue-700 font-bold text-sm">
            <Award size={18} />
            <span>Enseignant Connecté</span>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="max-w-6xl mx-auto px-4 py-8 md:py-12">
        
        {/* VIEW: HOME */}
        {view === 'home' && (
          <div className="animate-fade-in">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
                Bienvenue en salle d'<span className="text-blue-600">Informatique</span> !
              </h2>
              <p className="text-lg text-slate-500 max-w-2xl mx-auto">
                Choisis ta classe pour commencer l'aventure. Aujourd'hui, nous allons apprendre des choses magiques avec nos ordinateurs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {Object.keys(curriculum).map((grade) => (
                <ClassCard 
                  key={grade} 
                  grade={grade} 
                  data={curriculum[grade]} 
                  onClick={handleClassSelect} 
                />
              ))}
            </div>
          </div>
        )}

        {/* VIEW: DASHBOARD (Class Level) */}
        {view === 'dashboard' && selectedGrade && (
          <ClassDashboard 
            grade={selectedGrade} 
            data={curriculum[selectedGrade]} 
            onBack={handleBackToHome}
            onSelectLesson={handleLessonSelect}
          />
        )}

        {/* VIEW: LESSON (Specific Content) */}
        {view === 'lesson' && selectedLesson && (
          <LessonViewer 
            lesson={selectedLesson} 
            onBack={handleBackToDashboard} 
          />
        )}

      </main>

      {/* Footer */}
      <footer className="mt-12 py-8 text-center text-slate-400 text-sm">
        <p>© 2024 - Plateforme d'Apprentissage Numérique</p>
        <p className="text-xs mt-1">Conçu avec ❤️ pour les élèves du primaire</p>
      </footer>

      {/* Tailwind Custom Animations (Injected style for this snippet) */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.5s ease-out forwards;
        }
        .animate-fade-in {
          animation: opacity 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
}

export default Home
