import { useState } from 'react';
import type { Survey, Question } from '../models/survey';
import QuestionEditor from './QuestionEditor';
import { api } from '../services/axios';
import { useNavigate } from 'react-router-dom';

type Props = {
  initialData: {
    title: string;
    description: string;
    questions: Question[];
  };
};

export default function SurveyBuilder({ initialData }: Props) {
  const [survey, setSurvey] = useState<Survey>(
    initialData || {
      title: '',
      description: '',
      questions: [],
    },
  );
  const navigate = useNavigate();

  function addQuestion() {
    const newQuestion: Question = {
      title: '',
      type: 'multiple',
      options: [],
    };

    setSurvey({
      ...survey,
      questions: [...survey.questions, newQuestion],
    });
  }

  async function saveSurvey() {
    try {
      if (survey.id) {
        await api.put(`/surveys/${survey.id}`, survey);
        alert('Encuesta actualizada');
        navigate('/');
      } else {
        await api.post('/surveys', {
          title: survey.title,
          description: survey.description,
          status: 'active',
          questions: survey.questions,
        });
        alert('Encuesta creada');
        navigate('/');
      }
    } catch (error) {
      console.error('[ERROR]: ' + error);
      alert('Error creando encuesta');
    }
  }

  return (
    <div>
      <input
        className="border rounded-lg p-3 w-full mb-4"
        placeholder="Nombre encuesta"
        value={survey.title}
        onChange={(e) => setSurvey({ ...survey, title: e.target.value })}
      />
      <textarea
        className="border rounded-lg p-3 w-full mb-6"
        placeholder="Descripción"
        value={survey.description}
        onChange={(e) => setSurvey({ ...survey, description: e.target.value })}
      />
      <hr />
      <br />
      <h2 className="font-semibold mb-2">Preguntas</h2>
      {survey.questions.map((q, index) => (
        <QuestionEditor
          key={index}
          question={q}
          update={(newQ) => {
            const questions = [...survey.questions];
            questions[index] = newQ;
            setSurvey({ ...survey, questions });
          }}
        />
      ))}
      <div className="flex gap-4">
        <button
          className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          onClick={addQuestion}
        >
          Agregar pregunta
        </button>
        <button
          className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
          onClick={saveSurvey}
        >
          Guardar encuesta
        </button>
      </div>
    </div>
  );
}
