// Días en formato abreviado usado en el dataset: L=Lunes, M=Martes,
// X=Miércoles, J=Jueves, V=Viernes, S=Sábado, D=Domingo.
// Se mapean a Date.getDay() (0=Domingo ... 6=Sábado).
const DIA_A_NUMERO: Record<string, number> = {
  D: 0,
  L: 1,
  M: 2,
  X: 3,
  J: 4,
  V: 5,
  S: 6,
};

function parseDiaHora(horario: string) {
  const [dias, horas] = horario.split(" ");
  return { dias, horas };
}

function diaEnRango(diaActual: number, rango: string): boolean {
  const [inicio, fin] = rango.split("-");
  const desde = DIA_A_NUMERO[inicio];
  const hasta = DIA_A_NUMERO[fin];
  if (desde === undefined || hasta === undefined) return false;
  if (desde <= hasta) {
    return diaActual >= desde && diaActual <= hasta;
  }
  // rango que cruza la semana (ej. S-L)
  return diaActual >= desde || diaActual <= hasta;
}

function horaAMinutos(hora: string): number | null {
  const match = hora.trim().match(/^(\d{1,2})(am|pm)$/i);
  if (!match) return null;
  let h = parseInt(match[1], 10);
  const periodo = match[2].toLowerCase();
  if (periodo === "pm" && h !== 12) h += 12;
  if (periodo === "am" && h === 12) h = 0;
  return h * 60;
}

/** Indica si un centro está abierto ahora mismo, según su horario en
 * formato "L-V 8am-5pm" y la hora local del navegador. */
export function isOpenNow(horario: string, now: Date = new Date()): boolean {
  const { dias, horas } = parseDiaHora(horario);
  if (!dias || !horas) return false;

  if (!diaEnRango(now.getDay(), dias)) return false;

  const [horaInicio, horaFin] = horas.split("-");
  const minutosInicio = horaAMinutos(horaInicio);
  const minutosFin = horaAMinutos(horaFin);
  if (minutosInicio === null || minutosFin === null) return false;

  const minutosAhora = now.getHours() * 60 + now.getMinutes();
  return minutosAhora >= minutosInicio && minutosAhora <= minutosFin;
}
