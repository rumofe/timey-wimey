import { ComboBuilder } from "./builder";
import type { Combo } from "./types";

/* ----------------------------------------------------------------- motor */
function motor(): Combo {
  const b = new ComboBuilder();
  const field = b.zone("Tu campo de batalla");
  const rose = b.card(field, "Rose Tyler", { pt: "2/2", ctr: 0 });
  b.card(field, "The Tenth Doctor", { pt: "3/5" });
  const ex = b.zone("Exilio · cartas suspendidas");
  b.card(ex, "Star Whale", { small: true, ctr: 2 });
  b.card(ex, "Atraxi Warden", { small: true, ctr: 1 });
  b.setMeter(0);
  b.initial();

  b.step(
    "Ataque 1",
    "Declaras a <b>Rose</b> como atacante. Saltan dos disparos: <em>Allons-y!</em> del Décimo y <em>Bad Wolf</em> de Rose. Ordénalos: primero Allons-y.",
    () => {
      b.attack(rose);
      b.lit(rose);
    },
  );
  b.step(
    "Allons-y!",
    "El Décimo exilia del tope hasta una no-tierra, le pone <em>3 contadores</em> y le da suspender. Ya tienes <b>3 cartas suspendidas</b>.",
    () => {
      b.card(ex, "Sibylline Soothsayer", { small: true, ctr: 3 });
    },
  );
  b.step(
    "Bad Wolf",
    "Rose recibe un contador por <b>cada carta suspendida</b> que tengas: 3 suspendidas → <em>+3 contadores</em>. Rose pasa de 2/2 a <b>5/5</b>.",
    () => {
      b.addCtr(rose, 3);
      b.setPT(rose, 5, 5);
    },
  );
  b.step("Daño", "Rose conecta: <b>5 de daño de comandante</b>.", () => {
    b.setMeter(5);
    b.lit(rose, false);
  });
  b.step(
    "Ataque 2",
    "Turno siguiente. Vuelves a atacar: <em>Allons-y!</em> suspende otra carta → <b>4 suspendidas</b>.",
    () => {
      b.attack(rose);
      b.lit(rose);
      b.card(ex, "Run for Your Life", { small: true, ctr: 3 });
    },
  );
  b.step(
    "Bad Wolf",
    "Ahora cuenta 4 suspendidas → <em>+4 contadores</em>. Rose tiene 7 contadores: <b>9/9</b>.",
    () => {
      b.addCtr(rose, 4);
      b.setPT(rose, 9, 9);
    },
  );
  b.step(
    "Daño",
    "Pega <b>9</b>. Llevas <b>14 de 21</b>. Un tercer ataque es letal.",
    () => {
      b.setMeter(14);
      b.lit(rose, false);
    },
  );
  b.step(
    "Remate",
    "<b>Tercer ataque:</b> 5 suspendidas → +5 → Rose 14/14. 14 + 14 supera los 21. <em>Partida cerrada.</em>",
    () => {
      b.attack(rose);
      b.setMeter(28, true);
    },
  );

  return b.build({
    id: "motor",
    label: "⚙️ El motor",
    title: "El motor: Allons-y! + Bad Wolf",
    tip: "El Décimo siembra cartas suspendidas; Rose las cuenta y crece. Tu reloj para ganar.",
  });
}

/* ---------------------------------------------------------------- beetle */
function beetle(): Combo {
  const b = new ComboBuilder();
  const field = b.zone("Tu campo de batalla");
  const bug = b.card(field, "Time Beetle");
  const rose = b.card(field, "Rose Tyler", { pt: "5/5", ctr: 3 });
  const flesh = b.card(field, "Flesh Duplicate", {
    ctr: 1,
    label: "Flesh Duplicate",
  });
  const ex = b.zone("Exilio · suspendido");
  const dino = b.card(ex, "Dinosaurs on a Spaceship", { small: true, ctr: 4 });
  const tk = b.zone("Fichas", { hidden: true });
  b.initial();

  b.step(
    "Ataque",
    "<b>Time Beetle</b> ataca. Tiene <em>acecho</em>: no lo bloquean criaturas de mayor fuerza, así que conecta casi siempre.",
    () => {
      b.attack(bug);
      b.lit(bug);
    },
  );
  b.step(
    "Disparo",
    "Al hacer daño de combate, <em>viajas en el tiempo</em>: objeto por objeto eliges <b>añadir</b>, <b>quitar</b> o nada. Aquí está la decisión clave del mazo.",
    () => {
      b.lit(bug, false);
    },
  );
  b.step(
    "Modo agresivo",
    "¿Quieres rematar? <b>Añade</b> un contador a Rose (sube a 6/6) y a <b>Flesh Duplicate</b> (esfumarse): así no se sacrifica este turno.",
    () => {
      b.addCtr(rose, 1);
      b.setPT(rose, 6, 6);
      b.addCtr(flesh, 1);
    },
  );
  b.step(
    "Modo control",
    "¿Prefieres munición? En otro golpe puedes <b>quitar</b> un contador de <b>Dinosaurs on a Spaceship</b> (4→3) → nace un Dino 2/2 volador con prisa.",
    () => {
      b.setCtr(dino, 3);
      b.showZone(tk, true);
      b.token(tk, "Dino · vuelo + prisa", "2/2");
    },
  );
  b.step(
    "La idea",
    "Mismo bicho, dos planes: <em>añadir</em> para engordar y conservar, <em>quitar</em> para soltar amenazas. Tú decides según la mesa.",
    () => {
      b.lit(bug, true);
    },
  );

  return b.build({
    id: "beetle",
    label: "🪲 Time Beetle",
    title: "Time Beetle: el grifo de contadores",
    tip: "Acecho = casi imposible de bloquear. Cada golpe te deja elegir AÑADIR o QUITAR contadores.",
  });
}

