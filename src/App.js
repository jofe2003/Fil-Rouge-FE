import { PlanifierEnPatient } from './pages/planifier-en-patient/index.js';
import { GlobalContainerStyle } from './global-styles.js';
import { Teste } from './components/Teste/index.js';
import { MonAgenda } from './pages/mon-agenda/index.js';
import { LesAgendas } from './pages/les-agendas/index.js';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header/index.js';

function App() {
  return (
    <Router>
      <Header />
      <div>
        <Routes>
          <Route path="/" element={<PlanifierEnPatient />} />
          <Route path="/mon-agenda" element={<MonAgenda />} />
          <Route path="/les-agendas" element={<LesAgendas />} />
      </Routes>
      </div>
    </Router>
  );
}

export default App;
