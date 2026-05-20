import { differenceInDays } from "date-fns";

export function calcularDiferenciaDias(inicio: Date, fin: Date): number {
    if (!(inicio instanceof Date) || !(fin instanceof Date)) {
        throw new Error("Ambos argumentos deben ser objetos Date válidos");
    }

    if (isNaN(inicio.getTime()) || isNaN(fin.getTime())) {
        throw new Error("Valor de fecha inválido");
    }

    return differenceInDays(fin, inicio);
}