import type { EstadoMatricula } from "../types/types"; 

export function generarReporte(estado: EstadoMatricula): string {
    switch (estado.tipo) {
        case "ACTIVA":
            return `Cursando: ${estado.asignaturas.join(", ")}`;
        case "SUSPENDIDA":
            return `Suspendida por: ${estado.motivo}`;
        case "FINALIZADA":
            return `Nota Media: ${estado.notaMedia}`;
        default: {
            const _check: never = estado;
           return _check;
        }
    }
}