/* ----------------------------------------------------------------- dinos */
function dinos(): Combo {
  const b = new ComboBuilder();
  const ex = b.zone("Exilio · suspendido");
  const dino = b.card(ex, "Dinosaurs on a Spaceship", { ctr: 4 });
  const tk = b.zone("Fichas de Dinosaurio");
  const fieldZ = b.zone("Campo de batalla", { hidden: true });
  b.initial();

  b.step(
    "Suspender 4",
    "La suspendes pagando <b>3RW</b>: va al exilio con <em>4 contadores</em> de tiempo. No la lances aún.",
    () => {
      b.lit(dino);
    },
  );
  b.step(
    "Quitas 1",
    "En tu mantenimiento (o con un viaje en el tiempo) <b>quitas un contador</b> (4→3). Al hacerlo, <em>nace un Dino 2/2 volador con prisa</em>.",
    () => {
      b.setCtr(dino, 3);
      b.token(tk, "Dino", "2/2");
    },
  );
  b.step(
    "Ordeña",
    "Con <b>Time Beetle</b> o el triple viaje del Décimo quitas más contadores → más Dinos (3→1). Un ataque aéreo cada turno gratis.",
    () => {
      b.setCtr(dino, 1);
      b.token(tk, "Dino", "2/2");
      b.token(tk, "Dino", "2/2");
    },
  );
  b.step(
    "Último contador",
    "Al quitar el <b>último</b> contador: nace el Dino final <em>y</em> puedes lanzar el cuerpo: un <b>7/7</b> con vigilancia y arrollar que da +1/+1 a tus Dinos.",
    () => {
      b.setCtr(dino, 0);
      b.token(tk, "Dino", "2/2");
      b.showZone(fieldZ, true);
      b.card(fieldZ, "Dinosaurs on a Spaceship", {
        pt: "7/7",
        label: "Dinos (7/7)",
      });
    },
  );
  b.step(
    "Anthem",
    "El 7/7 sube a todos tus Dinos: tus fichas pasan a <b>3/3</b> con vuelo. De una carta han salido cuatro voladores y un anthem.",
    () => {
      b.tokensPT(tk, "3/3");
    },
  );

  return b.build({
    id: "dinos",
    label: "🦕 Dinosaurs",
    title: "Dinosaurs on a Spaceship: la fábrica",
    tip: "Suspender 4. Cada contador QUITADO = un Dino. Mantenla suspendida y ordéñala.",
  });
}

/* ---------------------------------------------------------------- triple */
function triple(): Combo {
  const b = new ComboBuilder();
  const field = b.zone("Tu campo de batalla");
  const ten = b.card(field, "The Tenth Doctor", { pt: "3/5" });
  const ex = b.zone("Exilio · suspendido");
  const whale = b.card(ex, "Star Whale", { ctr: 3 });
  const dino = b.card(ex, "Dinosaurs on a Spaceship", { ctr: 4 });
  const tk = b.zone("Resultado", { hidden: true });
  b.initial();

  b.step(
    "Activas",
    "Pagas <b>7</b> con el Décimo: <em>Timey-Wimey</em>. Vas a viajar en el tiempo tres veces, una detrás de otra.",
    () => {
      b.lit(ten);
    },
  );
  b.step(
    "Viaje 1",
    "Quitas un contador de <b>Star Whale</b> (3→2) y uno de <b>Dinosaurs</b> (4→3) → nace un Dino.",
    () => {
      b.setCtr(whale, 2);
      b.setCtr(dino, 3);
      b.showZone(tk, true);
      b.token(tk, "Dino", "2/2");
    },
  );
  b.step("Viaje 2", "Otra vez: Star Whale 2→1, Dinosaurs 3→2 → otro Dino.", () => {
    b.setCtr(whale, 1);
    b.setCtr(dino, 2);
    b.token(tk, "Dino", "2/2");
  });
  b.step(
    "Viaje 3",
    "Última: Star Whale <b>1→0</b> → la lanzas <em>gratis</em>. Dinosaurs 2→1 → otro Dino.",
    () => {
      b.setCtr(whale, 0);
      b.setCtr(dino, 1);
      b.token(tk, "Dino", "2/2");
      b.card(tk, "Star Whale", { pt: "?/?", label: "Star Whale (gratis)" });
    },
  );
  b.step(
    "Resultado",
    "En un solo turno: <b>Star Whale en juego + 3 Dinos voladores</b>, sin gastar de la mano. Por eso guardas las cosas suspendidas hasta tener el Décimo.",
    () => {
      b.lit(ten, false);
    },
  );

  return b.build({
    id: "triple",
    label: "⏱️ Timey-Wimey",
    title: "Timey-Wimey: el turno explosivo",
    tip: "7 manás, a velocidad de conjuro: viajas en el tiempo TRES veces seguidas. El turno de soltarlo todo.",
  });
}

