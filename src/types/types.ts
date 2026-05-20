export interface Estudiante {
    readonly id: number;
    nombre: string;
    email: string;
}

export interface Asignatura {
    readonly id: string;
    nombre: string;
    creditos: number;
}

// Union Discriminada

export interface MatriculaActiva {
    tipo:"ACTIVA";
    asignaturas: string[];
}
export interface MatriculaSuspendida{
    tipo:"SUSPENDIDA";
    motivo: string;
}
export interface MatriculaFinalizada {
    tipo: "FINALIZADA";
    notaMedia: number;
}

export type EstadoMatricula = MatriculaActiva | MatriculaSuspendida | MatriculaFinalizada;

