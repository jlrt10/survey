import { useEffect, useState } from 'react';
import { api } from '../services/axios';
import { useNavigate } from 'react-router-dom';
import AdminMenu from '../components/AdminMenu';
import HeaderTemplate from '../components/HeaderTemplate';
import SurveyTable from '../components/SurveyTable';

export default function AdminPage() {
  const [surveys, setSurveys] = useState<any[]>([]);
  const navigate = useNavigate();
  const menu = [
    { title: 'Crear Encuesta', onClick: () => navigate('/admin/create') },
    //{ title: 'Editar Encuesta', onClick: () => navigate('/admin/update') },
    //{ title: 'Eliminar Encuesta', onClick: () => navigate('/admin/delete') },
    //{title: 'Consultar Resultados', onClick: () => navigate('/admin/results')}
  ];

  useEffect(() => {
    loadSurveys();
  }, []);

  async function loadSurveys() {
    const res = await api.get('/surveys');
    setSurveys(res.data);
  }

  async function deleteSurvey(id: string) {
    try {
      const confirmDelete = window.confirm(
        '¿Esta seguro que desea eliminar la encuesta?',
      );
      if (!confirmDelete) return;
      await api.delete(`/surveys/${id}`);
      alert('Encuesta eliminada');
      loadSurveys();
    } catch (error) {
      console.error('[ERROR]: ' + error);
      alert('Error eliminando encuesta');
    }
  }

  function loadResults(id: string) {
    navigate(`/admin/results/${id}`);
  }

  return (
    <div className="bg-white p-8 rounded-xl shadow">
      <HeaderTemplate
        title="Gestion Encuestas"
        buttonTitle="Home"
        onClick={() => navigate('/')}
      />
      <div className="my-6">
        <hr />
      </div>
      <AdminMenu rows={menu} />
      <div className="my-6">
        <hr />
      </div>
      {!surveys?.length ? (
        'No hay encuestas para mostrar'
      ) : (
        <SurveyTable
          admin={true}
          surveys={surveys}
          deleteSurvey={deleteSurvey}
          results={loadResults}
        />
      )}
    </div>
  );
}
