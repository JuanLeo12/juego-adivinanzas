import { SUPERHERO_TOKEN } from '@env';

const SUPERHERO_BASE = `https://superheroapi.com/api/${SUPERHERO_TOKEN}`;
const DRAGONBALL_BASE = "https://dragonball-api.com/api/characters";

// 🔹 Obtener personaje random de Superhéroes
export async function getSuperheroById(id) {
  try {
      const res = await fetch(`${SUPERHERO_BASE}/${id}`);
          return await res.json();
            } catch (error) {
                console.error("Error Superhero API:", error);
                    return null;
                      }
                      }

                      // 🔹 Obtener personaje random de Dragon Ball
                      export async function getDragonBallById(id) {
                        try {
                            const res = await fetch(`${DRAGONBALL_BASE}/${id}`);
                                return await res.json();
                                  } catch (error) {
                                      console.error("Error Dragon Ball API:", error);
                                          return null;
                                            }
                                            }