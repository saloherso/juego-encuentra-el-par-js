// Selecciones del DOM
const tablero = document.getElementById("tablero");
const intentosTexto = document.getElementById("intentos");
const mensajeEl = document.getElementById("mensaje");
const reiniciarBtn = document.getElementById("reiniciar");

// Símbolos
const simbolos = ["🍎", "🍌", "🍇", "🍓", "🍍", "🥑", "🍒", "🍑"];

// Estado del juego
let primeraCarta = null;
let segundaCarta = null;
let bloqueo = false;
let intentos = 0;
let paresEncontrados = 0;

function iniciarJuego() {
  // reset visual y estado
  tablero.innerHTML = "";
  intentos = 0;
  paresEncontrados = 0;
  primeraCarta = null;
  segundaCarta = null;
  bloqueo = false;
  intentosTexto.textContent = intentos;
  mensajeEl.textContent = "";

  // duplicar y barajar
  const cartas = [...simbolos, ...simbolos].sort(() => Math.random() - 0.5);

  // crear cartas
  cartas.forEach((simbolo) => {
    const carta = document.createElement("div");
    carta.classList.add("carta");
    carta.innerHTML = `
      <div class="cara frente">${simbolo}</div>
      <div class="cara dorso">❓</div>
    `;
    carta.addEventListener("click", () => voltearCarta(carta, simbolo));
    tablero.appendChild(carta);
  });

  console.log("Juego iniciado — cartas creadas:", cartas.length);
}

function voltearCarta(carta, simbolo) {
  // proteger contra clics si estamos "bloqueados" o la carta ya está volteada
  if (bloqueo || carta.classList.contains("volteada")) return;

  carta.classList.add("volteada");

  if (!primeraCarta) {
    primeraCarta = { carta, simbolo };
    return;
  }

  // segunda carta seleccionada
  segundaCarta = { carta, simbolo };
  bloqueo = true;           // bloquear nuevos clics hasta resolver
  intentos++;
  intentosTexto.textContent = intentos;

  // comparar
  if (primeraCarta.simbolo === segundaCarta.simbolo) {
    paresEncontrados++;
    // mantenerlas descubiertas (podrías agregar clase 'encontrada' si quieres)
    console.log("Pareja encontrada:", simbolo, "pares:", paresEncontrados);
    resetSeleccion();

     if (paresEncontrados === simbolos.length) {
      mensajeEl.textContent = `🎉 ¡Ganaste en ${intentos} intentos!`;
    }
    
  } else {
    // no coinciden — dar tiempo para ver y luego volver a ocultar
    setTimeout(() => {
      primeraCarta.carta.classList.remove("volteada");
      segundaCarta.carta.classList.remove("volteada");
      resetSeleccion();
    }, 1000);
  }
}

// --- CORRECCIÓN CRÍTICA: asignación correcta para resetear el estado ---
function resetSeleccion() {
  // asignamos de forma correcta los valores para que bloqueo vuelva a false
  [primeraCarta, segundaCarta, bloqueo] = [null, null, false];
}

// conectar botón reiniciar
reiniciarBtn.addEventListener("click", iniciarJuego);

// iniciar automáticamente al cargar
iniciarJuego();

