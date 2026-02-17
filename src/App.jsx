import { BrowserRouter, Route, Routes } from 'react-router-dom';
import EvaluationCE1 from './pages/eva/EvaluationCE1';
import EvaluationCM2 from './pages/eva/EvaluationCM2';
import EvaluationCE2 from './pages/eva/EvaluationCE2';
import ComputerQuizCE2 from './pages/eva/ComputerQuizCE2';
import { ConfirmProvider } from './hooks/ConfirmProvider';
import EvaluationCM1 from './pages/eva/EvaluationCM1';

export default function App() {
 return (
  <ConfirmProvider>
    <BrowserRouter>
      <Routes>
        {/* Define your routes here */}
        <Route path="/" element={<EvaluationCM2 />} />
        <Route path="/ce1" element={<EvaluationCE1 />} />
        <Route path="/cm1" element={<EvaluationCM1 />} />
        <Route path="/ce2" element={<EvaluationCE2 />} />
        <Route path="/Qce2" element={<ComputerQuizCE2 />} />
      </Routes>
    </BrowserRouter>
  </ConfirmProvider>
 )
}