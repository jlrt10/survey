import { BrowserRouter, Routes, Route } from 'react-router-dom';
import UserSurveyPage from './pages/UserSurveyPage';
import AdminPage from './pages/AdminPage';
import CreatePage from './pages/CreatePage';
import UpdatePage from './pages/UpdatePage';
import FillPage from './pages/FillPage';
import ResultsPage from './pages/ResultsPage';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100">
        <header className="bg-white shadow p-4">
          <h1 className="text-2xl font-bold text-gray-800">
            Portal de Encuestas
          </h1>
        </header>
        <main className="max-w-4xl mx-auto p-6">
          <Routes>
            <Route path="/" element={<UserSurveyPage />} />
            <Route path="/update/:id" element={<FillPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/admin/create" element={<CreatePage />} />
            <Route path="/admin/update/:id" element={<UpdatePage />} />
            <Route path="/admin/results/:id" element={<ResultsPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
