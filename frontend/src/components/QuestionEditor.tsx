import type { Question } from '../models/survey';
import OptionEditor from './OptionEditor';

interface Props {
  question: Question;
  update: (question: Question) => void;
}

export default function QuestionEditor({ question, update }: Props) {
  function addOption() {
    const options = [...question.options];
    options.push({ text: '' });
    update({ ...question, options });
  }

  return (
    <div className="border rounded-lg p-4 mb-4 bg-gray-50">
      <input
        className="border p-2 rounded w-full mb-3"
        placeholder="Pregunta"
        value={question.title}
        onChange={(e) => update({ ...question, title: e.target.value })}
      />
      <h4 className="font-semibold mb-2">Opciones</h4>
      {question.options.map((o, index) => (
        <OptionEditor
          key={index}
          option={o}
          update={(newOption) => {
            const options = [...question.options];
            options[index] = newOption;
            update({ ...question, options });
          }}
        />
      ))}
      <button
        onClick={addOption}
        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
      >
        Agregar opción
      </button>
    </div>
  );
}
