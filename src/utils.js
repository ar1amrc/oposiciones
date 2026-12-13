const total = 540;

function randomNumber(excludeId) {
  let next = Math.floor(Math.random() * total) + 1;
  if (total > 1 && Number.isInteger(excludeId)) {
    while (next === excludeId) {
      next = Math.floor(Math.random() * total) + 1;
    }
  }
  return next;
}

function sanitizePreguntaId(value) {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed >= 1 && parsed <= total ? parsed : 1;
}

function getNextPreguntaId(currentId, isRandom) {
  const safeId = sanitizePreguntaId(currentId);
  if (isRandom) {
    return randomNumber(safeId);
  }
  return safeId >= total ? 1 : safeId + 1;
}

const random_text = (items) => items[Math.floor(Math.random() * items.length)];

const goodText = [
  "¡Muy bien! 👍",
  "¡Genial! 👌",
  "¡Excelente! 👏",
  "¡Sigue así! 😁",
  "¡Crack! 🤓",
  "¡Wow! ✌️",
  "¡Eres leyenda viva! 👑",
  "¡Eres lo puto mejor! ✨",
];

const badText = [
  "¡Mal! ❌",
  "¡No es correcto! 🚫",
  "¡Intenta otra vez! ⛔",
  "Sigue así si quieres suspender",
  "Pff... la otra será",
  "Creo que eres un poco subnormal",
  "Nooooo, Nooooooo, pfff paso 😒",
  "¿En serio has marcado esa?",
  "Vas por buen camino... al fracaso",
];

export {
  randomNumber,
  sanitizePreguntaId,
  getNextPreguntaId,
  random_text,
  goodText,
  badText,
  total,
};