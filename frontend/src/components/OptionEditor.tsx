import type { Option } from '../models/survey';

interface Props {
  option: Option;
  update: (option: Option) => void;
}

export default function OptionEditor({ option, update }: Props) {
  return (
    <div>
      <input
        className="border p-2 rounded w-full mb-2"
        placeholder="Opción"
        value={option.text}
        onChange={(e) => update({ text: e.target.value })}
      />
    </div>
  );
}
