// 🔹 Generar ID aleatorio sin repetirse
export function getRandomId(max, usedIds) {
  let id;
    do {
        id = Math.floor(Math.random() * max) + 1;
          } while (usedIds.has(id));
            usedIds.add(id);
              return id;
              }