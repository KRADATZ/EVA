import { useState } from 'react';
import { Check, X, Clock, FileText, AlertTriangle, Save } from 'lucide-react';

const students = [
  { id: 1, name: 'Ana María García López', absences: 2, warnings: false },
  { id: 2, name: 'Carlos Hernández Pérez', absences: 5, warnings: true },
  { id: 3, name: 'Diana Rodríguez Martínez', absences: 1, warnings: false },
  { id: 4, name: 'Eduardo Sánchez Torres', absences: 7, warnings: true },
  { id: 5, name: 'Fernanda López González', absences: 0, warnings: false },
  { id: 6, name: 'Gabriel Martínez Ramírez', absences: 3, warnings: false },
  { id: 7, name: 'Isabella Cruz Flores', absences: 6, warnings: true },
  { id: 8, name: 'Jorge Luis Díaz Morales', absences: 1, warnings: false },
  { id: 9, name: 'Karla Jiménez Castro', absences: 4, warnings: false },
  { id: 10, name: 'Luis Alberto Vargas Ortiz', absences: 8, warnings: true },
];

type AttendanceStatus = 'present' | 'absent' | 'late' | 'excused' | null;

export default function AttendancePage() {
  const [attendance, setAttendance] = useState<Record<number, AttendanceStatus>>(
    students.reduce((acc, student) => ({ ...acc, [student.id]: null }), {})
  );

  const handleAttendance = (studentId: number, status: AttendanceStatus) => {
    setAttendance((prev) => ({ ...prev, [studentId]: status }));
  };

  const getButtonClass = (studentId: number, status: AttendanceStatus, baseColor: string) => {
    const isActive = attendance[studentId] === status;
    return `p-2 rounded-lg transition ${
      isActive ? baseColor : 'bg-gray-100 hover:bg-gray-200 text-gray-600'
    }`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Toma de Asistencia</h2>
            <p className="text-gray-500 mt-1">
              Matemáticas III - Grupo 3°A | Fecha: 05 de Abril, 2026
            </p>
          </div>
          <div className="flex gap-3">
            <div className="text-center px-4 py-2 bg-green-50 rounded-lg">
              <p className="text-xs text-gray-500">Presentes</p>
              <p className="text-lg font-bold text-green-600">
                {Object.values(attendance).filter((s) => s === 'present').length}
              </p>
            </div>
            <div className="text-center px-4 py-2 bg-red-50 rounded-lg">
              <p className="text-xs text-gray-500">Faltas</p>
              <p className="text-lg font-bold text-red-600">
                {Object.values(attendance).filter((s) => s === 'absent').length}
              </p>
            </div>
            <div className="text-center px-4 py-2 bg-yellow-50 rounded-lg">
              <p className="text-xs text-gray-500">Retardos</p>
              <p className="text-lg font-bold text-yellow-600">
                {Object.values(attendance).filter((s) => s === 'late').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Attendance Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  #
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Nombre del Alumno
                </th>
                <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Faltas Acum.
                </th>
                <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Estado
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {students.map((student, index) => (
                <tr key={student.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-500">{index + 1}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-900">{student.name}</span>
                      {student.warnings && (
                        <AlertTriangle className="w-4 h-4 text-red-500" title="Alerta de inasistencias" />
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        student.absences > 5
                          ? 'bg-red-100 text-red-800'
                          : student.absences > 3
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {student.absences}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => handleAttendance(student.id, 'present')}
                        className={getButtonClass(student.id, 'present', 'bg-green-500 text-white')}
                        title="Asistencia"
                      >
                        <Check className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleAttendance(student.id, 'absent')}
                        className={getButtonClass(student.id, 'absent', 'bg-red-500 text-white')}
                        title="Falta"
                      >
                        <X className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleAttendance(student.id, 'late')}
                        className={getButtonClass(student.id, 'late', 'bg-yellow-500 text-white')}
                        title="Retardo"
                      >
                        <Clock className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleAttendance(student.id, 'excused')}
                        className={getButtonClass(student.id, 'excused', 'bg-gray-500 text-white')}
                        title="Justificante"
                      >
                        <FileText className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition shadow-md hover:shadow-lg">
          <Save className="w-5 h-5" />
          Guardar Asistencia
        </button>
      </div>
    </div>
  );
}