/* --------------------------------------------------------------- cerrojo */
function cerrojo(): Combo {
  const b = new ComboBuilder();
  const field = b.zone("Tu campo de batalla");
  const rose = b.card(field, "Rose Tyler", { pt: "5/5", ctr: 3 });
  const bug = b.card(field, "Time Beetle");
  const opp = b.zone("Rival", { variant: "opp" });
  const titan = b.card(opp, "Grave Titan", { pt: "6/6" });
  const elf = b.card(opp, "Llanowar Elves", { small: true, pt: "1/1" });
  const ex = b.zone("Exilio · suspendido");
  const whale = b.card(ex, "Star Whale", { small: true, ctr: 3 });
  const dino = b.card(ex, "Dinosaurs on a Spaceship", { small: true, ctr: 4 });
  const tk = b.zone("Lo que sueltas", { hidden: true });
  b.initial();

  let oot = { id: "" };
  b.step(
    "Lanzas Out of Time",
    "Bajas <b>Out of Time</b>. Al entrar, <em>tapa y fasea fuera TODAS las criaturas</em> del juego —tuyas y rivales— y no volverán mientras controles el encantamiento.",
    () => {
      oot = b.card(field, "Out of Time", { label: "Out of Time" });
      b.lit(oot);
    },
  );
  b.step(
    "Todo fuera de fase",
    "Tu Rose y tu Time Beetle, y también el <b>Grave Titan</b> y los <b>elfos</b> rivales, quedan <em>fuera de fase</em>: el juego actúa como si no existieran. El tablero queda congelado.",
    () => {
      b.phase(rose);
      b.phase(bug);
      b.phase(titan);
      b.phase(elf);
      b.lit(oot, false);
    },
  );
  b.step(
    "El cerrojo",
    "Mientras Out of Time siga en juego, las criaturas rivales <b>no pueden volver</b>: no atacan, no bloquean, no hacen nada. Has paralizado la mesa.",
    () => {
      b.dim(titan);
      b.dim(elf);
    },
  );
  b.step(
    "Tu exilio no se entera",
    "Pero el faseo <em>no toca el exilio</em>: tus cartas suspendidas siguen su cuenta atrás. Quitas contadores: <b>Star Whale</b> 3→2, <b>Dinosaurs</b> 4→3 → nace un Dino.",
    () => {
      b.setCtr(whale, 2);
      b.setCtr(dino, 3);
      b.showZone(tk, true);
      b.token(tk, "Dino", "2/2");
    },
  );
  b.step(
    "Sigues bajando",
    "Turno tras turno repites: Star Whale 2→1, Dinosaurs 3→2 → otro Dino. <em>Reconstruyes un tablero mientras el rival está bloqueado.</em>",
    () => {
      b.setCtr(whale, 1);
      b.setCtr(dino, 2);
      b.token(tk, "Dino", "2/2");
    },
  );
  b.step(
    "Sueltas la bomba",
    "Star Whale 1→0 → la lanzas <b>gratis</b> (entra <em>después</em> de Out of Time, así que no la fasea). Tres Dinos voladores y un cuerpo enorme... y el rival sigue sin criaturas. <em>Cerrojo + reloj.</em>",
    () => {
      b.setCtr(whale, 0);
      b.setCtr(dino, 1);
      b.token(tk, "Dino", "2/2");
      b.card(tk, "Star Whale", { pt: "?/?", label: "Star Whale (gratis)" });
    },
  );

  return b.build({
    id: "cerrojo",
    label: "🔒 El Cerrojo",
    title: "Out of Time: el cerrojo temporal",
    tip: "Out of Time fasea fuera TODAS las criaturas y las deja paralizadas. Mientras, tus cartas suspendidas en el exilio siguen su cuenta atrás impunes.",
  });
}

