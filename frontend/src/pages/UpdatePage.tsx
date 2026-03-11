import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../services/axios';
import SurveyBuilder from '../components/SurveyBuilder';
import HeaderTemplate from '../components/HeaderTemplate';
import { useNavigate } from 'react-router-dom';

export default function UpdatePage() {
  const { id } = useParams();
  const [survey, setSurvey] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadSurvey();
  }, []);

  async function loadSurvey() {
    const response = await api.get(`/surveys/${id}`);
    setSurvey(response.data);
  }

  if (!survey)
    return (
      <div className="bg-white p-8 rounded-xl shadow">
        <HeaderTemplate
          title="No hay encuestas para mostrar"
          buttonTitle="Home"
          onClick={() => navigate('/')}
        />
      </div>
    );

  return (
    <div className="bg-white p-8 rounded-xl shadow">
      <HeaderTemplate
        title="Editar Encuesta"
        buttonTitle="Atras"
        onClick={() => navigate('/admin')}
      />
      <div className="my-6">
        <hr />
      </div>
      <SurveyBuilder initialData={survey} />
    </div>
  );
}
