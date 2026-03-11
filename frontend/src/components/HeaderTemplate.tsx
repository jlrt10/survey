type Props = {
  title: string;
  buttonTitle: string;
  onClick: () => void;
};

export default function HeaderTemplate({ title, buttonTitle, onClick }: Props) {
  return (
    <div className="flex items-center justify-between">
      <h2 className="text-2xl font-bold">{title}</h2>
      <button
        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        onClick={onClick}
      >
        {buttonTitle}
      </button>
    </div>
  );
}
