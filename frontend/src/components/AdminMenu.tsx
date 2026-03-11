type Props = {
  rows: any[];
};

export default function AdminMenu({ rows }: Props) {
  return (
    <div className="space-y-4">
      {rows.map((row) => (
        <div className="flex justify-between">
          <div>
            <h2 className="font-semibold">{row.title}</h2>
          </div>
          <button
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
            onClick={row.onClick}
          >
            Ir
          </button>
        </div>
      ))}
    </div>
  );
}
