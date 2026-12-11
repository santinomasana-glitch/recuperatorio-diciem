export const juegos = [
  { id: "1", titulo: "Minecraft", genero: "Sandbox", anio: 2011, puntaje: 9.2, disponible: true, icono: "🧱" },
  { id: "2", titulo: "Tetris", genero: "Puzzle", anio: 1984, puntaje: 8.8, disponible: true, icono: "🟦" },
  { id: "3", titulo: "Hollow Knight", genero: "Plataformas", anio: 2017, puntaje: 9.0, disponible: true, icono: "🦋" },
  { id: "4", titulo: "Celeste", genero: "Plataformas", anio: 2018, puntaje: 8.9, disponible: false, icono: "🍓" },
  { id: "5", titulo: "Stardew Valley", genero: "Simulación", anio: 2016, puntaje: 9.1, disponible: true, icono: "🌾" },
  { id: "6", titulo: "Among Us", genero: "Multijugador", anio: 2018, puntaje: 7.4, disponible: true, icono: "🚀" },
  { id: "7", titulo: "Rocket League", genero: "Deportes", anio: 2015, puntaje: 8.2, disponible: false, icono: "⚽" },
  { id: "8", titulo: "FIFA 23", genero: "Deportes", anio: 2022, puntaje: 6.9, disponible: true, icono: "🏆" },
  { id: "9", titulo: "Portal 2", genero: "Puzzle", anio: 2011, puntaje: 9.5, disponible: true, icono: "🌀" },
  { id: "10", titulo: "Hades", genero: "Acción", anio: 2020, puntaje: 9.3, disponible: false, icono: "🔥" },
  { id: "11", titulo: "Elden Ring", genero: "Acción", anio: 2022, puntaje: 9.4, disponible: true, icono: "🗡️" },
  { id: "12", titulo: "Terraria", genero: "Sandbox", anio: 2011, puntaje: 8.6, disponible: true, icono: "🌳" }
];
/*
export function buscarPorTitulo(juegos, texto) {
  const textoMinuscula = texto.toLowerCase();
  return juegos.filter((juego) =>
    juego.titulo.toLowerCase().includes(textoMinuscula)
  );
}

export function filtrarPorGenero(juegos, genero) {
  if (genero === "Todos") {
    return [...juegos];
  }
  return juegos.filter((juego) => juego.genero === genero);
}

export function buscarPorId(juegos, id) {
  return juegos.find((juego) => juego.id === id);
}

export function noHayDisponibles(juegos) {
  return juegos.some((juego) => !juego.disponible);
}

export function todosConPuntajeMinimo(juegos, minimo) {
  return juegos.every((juego) => juego.puntaje >= minimo);
}

export function obtenerGeneros(juegos) {
  const generos = [];
  for (const juego of juegos) {
    if (!generos.includes(juego.genero)) {
      generos.push(juego.genero);
    }
  }
  return generos;
}

export function formatearJuego({ titulo, anio }) {
  return `${titulo} (${anio})`;
}

console.log("Buscar 'RING':", buscarPorTitulo(juegosCongelados, "RING"));
console.log("Filtrar 'Puzzle':", filtrarPorGenero(juegosCongelados, "Puzzle"));
console.log("Buscar ID '4':", buscarPorId(juegosCongelados, "4"));
console.log("¿Hay no disponibles?:", noiHayDisponibles(juegosCongelados));
console.log("¿Todos >= 8?:", todosConPuntajeMinimo(juegosCongelados, 8));
console.log("Géneros:", obtenerGeneros(juegosCongelados));
console.log("Formatear primero:", formatearJuego(juegosCongelados[0]));
*/
