import { Gallery } from "./MtgCard";
import { Reveal } from "./Reveal";
import {
  CARDS_DEFENSE,
  CARDS_ENGINE,
  CARDS_PROTECT,
  CARDS_THREATS,
  CMD_ALT,
  CMD_MAIN,
} from "./cards";
import { CHEAT, MATCHUPS } from "./content";
import "./guide.css";

export function Guide() {
  return (
    <>
      <header className="hero">
        <div className="tardis">
          <div className="lamp" />
          <div className="roof" />
          <div className="box" />
          <div className="win" />
          <div className="sign">POLICE BOX</div>
        </div>
        <div className="kicker">Universes Beyond · Doctor Who</div>
        <h1>Timey-Wimey</h1>
        <p className="sub">
          Guía completa de pilotaje del precon <strong>sin modificar</strong>.
          Cómo funciona, qué priorizar turno a turno, y cómo ganar contra cada
          tipo de mazo.
        </p>
        <div className="badges">
          <span className="badge">
            <span className="pip pw" />
            <span className="pip pu" />
            <span className="pip pr" />
            Jeskai
          </span>
          <span className="badge">El Décimo Doctor + Rose Tyler</span>
          <span className="badge">Contadores de tiempo</span>
          <span className="badge">Bracket ~3 · Casual</span>
        </div>
      </header>

      <Reveal className="wrap">
        <div className="eyebrow">La idea en una frase</div>
        <h2>Acumula tiempo, manipúlalo, mata con Rose</h2>
        <p className="lead">
          Llenas el tablero de <span className="hl">contadores de tiempo</span> y
          los mueves a voluntad con <em>viaje en el tiempo</em> para: (a) lanzar
          gratis tus hechizos <em>suspendidos</em> en el momento perfecto, (b)
          mantener vivas tus criaturas con <em>esfumarse</em>, y (c){" "}
          <strong>
            engordar a Rose Tyler hasta matar por daño de comandante
          </strong>{" "}
          (21 de daño). Rose es el plan A; todo lo demás existe para alimentarla
          y protegerla.
        </p>
      </Reveal>

      <Reveal className="wrap">
        <div className="eyebrow">Mecánicas — domínalas primero</div>
        <h2>Las tres palabras clave del tiempo</h2>
        <p>
          Todo el mazo gira en torno a los{" "}
          <strong>contadores de tiempo</strong>{" "}
          <span className="counter">●</span> y a tres mecánicas que los usan. La
          regla mental: <em>quitas</em> contadores de lo que quieres
          lanzar/disparar <strong>ya</strong>, y <em>añades</em> a lo que quieres
          conservar o que premia tenerlos.
        </p>
        <div className="grid g3" style={{ marginTop: 8 }}>
          <div className="panel mech rem">
            <span className="tag y">Suspender</span>
            <h3>Suspend</h3>
            <p>
              En vez de lanzar la carta desde la mano, pagas su coste de
              suspender y la exilias con varios contadores. Cada mantenimiento
              quitas uno; al quitar el último, la lanzas{" "}
              <strong>gratis y con prisa</strong>. Es rampa de tempo: pagas
              barato ahora, juegas después.
            </p>
          </div>
          <div className="panel mech add">
            <span className="tag g">Esfumarse</span>
            <h3>Vanishing</h3>
            <p>
              La criatura entra con contadores y pierde uno cada mantenimiento;
              al llegar a cero <strong>se sacrifica</strong>. Aquí haces lo
              contrario: <em>añades</em> contadores para que no muera nunca. Ej.:{" "}
              <em>Flesh Duplicate</em>.
            </p>
          </div>
          <div className="panel mech">
            <span className="tag u">Mecánica nueva</span>
            <h3>Viaje en el tiempo</h3>
            <p>
              Por <strong>cada</strong> carta suspendida tuya{" "}
              <strong>y cada</strong> permanente con contador, eliges{" "}
              <strong>de forma independiente</strong> añadir, quitar o no hacer
              nada. La decisión es por objeto, no global. Es la habilidad más
              importante del mazo.
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal className="wrap">
        <div className="eyebrow">Los comandantes</div>
        <h2>A quién sacas de la zona de mando</h2>
        <p>
          El emparejamiento por defecto — y el mejor para ganar — es{" "}
          <strong>El Décimo Doctor + Rose Tyler</strong>, unidos por{" "}
          <em>compañera del Doctor</em> (puedes tener dos comandantes si uno es
          el Doctor). Con esta pareja no es raro pegar 5–9 de daño de comandante
          en el turno 3–4.
        </p>
        <div className="panel" style={{ marginBottom: 18 }}>
          <div className="spot">
            <Gallery cards={CMD_MAIN} style={{ gridTemplateColumns: "1fr" }} />
            <div>
              <h3>El motor: Décimo + Rose</h3>
              <p>
                <strong>El Décimo Doctor</strong> (<em>Allons-y!</em>): con cada
                ataque tuyo exilia del tope hasta una no-tierra, le pone{" "}
                <span className="counter">3</span> contadores y le da suspender.
                Alimenta el tablero de contadores{" "}
                <strong>sin tener que atacar él mismo</strong>. Su activada{" "}
                <em>Timey-Wimey</em> (~7 manás, velocidad de conjuro) te deja{" "}
                <strong>viajar en el tiempo tres veces seguidas</strong>: el
                turno que la activas, sueltas de golpe el board wipe suspendido o
                la bomba que guardabas.
              </p>
              <p>
                <strong>Rose Tyler</strong> (2 manás): gana{" "}
                <span className="hl">+1/+1 por cada contador de tiempo</span> que
                tenga. Al atacar (<em>Bad Wolf</em>) se pone un contador por cada
                carta suspendida tuya <strong>y</strong> cada otro permanente con
                contador. Se hace gigante en uno o dos ataques, cuesta solo 2
                (vuelve enseguida si te la matan) y es tu condición de victoria.
                Es <strong>"matar a la vista"</strong>: protégela.
              </p>
            </div>
          </div>
        </div>
        <h3 style={{ margin: "24px 0 6px" }}>
          Comandantes alternativos (también vienen en el mazo)
        </h3>
        <p>
          Mientras aprendes, quédate con el Décimo + Rose. Pero el precon trae
          más Doctores y compañeras para otras líneas:
        </p>
        <Gallery cards={CMD_ALT} style={{ marginTop: 14 }} />
        <div className="grid g3" style={{ marginTop: 18 }}>
          <div className="panel">
            <h3>Noveno Doctor</h3>
            <p>
              Te da un <strong>mantenimiento extra</strong> (quitas contadores
              más rápido). Bueno si solo quieres lanzar suspendidos cuanto antes,
              pero te puede arruinar el <em>timing</em> de cartas que querías
              conservar.
            </p>
          </div>
          <div className="panel">
            <h3>Undécimo + Donna</h3>
            <p>
              El que mejor encaja mecánicamente, pero solo dispara al hacer daño
              de combate a un jugador. Necesita compañera roja:{" "}
              <strong>Donna Noble</strong> pega daño directo a tus rivales cuando
              tus criaturas reciben daño.
            </p>
          </div>
          <div className="panel">
            <h3>Doctor de la Guerra + Martha</h3>
            <p>
              Pega daño a cualquier objetivo al atacar. Para seguir en Jeskai usa{" "}
              <strong>Martha Jones</strong>, que vuelve inbloqueables a ella y
              otra criatura al sacrificar una Pista.
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal className="wrap">
        <div className="eyebrow">El arsenal</div>
        <h2>Cartas clave, agrupadas por función</h2>

        <h3 style={{ marginTop: 18 }}>
          Motores de contadores y viaje en el tiempo
        </h3>
        <p>
          <em>Time Beetle</em> es tu mejor disparador repetible: diminuto pero
          con <em>acecho</em> (no lo bloquean criaturas mayores), y al pegar
          viaja en el tiempo. <em>The Face of Boe</em> te deja lanzar una carta
          de suspender desde la mano por su coste de suspender.
        </p>
        <Gallery cards={CARDS_ENGINE} />

        <h3 style={{ marginTop: 34 }}>Amenazas suspendidas que guardas</h3>
        <p>
          <em>Dinosaurs on a Spaceship</em> (Suspender 4):{" "}
          <strong>mantenla suspendida</strong> — cada contador que le quitas crea
          un Dinosaurio 2/2 con vuelo y prisa. Es una fábrica de fichas, no una
          carta suelta. <em>Star Whale</em> y <em>Atraxi Warden</em> son bombas
          que sueltas en el momento clave.
        </p>
        <Gallery cards={CARDS_THREATS} />

        <h3 style={{ marginTop: 34 }}>Evasión y protección para Rose</h3>
        <p>
          Antes de comprometer a Rose en un ataque, vuélvela inbloqueable o
          protégela. <em>Lightning Greaves</em> da prisa + protección,{" "}
          <em>Rogue's Passage</em> la hace inbloqueable, y tienes varios trucos
          de combate.
        </p>
        <Gallery cards={CARDS_PROTECT} />

        <h3 style={{ marginTop: 34 }}>Trucos defensivos y reinicios</h3>
        <p>
          Tu supervivencia depende del <strong>faseo</strong>:{" "}
          <em>Gallifrey Falls // No More</em> fasea fuera todas tus criaturas
          para esquivar un board wipe; <em>The Pandorica</em> y{" "}
          <em>Out of Time</em> fasean problemas. Cuando vas por detrás, resetea
          con <em>Farewell</em> o <em>Everything Comes to Dust</em> — recuerda
          que <strong>lo suspendido sobrevive a los board wipes</strong>.
        </p>
        <Gallery cards={CARDS_DEFENSE} />
      </Reveal>

      <Reveal className="wrap">
        <div className="eyebrow">Antes de empezar</div>
        <h2>Qué mano buscar (mulligan)</h2>
        <p>
          Quédate manos con <strong>al menos dos de estas tres cosas</strong>. El
          mazo no hace nada sin su motor, así que no perdones manos vacías por
          tener tierras bonitas.
        </p>
        <div className="grid g3">
          <div className="panel">
            <span className="tag u">1</span>
            <h3>Color de los 3</h3>
            <p>
              Maná blanco, azul y rojo (o tierras que arreglen color + una
              piedra). El mazo es ávido de color.
            </p>
          </div>
          <div className="panel">
            <span className="tag y">2</span>
            <h3>Aceleración</h3>
            <p>
              Sol Ring, Arcane Signet, Mind Stone o un Talismán para adelantar la
              curva.
            </p>
          </div>
          <div className="panel">
            <span className="tag g">3</span>
            <h3>Motor / Rose</h3>
            <p>
              Un generador de contadores o una forma de proteger/hacer evasiva a
              Rose, que sale en el turno 2.
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal className="wrap">
        <div className="eyebrow">El plan</div>
        <h2>Turno a turno</h2>
        <div className="timeline">
          <div className="tl">
            <div className="turn">TURNOS 1–3 · Montar</div>
            <p>
              Suelta aceleración de maná y baja a <strong>Rose pronto</strong>{" "}
              (turno 2 si puedes). Empieza a suspender cosas baratas — incluido{" "}
              <em>Dinosaurs on a Spaceship</em> — para tener objetivos de viaje
              en el tiempo. Baja <em>Time Beetle</em> si lo tienes.
            </p>
          </div>
          <div className="tl">
            <div className="turn">TURNOS 4–6 · Acelerar</div>
            <p>
              Baja al <strong>Décimo Doctor</strong>. Ahora cada ataque tuyo
              añade una amenaza suspendida nueva y cada ataque de Rose la dispara
              con <em>Bad Wolf</em>. Hazla evasiva o protégela{" "}
              <strong>antes</strong> de atacar a una mesa con removal. Usa{" "}
              <em>Time Beetle</em> para viajar y <em>añadir</em> contadores a Rose
              y a lo de <em>esfumarse</em>.
            </p>
          </div>
          <div className="tl">
            <div className="turn">TURNOS 7+ · Rematar</div>
            <p>
              Activa <em>Timey-Wimey</em> del Décimo (viaja 3 veces) para soltar
              de golpe el board wipe suspendido o la bomba. Cierra con daño de
              comandante de Rose. Si te frenan, resetea con <em>Farewell</em> /{" "}
              <em>Everything Comes to Dust</em> (tu material suspendido sobrevive)
              y vuelve a montar más rápido que ellos.
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal className="wrap">
        <div className="eyebrow">Cómo ganas</div>
        <h2>Tus condiciones de victoria</h2>
        <ul className="clean">
          <li>
            <strong>Daño de comandante con Rose Tyler (21).</strong> Plan
            principal y más rápido.
          </li>
          <li>
            <strong>Amenazas suspendidas en masa</strong> — Dinosaurios, Star
            Whale, Atraxi Warden — más un ataque generalizado.
          </li>
          <li>
            <strong>Daño directo</strong> si pilotas la variante del Undécimo +
            Donna o el Doctor de la Guerra + Martha.
          </li>
        </ul>
      </Reveal>

      <Reveal className="wrap">
        <div className="eyebrow">Errores típicos</div>
        <h2>Lo que hunde a los pilotos novatos</h2>
        <ul className="clean err">
          <li>
            <strong>Quitar contadores a lo loco.</strong> Es por objeto: no
            vacíes todo a la vez o lanzarás suspendidos antes de tener maná o
            tablero para aprovecharlos.
          </li>
          <li>
            <strong>Olvidar que esfumarse quiere lo contrario.</strong> A{" "}
            <em>Flesh Duplicate</em> y compañía hay que <em>añadirles</em>{" "}
            contadores, no quitárselos, o se sacrifican.
          </li>
          <li>
            <strong>Atacar con Rose sin protección</strong> contra mesas con
            mucho removal. Vuélvela inbloqueable o dale protección antes de
            comprometerte.
          </li>
          <li>
            <strong>No llevar la cuenta.</strong> Hay ~20 cartas que tocan
            contadores. Usa dados o marcadores para no perder disparos.
          </li>
          <li>
            <strong>Borrar tu propio tablero olvidando el faseo.</strong> Antes
            de un <em>Farewell</em> propio o ante un wipe rival, recuerda{" "}
            <em>Gallifrey Falls // No More</em>.
          </li>
        </ul>
      </Reveal>

      <Reveal className="wrap">
        <div className="eyebrow">Lo que pediste · matchups</div>
        <h2>Planes contra cada tipo de mazo</h2>
        <p className="lead">
          El <em>Timey-Wimey</em> es un mazo de <strong>tempo + voltron</strong>:
          tu reloj con Rose es rápido pero tu robo de cartas en versión de
          fábrica es flojo y tu interacción es limitada. La regla general:{" "}
          <strong>en partidas largas pierdes, en partidas rápidas ganas</strong>.
          Ajusta a quién tienes enfrente.
        </p>

        <div className="matchups-layout">
          <div className="grid g2 matchups-main">
            {MATCHUPS.map((m) => (
              <div className="match" key={m.title}>
                <h3>
                  <span className="ic">{m.ic}</span> {m.title}
                </h3>
                <div className="risk">
                  <span className="lbl">Riesgo</span>
                  <span>{m.risk}</span>
                </div>
                <div className="plan">
                  <span className="lbl">Plan</span>
                  <span dangerouslySetInnerHTML={{ __html: m.plan }} />
                </div>
                <div
                  className="keycards"
                  dangerouslySetInnerHTML={{
                    __html: `<b>Cartas clave:</b> ${m.keycards}`,
                  }}
                />
              </div>
            ))}
          </div>

          <aside className="cheat-aside">
            <div className="cheat-card panel">
              <div className="eyebrow" style={{ marginBottom: 14 }}>
                Chuleta rápida
              </div>
              <table>
                <tbody>
                  <tr>
                    <th>Situación</th>
                    <th>Qué hacer</th>
                  </tr>
                  {CHEAT.map((r) => (
                    <tr key={r.s}>
                      <td>{r.s}</td>
                      <td dangerouslySetInnerHTML={{ __html: r.a }} />
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </aside>
        </div>
      </Reveal>

      <Reveal className="wrap">
        <div className="eyebrow">Puntos débiles</div>
        <h2>Debilidades y cómo mitigarlas</h2>
        <div className="grid g2">
          <div className="panel">
            <h3>Demasiada dependencia de Rose</h3>
            <p>
              Si la neutralizan en bucle, tu reloj se ralentiza. Mitígalo
              guardando protección y recordando que{" "}
              <strong>solo cuesta 2 relanzarla</strong>.
            </p>
          </div>
          <div className="panel">
            <h3>Arranque lento sin el motor</h3>
            <p>
              Prioriza aceleración y piezas de contadores en el mulligan; sin
              ellas el mazo se queda parado.
            </p>
          </div>
          <div className="panel">
            <h3>Complejidad de seguimiento</h3>
            <p>
              Ve despacio, anuncia disparos y marca los contadores físicamente
              con dados o tokens.
            </p>
          </div>
          <div className="panel">
            <h3>Poco robo en versión de fábrica</h3>
            <p>
              Exprime <em>Sally Sparrow</em> (investigar) y <em>War Room</em>{" "}
              para no quedarte sin recursos en partidas largas.
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal className="wrap">
        <div className="eyebrow">Opcional</div>
        <h2>Planechase — los 10 planos del mazo</h2>
        <p>
          El precon trae 10 cartas de plano para el formato Planechase
          (opcional). Si jugáis Planechase de verdad, se recomienda barajarlas
          con los planos de los otros mazos; si no, puedes ignorarlas sin que
          afecte al mazo.
        </p>
        <div className="panel">
          <p
            style={{
              margin: 0,
              color: "var(--gold-soft)",
              fontFamily: "var(--ff-disp)",
              fontSize: ".82rem",
              lineHeight: 2,
            }}
          >
            Amy's Home · Bad Wolf Bay · Human-Time Lord Meta-Crisis · Lake
            Silencio · New New York · Ood Sphere · Pompeii · Prime Minister's
            Cabinet Room · The Lux Foundation Library · Two Streams Facility
          </p>
        </div>
      </Reveal>

      <footer>
        <p>
          Guía de pilotaje del precon <strong>Timey-Wimey</strong> · jugado tal
          cual sale de la caja · nivel casual (bracket ~3).
        </p>
        <p className="legal">
          Imágenes de cartas vía Scryfall. <em>Magic: The Gathering</em> y{" "}
          <em>Doctor Who</em> son propiedad de Wizards of the Coast y la BBC
          respectivamente. Documento no oficial con fines informativos.
        </p>
      </footer>
    </>
  );
}
