import { useState } from 'react';
import { Save, Send } from 'lucide-react';

const initialStudents = [
  { id: 1, name: 'Ana María García López', p1: 8.5, p2: 7.8, p3: 9.0 },
  { id: 2, name: 'Carlos Hernández Pérez', p1: 6.0, p2: 5.5, p3: 6.2 },
  { id: 3, name: 'Diana Rodríguez Martínez', p1: 9.2, p2: 9.5, p3: 9.8 },
  { id: 4, name: 'Eduardo Sánchez Torres', p1: 5.0, p2: 5.8, p3: 5.5 },
  { id: 5, name: 'Fernanda López González', p1: 8.8, p2: 9.0, p3: 8.5 },
  { id: 6, name: 'Gabriel Martínez Ramírez', p1: 7.5, p2: 7.8, p3: 8.0 },
  { id: 7, name: 'Isabella Cruz Flores', p1: 6.5, p2: 6.0, p3: 6.8 },
  { id: 8, name: 'Jorge Luis Díaz Morales', p1: 9.0, p2: 8.8, p3: 9.2 },
  { id: 9, name: 'Karla Jiménez Castro', p1: 7.0, p2: 7.5, p3: 7.8 },
  { id: 10, name: 'Luis Alberto Vargas Ortiz', p1: 5.5, p2: 5.2, p3: 5.0 },
];

export default function GradesPage() {
  const [students, setStudents] = useState(initialStudents);

  const calculateAverage = (p1: number, p2: number, p3: number) => {
    return ((p1 + p2 + p3) / 3).toFixed(1);
  };

  const handleGradeChange = (studentId: number, period: 'p1' | 'p2' | 'p3', value: string) => {
    const numValue = parseFloat(value);
    if (isNaN(numValue) || numValue < 0 || numValue > 10) return;

    setStudents((prev) =>
      prev.map((student) =>
        student.id === studentId ? { ...student, [period]: numValue } : student
      )
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Captura de Calificaciones</h2>
            <p className="text-gray-500 mt-1">
              Matemáticas III - Grupo 3°A | Ciclo Escolar 2025-2026
            </p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold px-6 py-2.5 rounded-lg transition">
              <Save className="w-4 h-4" />
              Guardar Borrador
            </button>
            <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2.5 rounded-lg transition shadow-md">
              <Send className="w-4 h-4" />
              Publicar Calificaciones
            </button>
          </div>
        </div>
      </div>

      {/* Grades Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider sticky left-0 bg-gray-50">
                  Nombre del Alumno
                </th>
                <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Parcial 1
                </th>
                <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Parcial 2
                </th>
                <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Parcial 3
                </th>
                <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider bg-blue-50">
                  Promedio Final
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {students.map((student) => {
                const average = parseFloat(calculateAverage(student.p1, student.p2, student.p3));
                const isFailing = average < 6.0;

                return (
                  <tr key={student.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900 sticky left-0 bg-white">
                      {student.name}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <input
                        type="number"
                        min="0"
                        max="10"
                        step="0.1"
                        value={student.p1}
                        onChange={(e) => handleGradeChange(student.id, 'p1', e.target.value)}
                        className="w-20 px-3 py-2 text-center border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                      />
                    </td>
                    <td className="px-6 py-4 text-center">
                      <input
                        type="number"
                        min="0"
                        max="10"
                        step="0.1"
                        value={student.p2}
                        onChange={(e) => handleGradeChange(student.id, 'p2', e.target.value)}
                        className="w-20 px-3 py-2 text-center border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                      />
                    </td>
                    <td className="px-6 py-4 text-center">
                      <input
                        type="number"
                        min="0"
                        max="10"
                        step="0.1"
                        value={student.p3}
                        onChange={(e) => handleGradeChange(student.id, 'p3', e.target.value)}
                        className="w-20 px-3 py-2 text-center border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                      />
                    </td>
                    <td className="px-6 py-4 text-center bg-blue-50">
                      <span
                        className={`inline-flex items-center justify-center w-20 px-3 py-2 font-bold rounded-lg ${
                          isFailing
                            ? 'bg-red-100 text-red-700 border-2 border-red-300'
                            : 'bg-green-100 text-green-700'
                        }`}
                      >
                        {average.toFixed(1)}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Legend */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <p className="text-sm text-yellow-800">
          <span className="font-semibold">Nota:</span> Los promedios menores a 6.0 se resaltan en rojo automáticamente.
          Recuerda guardar los cambios antes de cerrar esta ventana.
        </p>
      </div>
    </div>
  );
}
