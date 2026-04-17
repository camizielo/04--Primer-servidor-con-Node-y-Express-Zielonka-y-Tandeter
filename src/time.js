export function obtenerHora() {
  const ahora = new Date()

  return `${String(ahora.getHours()).padStart(2, "0")}:${String(ahora.getMinutes()).padStart(2, "0")}:${String(ahora.getSeconds()).padStart(2, "0")}`
}

export function obtenerFechaCompleta() {
  const ahora = new Date()

  const dias = ["domingo","lunes","martes","miércoles","jueves","viernes","sábado"]
  const meses = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"]

  return `${dias[ahora.getDay()]} ${ahora.getDate()} de ${meses[ahora.getMonth()]} de ${ahora.getFullYear()}, ${obtenerHora()}`
}