import HeaderTemplate from '../components/HeaderTemplate';
import SurveyBuilder from '../components/SurveyBuilder';
import { useNavigate } from 'react-router-dom';

export default function AdminPage() {
  const navigate = useNavigate();
  const survey = {
    title: '',
    description: '',
    questions: [],
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow">
      <HeaderTemplate
        title="Crear Encuestas"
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
