import { useEffect, useState } from 'react';
import { api } from '../services/axios';
import { useNavigate } from 'react-router-dom';
import HeaderTemplate from '../components/HeaderTemplate';
import SurveyTable from '../components/SurveyTable';

export default function UserSurveyPage() {
  const [surveys, setSurveys] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadSurveys();
  }, []);

  async function loadSurveys() {
    const res = await api.get('/surveys');
    setSurveys(res.data);
  }

  return (
    <div className="bg-white p-8 rounded-xl shadow">
      <HeaderTemplate
        title="Encuestas"
        buttonTitle="Admin"
        onClick={() => navigate('/admin')}
      />
      <div className="my-6">
        <hr />
      </div>
      {!surveys?.length ? (
        <h2 className="text-2xl font-bold">No hay encuestas para mostrar</h2>
      ) : (
        <SurveyTable admin={false} surveys={surveys} />
      )}
    </div>
  );
}
