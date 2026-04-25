import { useState } from 'react';
import { User, AlertTriangle, CheckCircle, FileText } from 'lucide-react';

const academicHistory = [
  { subject: 'Matemáticas III', p1: 7.5, p2: 6.8, p3: 7.2, final: 7.2, status: 'normal' },
  { subject: 'Física II', p1: 5.5, p2: 5.8, p3: 5.2, final: 5.5, status: 'risk' },
  { subject: 'Química II', p1: 8.0, p2: 7.5, p3: 8.2, final: 7.9, status: 'normal' },
  { subject: 'Inglés III', p1: 6.0, p2: 6.5, p3: 6.8, final: 6.4, status: 'normal' },
  { subject: 'Historia de México', p1: 8.5, p2: 8.8, p3: 9.0, final: 8.8, status: 'normal' },
  { subject: 'Educación Física', p1: 9.0, p2: 9.2, p3: 9.5, final: 9.2, status: 'normal' },
];

const interventions = [
  {
    id: 1,
    date: '2026-03-28',
    type: 'Asesoría académica',
    description: 'Se brindó tutoría en Física. El alumno mostró avances en comprensión de cinemática.',
    responsible: 'Prof. Roberto Gómez',
  },
  {
    id: 2,
    date: '2026-03-15',
    type: 'Reunión con padres',
    description: 'Se citó a los padres para discutir el bajo rendimiento en Física. Se acordó plan de acción.',
    responsible: 'Coord. Juan Pérez',
  },
  {
    id: 3,
    date: '2026-03-01',
    type: 'Alerta temprana',
    description: 'Sistema detectó riesgo por acumulación de 5 faltas en el mes de febrero.',
    responsible: 'Sistema Automático',
  },
];

export default function StudentProfilePage() {
  const [activeTab, setActiveTab] = useState<'academic' | 'interventions'>('academic');

  const attendancePercentage = 82;
  const riskLevel = 'medium';

  return (
    <div className="space-y-6">
      {/* Student Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-shrink-0">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
              <User className="w-12 h-12 text-white" />
            </div>
          </div>
          <div className="flex-1">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Carlos Hernández Pérez</h2>
                <div className="mt-2 space-y-1">
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Matrícula:</span> 20230345
                  </p>
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Grupo:</span> 3°A
                  </p>
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Tutor:</span> Prof. María Sánchez
                  </p>
                </div>
              </div>
              <div>
                <span
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-sm ${
                    riskLevel === 'high'
                      ? 'bg-red-100 text-red-800 border-2 border-red-300'
                      : riskLevel === 'medium'
                      ? 'bg-yellow-100 text-yellow-800 border-2 border-yellow-300'
                      : 'bg-green-100 text-green-800 border-2 border-green-300'
                  }`}
                >
                  {riskLevel === 'high' ? (
                    <AlertTriangle className="w-5 h-5" />
                  ) : riskLevel === 'medium' ? (
                    <AlertTriangle className="w-5 h-5" />
                  ) : (
                    <CheckCircle className="w-5 h-5" />
                  )}
                  {riskLevel === 'high'
                    ? 'Riesgo Alto'
                    : riskLevel === 'medium'
                    ? 'Riesgo Medio'
                    : 'Normal'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="border-b border-gray-200">
          <div className="flex">
            <button
              onClick={() => setActiveTab('academic')}
              className={`flex-1 px-6 py-4 text-sm font-medium transition ${
                activeTab === 'academic'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Historial Académico
            </button>
            <button
              onClick={() => setActiveTab('interventions')}
              className={`flex-1 px-6 py-4 text-sm font-medium transition ${
                activeTab === 'interventions'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Bitácora de Intervenciones
            </button>
          </div>
        </div>

        <div className="p-6">
          {activeTab === 'academic' ? (
            <div className="space-y-6">
              {/* Attendance Gauge */}
              <div className="flex items-center justify-center">
                <div className="relative w-48 h-48">
                  <svg className="w-48 h-48 transform -rotate-90">
                    <circle
                      cx="96"
                      cy="96"
                      r="80"
                      stroke="#e5e7eb"
                      strokeWidth="12"
                      fill="none"
                    />
                    <circle
                      cx="96"
                      cy="96"
                      r="80"
                      stroke={
                        attendancePercentage >= 85
                          ? '#10b981'
                          : attendancePercentage >= 70
                          ? '#f59e0b'
                          : '#ef4444'
                      }
                      strokeWidth="12"
                      fill="none"
                      strokeDasharray={`${(attendancePercentage / 100) * 502.4} 502.4`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-4xl font-bold text-gray-800">
                      {attendancePercentage}%
                    </span>
                    <span className="text-sm text-gray-500">Asistencia</span>
                  </div>
                </div>
              </div>

              {/* Academic Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Materia
                      </th>
                      <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">
                        P1
                      </th>
                      <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">
                        P2
                      </th>
                      <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">
                        P3
                      </th>
                      <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">
                        Final
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {academicHistory.map((record, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">
                          {record.subject}
                        </td>
                        <td className="px-6 py-4 text-center text-sm text-gray-700">
                          {record.p1.toFixed(1)}
                        </td>
                        <td className="px-6 py-4 text-center text-sm text-gray-700">
                          {record.p2.toFixed(1)}
                        </td>
                        <td className="px-6 py-4 text-center text-sm text-gray-700">
                          {record.p3.toFixed(1)}
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span
                            className={`inline-flex px-3 py-1 font-semibold rounded-lg ${
                              record.status === 'risk'
                                ? 'bg-red-100 text-red-700'
                                : 'bg-green-100 text-green-700'
                            }`}
                          >
                            {record.final.toFixed(1)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {interventions.map((intervention) => (
                <div
                  key={intervention.id}
                  className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <FileText className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-gray-800">{intervention.type}</h4>
                        <span className="text-sm text-gray-500">{intervention.date}</span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{intervention.description}</p>
                      <p className="text-xs text-gray-500">
                        Responsable: {intervention.responsible}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
