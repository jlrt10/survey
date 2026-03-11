import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../services/axios';
import HeaderTemplate from '../components/HeaderTemplate';

export default function TakeSurveyPage() {
  const { id } = useParams();
  const [survey, setSurvey] = useState<any>(null);
  const [answers, setAnswers] = useState<any>({});
  const navigate = useNavigate();

  useEffect(() => {
    loadSurvey();
  }, []);

  async function loadSurvey() {
    const res = await api.get(`/surveys/${id}`);
    setSurvey(res.data);
  }

  function selectOption(questionId: string, optionId: string) {
    setAnswers({
      ...answers,
      [questionId]: optionId,
    });
  }

  async function submitSurvey() {
    const payload = {
      surveyId: id,
      answers: Object.keys(answers).map((question) => ({
        questionId: question,
        optionId: answers[question],
      })),
    };
    await api.post('/surveys/response', payload);
    alert('Encuesta completada');
    navigate('/');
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
        title={survey.title}
        buttonTitle="Atras"
        onClick={() => navigate('/admin')}
      />
      <p className="text-gray-500 mb-6">{survey.description}</p>
      <div className="my-6">
        <hr />
      </div>
      {survey.questions.map((question: any) => (
        <div key={question.id} className="mb-6">
          <h3 className="font-semibold mb-2">{question.title}</h3>
          {/* Campo de texto */}
          {/*question.options.length === 1 && (
            <input
              type="text"
              className="border rounded-lg p-2 w-full"
              placeholder="Escribe tu respuesta"
              onChange={(e) => selectOption(question.id, e.target.value)}
            />
          )*/}
          {/* Radio o Checkbox*/}
          {question.options.length > 1 &&
            question.options.map((option: any) => (
              <label key={option.id} className="block">
                <input
                  type={question.options.length === 2 ? 'radio' : 'checkbox'}
                  name={question.id}
                  value={option.id}
                  onChange={() => selectOption(question.id, option.id)}
                />
                <span className="ml-2">{option.text}</span>
              </label>
            ))}
        </div>
      ))}
      <button
        className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
        onClick={submitSurvey}
      >
        Enviar encuesta
      </button>
    </div>
  );
}
