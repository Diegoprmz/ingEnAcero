/**
 * Línea de cocina vista de frente. El mismo dibujo sirve como plano (solo
 * trazos) y como acero terminado, para que coincidan al superponerlos.
 */
type Modo = "plano" | "acero";

const PISO = 400;

export function Cocina({ modo }: { modo: Modo }) {
  const acero = modo === "acero";
  const relleno = (id: string) => (acero ? `url(#${id})` : "#0f1720");
  const trazo = acero ? "#0b0d0f" : "#58b8f6";

  const lamina = { fill: relleno("lamina"), stroke: trazo };
  const cubierta = { fill: relleno("cubierta"), stroke: trazo };
  const tubo = { fill: relleno("tubo"), stroke: trazo };
  const hueco = { fill: acero ? "#0c0e10" : "none", stroke: trazo };
  const jaladera = { fill: acero ? "#f1f3f5" : "none", stroke: trazo };

  const patas = (xs: number[], y: number) =>
    xs.map((x) => (
      <g key={x}>
        <rect x={x} y={y} width="9" height={PISO - y - 6} {...tubo} />
        <rect x={x - 1} y={PISO - 6} width="11" height="6" {...hueco} />
      </g>
    ));

  return (
    <svg
      viewBox="0 0 1440 430"
      preserveAspectRatio="xMidYMax slice"
      className="absolute inset-0 size-full"
      strokeWidth={acero ? 1 : 1.25}
    >
      {acero && (
        <defs>
          <linearGradient id="lamina" x1="0" y1="0" x2="1" y2="0.35">
            <stop offset="0" stopColor="#6d747b" />
            <stop offset="0.22" stopColor="#b9bfc5" />
            <stop offset="0.36" stopColor="#8b9299" />
            <stop offset="0.62" stopColor="#d9dde1" />
            <stop offset="0.74" stopColor="#959ca3" />
            <stop offset="1" stopColor="#5b6168" />
          </linearGradient>
          <linearGradient id="cubierta" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.35" stopColor="#c3c9ce" />
            <stop offset="1" stopColor="#6a7178" />
          </linearGradient>
          <linearGradient id="tubo" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#4d5359" />
            <stop offset="0.35" stopColor="#eef0f2" />
            <stop offset="1" stopColor="#555b62" />
          </linearGradient>
          <linearGradient id="luz" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff3d6" stopOpacity="0.55" />
            <stop offset="1" stopColor="#fff3d6" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="piso" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.16" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <pattern id="cepillado" width="7" height="5" patternUnits="userSpaceOnUse">
            <path d="M0 .5h7M0 3h7" stroke="#000" strokeOpacity="0.09" strokeWidth="0.6" />
          </pattern>
        </defs>
      )}

      {acero && <rect x="0" y={PISO} width="1440" height="30" fill="url(#piso)" stroke="none" />}
      <path d={`M0 ${PISO}H1440`} stroke={acero ? "#8d949b" : trazo} strokeOpacity={acero ? 0.5 : 0.7} />

      {/* Estantería */}
      <g>
        {patas([80, 281], 84)}
        {[100, 188, 276, 364].map((y) => (
          <rect key={y} x="76" y={y} width="218" height="11" {...cubierta} />
        ))}
        <rect x="108" y="148" width="58" height="40" rx="3" {...lamina} />
        <rect x="174" y="136" width="44" height="52" rx="3" {...lamina} />
        <rect x="112" y="234" width="86" height="42" rx="3" {...lamina} />
        <rect x="212" y="246" width="54" height="30" rx="3" {...lamina} />
        <rect x="130" y="318" width="104" height="46" rx="3" {...lamina} />
      </g>

      {/* Fregadero de doble tarja con repisa */}
      <g>
        <rect x="346" y="122" width="236" height="9" {...cubierta} />
        <path d="M366 131v16h12M562 131v16h-12" fill="none" stroke={acero ? "#a9b0b6" : trazo} strokeWidth={acero ? 3 : 1.25} />
        <rect x="376" y="86" width="40" height="36" rx="3" {...lamina} />
        <rect x="428" y="96" width="62" height="26" rx="3" {...lamina} />
        <rect x="334" y="206" width="260" height="34" {...lamina} />
        <path
          d="M464 240v-58q0-16 16-16t16 16v12"
          fill="none"
          stroke={acero ? "#e6e9ec" : trazo}
          strokeWidth={acero ? 6 : 1.25}
          strokeLinecap="round"
        />
        {patas([344, 575], 252)}
        <rect x="362" y="252" width="98" height="62" rx="5" {...lamina} />
        <rect x="468" y="252" width="98" height="62" rx="5" {...lamina} />
        <path d="M411 314v30h106v-30M464 344v28" fill="none" stroke={acero ? "#99a0a7" : trazo} strokeWidth={acero ? 5 : 1.25} />
        <rect x="328" y="240" width="272" height="13" {...cubierta} />
      </g>

      {/* Campana */}
      <g>
        {acero && <path d="M640 152H860L890 240H610Z" fill="url(#luz)" stroke="none" />}
        <rect x="694" y="0" width="112" height="62" {...lamina} />
        <path d="M694 62H806L886 132H614Z" {...lamina} />
        <rect x="608" y="132" width="284" height="20" {...cubierta} />
      </g>

      {/* Estufa con dos hornos */}
      <g>
        <rect x="626" y="196" width="248" height="36" {...lamina} />
        {[648, 710, 772, 834].map((x) => (
          <path key={x} d={`M${x - 20} 236h40M${x - 14} 236v-7M${x + 14} 236v-7`} stroke={acero ? "#15181b" : trazo} strokeWidth={acero ? 5 : 1.25} />
        ))}
        <rect x="626" y="238" width="248" height="154" {...lamina} />
        <rect x="622" y="238" width="256" height="30" {...cubierta} />
        {[650, 690, 730, 770, 810, 850].map((x) => (
          <circle key={x} cx={x} cy="254" r="7" fill={acero ? "#1a1d20" : "none"} stroke={trazo} />
        ))}
        {[634, 754].map((x) => (
          <g key={x}>
            <rect x={x} y="278" width="112" height="104" rx="4" {...lamina} />
            <rect x={x + 16} y="306" width="80" height="54" rx="4" {...hueco} />
            {acero && <path d={`M${x + 24} 360l34-54h18l-34 54z`} fill="#fff" fillOpacity="0.08" stroke="none" />}
            <rect x={x + 10} y="288" width="92" height="6" rx="3" {...jaladera} />
          </g>
        ))}
        <rect x="636" y="392" width="16" height="8" {...hueco} />
        <rect x="848" y="392" width="16" height="8" {...hueco} />
      </g>

      {/* Mesa de trabajo con barra de utensilios */}
      <g>
        <rect x="924" y="122" width="216" height="7" {...tubo} />
        {[950, 990, 1030, 1070, 1110].map((x, i) => (
          <g key={x}>
            <rect x={x - 2} y="129" width="4" height={34 + (i % 2) * 8} {...jaladera} />
            <ellipse cx={x} cy={172 + (i % 2) * 8} rx="10" ry="12" {...lamina} />
          </g>
        ))}
        {patas([914, 1141], 252)}
        <rect x="912" y="346" width="240" height="10" {...cubierta} />
        <rect x="940" y="298" width="72" height="48" rx="3" {...lamina} />
        <rect x="1024" y="312" width="94" height="34" rx="3" {...lamina} />
        <rect x="900" y="240" width="264" height="14" {...cubierta} />
      </g>

      {/* Congelador vertical */}
      <g>
        <rect x="1196" y="72" width="184" height="320" rx="3" {...lamina} />
        <rect x="1196" y="72" width="184" height="30" {...cubierta} />
        <rect x="1204" y="110" width="82" height="250" rx="2" {...lamina} />
        <rect x="1290" y="110" width="82" height="250" rx="2" {...lamina} />
        <rect x="1274" y="190" width="6" height="84" rx="3" {...jaladera} />
        <rect x="1296" y="190" width="6" height="84" rx="3" {...jaladera} />
        <path d="M1212 370h152M1212 377h152M1212 384h152" stroke={acero ? "#2a2e32" : trazo} />
        <rect x="1204" y="392" width="14" height="8" {...hueco} />
        <rect x="1358" y="392" width="14" height="8" {...hueco} />
      </g>

      {acero ? (
        <g fill="url(#cepillado)" stroke="none">
          <rect x="626" y="196" width="248" height="196" />
          <path d="M694 0H806V62L886 132H614L694 62Z" />
          <rect x="1196" y="72" width="184" height="320" />
          <rect x="334" y="206" width="260" height="108" />
        </g>
      ) : (
        <g stroke="#f2c94c" fill="none">
          {/* Cotas sin números: cada pieza se fabrica a la medida */}
          <path d="M900 214H1164M900 206v16M1164 206v16" />
          <path d="M1404 72V400M1396 72h16M1396 400h16" />
          <path d="M328 60H600M328 52v16M600 52v16" />
          <path d="M52 84V400M44 84h16M44 400h16" />
          <g fill="#f2c94c" stroke="none" fontSize="15" textAnchor="middle">
            {/* El lugar cambia para que el corte en reposo no parta el texto */}
            <text x="908" y="206" textAnchor="start" className="md:hidden">a tu medida</text>
            <text x="1064" y="206" className="hidden md:block">a tu medida</text>
            <text x="464" y="50">a tu medida</text>
            <text transform="translate(1424 236) rotate(90)">a tu medida</text>
            <text transform="translate(40 242) rotate(-90)">a tu medida</text>
          </g>
        </g>
      )}
    </svg>
  );
}
