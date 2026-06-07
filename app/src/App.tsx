import { useState } from "react";
import { Guide } from "./guide/Guide";
import { Simulator } from "./sim/Simulator";
import "./App.css";

type View = "guia" | "simulador";

export default function App() {
  const [view, setView] = useState<View>("guia");

  return (
    <>
      <div className="vortex" />
      <div className="vortex2" />
      <div className="grain" />

      <nav className="topnav">
        <button className="brand" onClick={() => setView("guia")}>
          <span className="brand-dot" />
          Timey-Wimey
        </button>
        <div className="navtabs">
          <button
            className={"navtab" + (view === "guia" ? " active" : "")}
            onClick={() => setView("guia")}
          >
            📖 Guía
          </button>
          <button
            className={"navtab" + (view === "simulador" ? " active" : "")}
            onClick={() => setView("simulador")}
          >
            ▶ Simulador
          </button>
        </div>
      </nav>

      <main>{view === "guia" ? <Guide /> : <Simulator />}</main>
    </>
  );
}
