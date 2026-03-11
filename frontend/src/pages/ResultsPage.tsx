import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../services/axios';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { useNavigate } from 'react-router-dom';

import { Pie } from 'react-chartjs-2';
import HeaderTemplate from '../components/HeaderTemplate';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function SurveyResultsPage() {
  const { id } = useParams();
  const [results, setResults] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadResults();
  }, []);

  async function loadResults() {
    const res = await api.get(`/surveys/${id}/results`);
    setResults(res.data);
  }

  return (
    <div className="bg-white p-8 rounded-xl shadow">
      <HeaderTemplate
        title="Resultados Encuestas"
        buttonTitle="Atras"
        onClick={() => navigate('/admin')}
      />
      <div className="my-6">
        <hr />
      </div>
      {results.map((question, index) => {
        const colors = ['#FC5A8D', '#49678D', '#898176'];
        const data = {
          labels: question.options.map((option: any) => option.option),
          datasets: [
            {
              data: question.options.map((option: any) => option.count),
              backgroundColor: colors.slice(0, question.options.length),
              borderColor: '#ffffff',
              borderWidth: 2,
              hoverOffset: 10,
            },
          ],
        };

        return (
          <div key={index} className="bg-white p-6 rounded shadow">
            <h2 className="font-semibold mb-4">{question.question}</h2>
            <div
              style={{ width: '100%', maxWidth: '500px', height: '350px' }}
              className="mx-auto"
            >
              <Pie
                data={data}
                options={{
                  plugins: {
                    legend: {
                      position: 'bottom',
                      labels: {
                        font: { size: 14 },
                        color: '#374151',
                      },
                    },
                    tooltip: {
                      enabled: true,
                      callbacks: {
                        label: (context) => {
                          const count = context.raw;
                          const total = context.dataset.data.reduce(
                            (a, b) => a + b,
                            0,
                          );
                          const percent = ((count / total) * 100).toFixed(1);
                          return `${context.label}: ${count} (${percent}%)`;
                        },
                      },
                    },
                  },
                  responsive: true,
                  maintainAspectRatio: false,
                  animation: { animateRotate: true, animateScale: true },
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
