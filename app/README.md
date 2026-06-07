# Timey-Wimey · Guía y simulador

App única (React + Vite + TypeScript) que une la **guía de pilotaje** y el
**simulador de combos** del precon *Timey-Wimey* (Doctor Who). Se navega entre
ambas vistas con la barra superior.

## Cómo arrancar

```bash
cd app
npm install      # solo la primera vez
npm run dev      # servidor de desarrollo → http://localhost:5173
```

Para generar la versión estática (carpeta `dist/`, lista para subir a cualquier
hosting):

```bash
npm run build
npm run preview  # previsualiza el build
```

## Estructura

```
src/
  App.tsx              Navegación + layout (Guía / Simulador)
  index.css            Tokens de diseño, fondo de vórtice, animaciones
  lib/
    scryfall.ts        URL de imágenes de cartas
    useInView.ts       Hook de reveal al hacer scroll
  guide/               La guía estática (componentizada por secciones)
    Guide.tsx, MtgCard.tsx, Reveal.tsx, cards.ts, content.ts, guide.css
  sim/                 El simulador
    Simulator.tsx      Orquestador (estado de pasos con hooks)
    Board.tsx, Zone.tsx, SimCard.tsx, Token.tsx   Componentes del tablero
    combos.ts          Definición declarativa de los 7 combos
    builder.ts         Genera frames inmutables por paso
    types.ts           Tipos del estado del tablero
```

### Cómo se añaden combos

Cada combo se escribe en `src/sim/combos.ts` con `ComboBuilder`: declaras el
estado inicial y luego cada `step(...)` describe la mutación. El builder captura
un **frame inmutable** tras cada paso, y el tablero se renderiza de forma pura a
partir del frame actual. Por eso el clic compulsivo en los botones nunca corrompe
el estado.

## Combos incluidos

⚙️ El motor · 🪲 Time Beetle · 🦕 Dinosaurs · ⏱️ Timey-Wimey · 🔒 El Cerrojo
(Out of Time) · ♾️ Bucle Inmortal (Flesh Duplicate + Time Beetle) · 🛡️ Gallifrey
Falls.

---

Los archivos originales `Guia_Timey-Wimey.html` y `Timey-Wimey_Combos.html` de la
carpeta raíz quedan como referencia; ya no se usan y se pueden borrar.
