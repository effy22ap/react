import { DataTable } from './components/DataTable';
import type { Estudiante } from './types/types';
import { calcularDiferenciaDias } from './utils/dateUtils';

const estudiantesFalsos: Estudiante[] = [
    { id: 1, nombre: "Lilith Smith", email: "lilith@ejemplo.com" },
    { id: 2, nombre: "Carlos Pérez", email: "carlos@ejemplo.com" }
];

const columnasConfig: { key: keyof Estudiante; header: string }[] = [
    { key: 'id', header: 'ID Estudiante' },
    { key: 'nombre', header: 'Nombre Completo' },
    { key: 'email', header: 'Correo Electrónico' }
];

export default function App() {
  const fechaInicio = new Date("2026-01-01");
    const fechaFin = new Date();
    const diasTranscurridos = calcularDiferenciaDias(fechaInicio, fechaFin);

    return (
        <div>
            <h2>Panel de Control del Alumnado</h2>

            <div>
                📅 <strong>Control de Días:</strong> Han pasado <strong>{diasTranscurridos} días</strong> desde el inicio del año académico.
            </div>
            <DataTable data={estudiantesFalsos} columns={columnasConfig} />
        </div>
    );
}