/* ----------------------------------------------------------------- bucle */
function bucle(): Combo {
  const b = new ComboBuilder();
  const field = b.zone("Tu campo de batalla");
  const bug = b.card(field, "Time Beetle");
  const flesh = b.card(field, "Flesh Duplicate", {
    pt: "8/8",
    ctr: 1,
    label: "Flesh Duplicate (copia)",
  });
  b.initial();

  b.step(
    "La copia frágil",
    "<b>Flesh Duplicate</b> entró como copia de tu mejor criatura, pero con <em>esfumarse</em>: tiene <b>1 contador de tiempo</b>. En tu próximo mantenimiento perdería el último y <em>se sacrificaría</em>.",
    () => {
      b.lit(flesh);
    },
  );
  b.step(
    "Time Beetle ataca",
    "<b>Time Beetle</b> ataca. Tiene <em>acecho</em>: casi imposible de bloquear, así que conecta y disparas <em>viaje en el tiempo</em>.",
    () => {
      b.lit(flesh, false);
      b.attack(bug);
      b.lit(bug);
    },
  );
  b.step(
    "Añades, no quitas",
    "En el viaje, sobre Flesh Duplicate eliges <b>AÑADIR</b>: 1→2 contadores. Recuerda: esfumarse quiere lo contrario que suspender.",
    () => {
      b.addCtr(flesh, 1);
      b.lit(bug, false);
    },
  );
  b.step(
    "Llega el mantenimiento",
    "En tu mantenimiento, esfumarse <em>quita uno</em>: 2→1. Pero sigue viva, porque la habías subido a 2.",
    () => {
      b.setCtr(flesh, 1);
    },
  );
  b.step(
    "El bucle",
    "Vuelves a atacar con el Beetle y vuelves a <b>añadir</b>: 1→2. Cada turno repones exactamente lo que esfumarse quita.",
    () => {
      b.attack(bug);
      b.lit(bug);
      b.addCtr(flesh, 1);
    },
  );
  b.step(
    "Inmortal",
    "Mientras Time Beetle conecte, Flesh Duplicate <b>nunca llega a 0</b>: una copia de tu mejor criatura, permanente. <em>Bucle inmortal.</em>",
    () => {
      b.lit(bug, false);
      b.lit(flesh, true);
    },
  );

  return b.build({
    id: "bucle",
    label: "♾️ Bucle Inmortal",
    title: "Bucle inmortal: Flesh Duplicate que no muere",
    tip: "Flesh Duplicate entra como copia con esfumarse: moriría en pocos turnos. Con Time Beetle le añades contadores cada combate y vive para siempre.",
  });
}

/* ------------------------------------------------------------- gallifrey */
function gallifrey(): Combo {
  const b = new ComboBuilder();
  const field = b.zone("Tu campo de batalla");
  const rose = b.card(field, "Rose Tyler", { pt: "9/9", ctr: 7 });
  const bug = b.card(field, "Time Beetle");
  const opp = b.zone("Rival", { variant: "opp" });
  b.initial();

  let wipe = { id: "" };
  b.step(
    "Amenaza",
    "El rival lanza un <b>board wipe</b>: “destruye todas las criaturas”. Tu Rose 9/9 y tu Time Beetle están en peligro.",
    () => {
      wipe = b.card(opp, "Wrath of God", { label: "Board wipe rival" });
      b.lit(wipe);
    },
  );
  b.step(
    "Respuesta",
    "En respuesta lanzas <b>Gallifrey Falls // No More</b>: <em>fasea fuera todas tus criaturas</em>.",
    () => {
      b.phase(rose);
      b.phase(bug);
    },
  );
  b.step(
    "Resuelve",
    "El board wipe resuelve, pero tus criaturas están <b>fuera de fase</b>: el juego actúa como si no existieran. <em>No las toca.</em>",
    () => {
      b.lit(wipe, false);
      b.dim(wipe);
    },
  );
  b.step(
    "Vuelven",
    "En tu próximo turno reaparecen <b>intactas</b>, con sus contadores: Rose sigue siendo <b>9/9</b>. Has esquivado el wipe sin perder nada.",
    () => {
      b.phase(rose, false);
      b.phase(bug, false);
      b.lit(rose);
    },
  );

  return b.build({
    id: "gallifrey",
    label: "🛡️ Gallifrey Falls",
    title: "Gallifrey Falls // No More: esquivar el board wipe",
    tip: "El faseo no es destrucción ni exilio: tus criaturas “desaparecen” un instante y vuelven intactas.",
  });
}

export const COMBOS: Combo[] = [
  motor(),
  beetle(),
  dinos(),
  triple(),
  cerrojo(),
  bucle(),
  gallifrey(),
];
