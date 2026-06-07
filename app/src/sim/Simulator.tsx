import { useEffect, useState } from "react";
import { Board } from "./Board";
import { COMBOS } from "./combos";
import "./sim.css";

export function Simulator() {
  const [comboIdx, setComboIdx] = useState(0);
  const [idx, setIdx] = useState(0); // 0 = estado inicial; i = tras el paso i
  const [playing, setPlaying] = useState(false);

  const combo = COMBOS[comboIdx];
  const total = combo.steps.length;
  const board = combo.frames[idx];
  const atEnd = idx >= total;

  // Bucle de reproducción: declarativo, se re-agenda en cada avance.
  useEffect(() => {
    if (!playing) return;
    if (atEnd) {
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => setIdx((i) => i + 1), idx === 0 ? 450 : 1900);
    return () => clearTimeout(t);
  }, [playing, idx, atEnd]);

  const selectCombo = (i: number) => {
    setPlaying(false);
    setComboIdx(i);
    setIdx(0);
  };

  const togglePlay = () => {
    if (playing) {
      setPlaying(false);
      return;
    }
    if (atEnd) setIdx(0);
    setPlaying(true);
  };

  const next = () => {
    setPlaying(false);
    setIdx((i) => Math.min(i + 1, total));
  };

  const reset = () => {
    setPlaying(false);
    setIdx(0);
  };

  const step = idx === 0 ? null : combo.steps[idx - 1];

  return (
    <div className="wrap sim">
      <header className="sim-head">
        <div className="kick">Timey-Wimey · Doctor Who</div>
        <h1 className="sim-title">Simulador de combos</h1>
        <p>
          Elige un combo, dale a reproducir y observa cómo entran las cartas,
          aparecen los <strong>contadores de tiempo</strong> y crece Rose, paso
          a paso.
        </p>
      </header>

      <div className="tabs">
        {COMBOS.map((c, i) => (
          <button
            key={c.id}
            className={"tab" + (i === comboIdx ? " active" : "")}
            onClick={() => selectCombo(i)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="cinfo">
        <h2>{combo.title}</h2>
        <div className="tip">{combo.tip}</div>
      </div>

      <div className="controls">
        <button className="btn play" onClick={togglePlay}>
          {playing ? "⏸ Pausar" : "▶ Reproducir"}
        </button>
        <button className="btn" onClick={next} disabled={atEnd}>
          ⏭ Siguiente paso
        </button>
        <button className="btn" onClick={reset}>
          ↻ Reiniciar
        </button>
      </div>

      <Board board={board} />

      <div className="steplog">
        <div className="sn">
          {step ? `Paso ${idx} / ${total} · ${step.n}` : "Listo"}
        </div>
        {step ? (
          <div className="st" dangerouslySetInnerHTML={{ __html: step.t }} />
        ) : (
          <div className="st">
            Pulsa <b>Reproducir</b> o avanza con <b>Siguiente paso</b>.
          </div>
        )}
      </div>

      {board.meter && (
        <div className={"meter" + (board.meter.lethal ? " lethal" : "")}>
          <span className="lab">Daño de comandante</span>
          <div className="bar">
            <i
              style={{
                width:
                  Math.min(100, (board.meter.value / board.meter.max) * 100) +
                  "%",
              }}
            />
          </div>
          <span className="val">
            {board.meter.lethal ? "¡LETAL! " : ""}
            {board.meter.value} / {board.meter.max}
          </span>
        </div>
      )}

      <footer className="sim-foot">
        <p>
          Simulador didáctico del precon <strong>Timey-Wimey</strong>. Los
          valores reflejan el funcionamiento real de las cartas.
        </p>
        <p className="legal">
          Imágenes de cartas vía Scryfall. <em>Magic: The Gathering</em> y{" "}
          <em>Doctor Who</em> son propiedad de Wizards of the Coast y la BBC.
          Documento no oficial, fines informativos.
        </p>
      </footer>
    </div>
  );
}
