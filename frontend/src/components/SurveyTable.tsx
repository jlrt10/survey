import { useNavigate } from 'react-router-dom';

type Props = {
  admin: boolean;
  surveys: any[];
  deleteSurvey?: (id: string) => void;
  results?: (id: string) => void;
};

export default function SurveyTable({
  admin,
  surveys,
  deleteSurvey,
  results,
}: Props) {
  const navigate = useNavigate();

  return (
    <div className="space-y-4">
      {surveys.map((survey) => (
        <div
          className="border p-4 rounded flex justify-between"
          key={survey.id}
        >
          <div>
            <h2 className="font-semibold">{survey.title}</h2>
            <p className="text-gray-500">{survey.description}</p>
          </div>
          <div className="flex justify-end gap-4">
            {admin && (
              <button
                className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700"
                onClick={() => deleteSurvey?.(survey.id)}
              >
                Eliminar
              </button>
            )}
            {admin && (
              <button
                className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700"
                onClick={() => results?.(survey.id)}
              >
                Resultados
              </button>
            )}
            <button
              className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
              onClick={() =>
                navigate(
                  admin ? `/admin/update/${survey.id}` : `/update/${survey.id}`,
                )
              }
            >
              Editar
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
