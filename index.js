const { lvar, eq, and, or, run } = require("logicjs");

// Se usan como incógnitas en las consultas.
const heroe = lvar("heroe");
const aliado = lvar("aliado");
const enemigo = lvar("enemigo");

// esAliado(x, y): x es aliado de y.
// Cada and(eq, eq) es un HECHO; el or los agrupa en una REGLA que es
// verdadera si alguno de los hechos unifica con (x, y).
const esAliado = (x, y) =>
  or(
    and(eq(x, "Batman"), eq(y, "Robin")),
    and(eq(x, "Iron Man"), eq(y, "Spider-Man")),
    and(eq(x, "Wonder Woman"), eq(y, "Superman"))
  );

// esEnemigo(x, y): x tiene como enemigo a y.
const esEnemigo = (x, y) =>
  or(
    and(eq(x, "Batman"), eq(y, "Joker")),
    and(eq(x, "Spider-Man"), eq(y, "Green Goblin")),
    and(eq(x, "Superman"), eq(y, "Lex Luthor"))
  );

// esMentor(x, y): x es mentor de y.
const esMentor = (x, y) =>
  or(
    and(eq(x, "Batman"), eq(y, "Robin")),
    and(eq(x, "Iron Man"), eq(y, "Spider-Man"))
  );


// 1. Todos los aliados de Batman.
//    Fijamos x = "Batman" y dejamos libre la variable "aliado".
console.log("1. Aliados de Batman:");
const aliadosDeBatman = run(esAliado("Batman", aliado), aliado);
aliadosDeBatman.forEach((a) => console.log("   - " + a));

// 2. Todos los enemigos de Superman.
console.log("\n2. Enemigos de Superman:");
const enemigosDeSuperman = run(esEnemigo("Superman", enemigo), enemigo);
enemigosDeSuperman.forEach((e) => console.log("   - " + e));

// 3. ¿Quién es mentor de Spider-Man?
//    Ahora la incógnita está en el PRIMER argumento: la misma regla
//    se usa en la dirección inversa gracias a la unificación.
console.log("\n3. ¿Quién es mentor de Spider-Man?");
const mentoresDeSpiderMan = run(esMentor(heroe, "Spider-Man"), heroe);
mentoresDeSpiderMan.forEach((m) => console.log("   - " + m));

// 4. Todos los pares héroe-aliado.
//    Ambos argumentos son variables libres: el motor devuelve todas
//    las combinaciones que satisfacen la regla, como pares [heroe, aliado].
console.log("\n4. Pares héroe -> aliado:");
const pares = run(esAliado(heroe, aliado), [heroe, aliado]);
pares.forEach(([h, a]) => console.log("   - " + h + " -> " + a));
