export type IllustrationId =
  | 'centro-salud'
  | 'comunidad'
  | 'sanidad-publica'
  | 'sanidad-privada'
  | 'tarjeta-sanitaria'
  | 'medico-cabecera'
  | 'hospital-urgencias'
  | 'medicinas-descuento'
  | 'listas-espera'
  | 'fiestas-altar'
  | 'fiestas-espana'
  | 'espanol-mapa'
  | 'espanol-vocab'
  | 'ritmos-caribe'
  | 'ritmos-baile'
  | 'publica-vs-privada'
  | 'derecho-universal'
  | 'financiacion-impuestos'
  | 'argentina-salud'
  | 'argentina-barrio'
  | 'ceramica-taller'
  | 'dibujo-cuaderno'
  | 'arcilla-horno'
  | 'argentina-universidad';

interface VocabIllustrationProps {
  id: IllustrationId;
  alt: string;
  className?: string;
}

export function VocabIllustration({ id, alt, className = 'w-full h-full' }: VocabIllustrationProps) {
  return (
    <svg
      viewBox="0 0 400 300"
      role="img"
      aria-label={alt}
      preserveAspectRatio="xMidYMid slice"
      className={className}
    >
      {id === 'centro-salud' && <CentroSaludScene />}
      {id === 'comunidad' && <ComunidadScene />}
      {id === 'sanidad-publica' && <SanidadPublicaScene />}
      {id === 'sanidad-privada' && <SanidadPrivadaScene />}
      {id === 'tarjeta-sanitaria' && <TarjetaSanitariaScene />}
      {id === 'medico-cabecera' && <MedicoCabeceraScene />}
      {id === 'hospital-urgencias' && <HospitalUrgenciasScene />}
      {id === 'medicinas-descuento' && <MedicinasDescuentoScene />}
      {id === 'listas-espera' && <ListasEsperaScene />}
      {id === 'fiestas-altar' && <FiestasAltarScene />}
      {id === 'fiestas-espana' && <FiestasEspanaScene />}
      {id === 'espanol-mapa' && <EspanolMapaScene />}
      {id === 'espanol-vocab' && <EspanolVocabScene />}
      {id === 'ritmos-caribe' && <RitmosCaribeScene />}
      {id === 'ritmos-baile' && <RitmosBaileScene />}
      {id === 'publica-vs-privada' && <PublicaVsPrivadaScene />}
      {id === 'derecho-universal' && <DerechoUniversalScene />}
      {id === 'financiacion-impuestos' && <FinanciacionImpuestosScene />}
      {id === 'argentina-salud' && <ArgentinaSaludScene />}
      {id === 'argentina-barrio' && <ArgentinaBarrioScene />}
      {id === 'ceramica-taller' && <CeramicaTallerScene />}
      {id === 'dibujo-cuaderno' && <DibujoCuadernoScene />}
      {id === 'arcilla-horno' && <ArcillaHornoScene />}
      {id === 'argentina-universidad' && <ArgentinaUniversidadScene />}
    </svg>
  );
}

/* 1. Spanish Centro de Salud — Mediterranean flat editorial architecture */
function CentroSaludScene() {
  return (
    <>
      <rect width="400" height="300" fill="#DBEAFE" />
      {/* Sunlit Mediterranean sky arc */}
      <circle cx="332" cy="64" r="34" fill="#FDE047" />
      <circle cx="332" cy="64" r="46" fill="#FEF08A" opacity="0.45" />
      {/* Soft geometric clouds */}
      <rect x="44" y="48" width="76" height="20" rx="10" fill="#FFFFFF" opacity="0.9" />
      <rect x="64" y="38" width="44" height="18" rx="9" fill="#FFFFFF" opacity="0.9" />
      <rect x="208" y="64" width="58" height="15" rx="7.5" fill="#FFFFFF" opacity="0.8" />

      {/* Ground plaza */}
      <rect x="0" y="232" width="400" height="68" fill="#FEF3C7" />
      <rect x="0" y="232" width="400" height="8" fill="#FDE68A" />
      <line x1="0" y1="262" x2="400" y2="262" stroke="#F59E0B" strokeOpacity="0.2" strokeWidth="2" />

      {/* Background warm Spanish apartment block */}
      <rect x="24" y="138" width="66" height="94" rx="4" fill="#FDBA74" />
      <rect x="20" y="132" width="74" height="10" rx="3" fill="#EA580C" />
      <rect x="36" y="154" width="14" height="22" rx="2" fill="#FFF7ED" />
      <rect x="62" y="154" width="14" height="22" rx="2" fill="#FFF7ED" />
      <rect x="36" y="188" width="14" height="22" rx="2" fill="#FFF7ED" />
      <rect x="62" y="188" width="14" height="22" rx="2" fill="#FFF7ED" />

      {/* Main Centro de Salud building */}
      <rect x="96" y="108" width="214" height="124" rx="8" fill="#FFFFFF" />
      {/* Building subtle side shadow */}
      <rect x="282" y="108" width="28" height="124" rx="4" fill="#E0F2FE" />
      {/* Terracotta architectural roof band */}
      <rect x="90" y="98" width="226" height="16" rx="5" fill="#EA580C" />
      <rect x="96" y="114" width="214" height="6" fill="#0284C7" />

      {/* Upper windows */}
      <rect x="114" y="132" width="38" height="28" rx="4" fill="#38BDF8" />
      <rect x="164" y="132" width="38" height="28" rx="4" fill="#38BDF8" />
      <rect x="214" y="132" width="38" height="28" rx="4" fill="#38BDF8" />
      <line x1="133" y1="132" x2="133" y2="160" stroke="#FFFFFF" strokeWidth="2.5" />
      <line x1="183" y1="132" x2="183" y2="160" stroke="#FFFFFF" strokeWidth="2.5" />
      <line x1="233" y1="132" x2="233" y2="160" stroke="#FFFFFF" strokeWidth="2.5" />

      {/* Medical cross emblem badge */}
      <rect x="262" y="128" width="34" height="34" rx="8" fill="#10B981" />
      <rect x="275" y="135" width="8" height="20" rx="2" fill="#FFFFFF" />
      <rect x="269" y="141" width="20" height="8" rx="2" fill="#FFFFFF" />

      {/* Entrance canopy & sliding glass doors */}
      <rect x="148" y="176" width="86" height="8" rx="3" fill="#1D4ED8" />
      <rect x="156" y="184" width="70" height="48" rx="3" fill="#0EA5E9" />
      <rect x="162" y="188" width="27" height="44" fill="#BAE6FD" />
      <rect x="193" y="188" width="27" height="44" fill="#E0F2FE" />

      {/* Side ground windows */}
      <rect x="114" y="182" width="26" height="28" rx="4" fill="#7DD3FC" />
      <rect x="242" y="182" width="26" height="28" rx="4" fill="#7DD3FC" />

      {/* Mediterranean trees */}
      <rect x="342" y="194" width="8" height="38" rx="3" fill="#92400E" />
      <circle cx="346" cy="176" r="24" fill="#0D9488" />
      <circle cx="334" cy="184" r="16" fill="#14B8A6" />
      <circle cx="358" cy="182" r="15" fill="#0F766E" />

      <rect x="52" y="206" width="6" height="26" rx="2" fill="#92400E" />
      <circle cx="55" cy="196" r="16" fill="#10B981" />

      {/* Pathway stripe */}
      <polygon points="158,232 224,232 252,300 130,300" fill="#FFFFFF" opacity="0.65" />
    </>
  );
}

/* 2. Comunidades Autónomas — Colorful geometric mosaic of Spain's regions */
function ComunidadScene() {
  return (
    <>
      <rect width="400" height="300" fill="#EFF6FF" />
      {/* Subtle architectural grid */}
      <g stroke="#BFDBFE" strokeWidth="1.5" opacity="0.6">
        <line x1="80" y1="0" x2="80" y2="300" />
        <line x1="160" y1="0" x2="160" y2="300" />
        <line x1="240" y1="0" x2="240" y2="300" />
        <line x1="320" y1="0" x2="320" y2="300" />
        <line x1="0" y1="75" x2="400" y2="75" />
        <line x1="0" y1="150" x2="400" y2="150" />
        <line x1="0" y1="225" x2="400" y2="225" />
      </g>

      {/* Stylized geometric mosaic of Iberian regions */}
      <g transform="translate(86, 46)">
        {/* Galicia / North-West */}
        <polygon points="10,20 68,14 62,64 16,68" fill="#0EA5E9" stroke="#FFFFFF" strokeWidth="4" strokeLinejoin="round" />
        {/* Asturias / Cantabria / País Vasco */}
        <polygon points="68,14 150,16 144,58 62,64" fill="#14B8A6" stroke="#FFFFFF" strokeWidth="4" strokeLinejoin="round" />
        {/* Aragón / Cataluña */}
        <polygon points="150,16 226,34 206,96 144,86 144,58" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="4" strokeLinejoin="round" />
        {/* Castilla y León */}
        <polygon points="16,68 144,58 144,108 42,118" fill="#2563EB" stroke="#FFFFFF" strokeWidth="4" strokeLinejoin="round" />
        {/* Madrid (central highlight) */}
        <polygon points="94,96 132,96 126,128 88,128" fill="#F97316" stroke="#FFFFFF" strokeWidth="4" strokeLinejoin="round" />
        {/* Extremadura */}
        <polygon points="42,118 90,114 86,164 46,162" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="4" strokeLinejoin="round" />
        {/* Castilla-La Mancha */}
        <polygon points="90,114 166,104 162,158 86,164" fill="#FBBF24" stroke="#FFFFFF" strokeWidth="4" strokeLinejoin="round" />
        {/* Valencia / Murcia */}
        <polygon points="166,104 206,96 184,168 152,168 162,158" fill="#10B981" stroke="#FFFFFF" strokeWidth="4" strokeLinejoin="round" />
        {/* Andalucía */}
        <polygon points="46,162 184,168 158,208 66,204" fill="#6366F1" stroke="#FFFFFF" strokeWidth="4" strokeLinejoin="round" />
        {/* Baleares */}
        <circle cx="222" cy="126" r="10" fill="#F97316" stroke="#FFFFFF" strokeWidth="3" />
        <circle cx="238" cy="118" r="5" fill="#F97316" stroke="#FFFFFF" strokeWidth="2" />
        {/* Canarias (bottom-left inset) */}
        <rect x="-42" y="176" width="62" height="32" rx="8" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="2" />
        <circle cx="-24" cy="192" r="6" fill="#0EA5E9" />
        <circle cx="-8" cy="194" r="7" fill="#14B8A6" />
        <circle cx="8" cy="190" r="5" fill="#F59E0B" />

        {/* Central health pin */}
        <circle cx="110" cy="112" r="20" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="3" />
        <rect x="106" y="102" width="8" height="20" rx="2" fill="#10B981" />
        <rect x="100" y="108" width="20" height="8" rx="2" fill="#10B981" />
      </g>
    </>
  );
}

/* 3. Sanidad pública & Impuestos — State columns + euro coins -> green health shield */
function SanidadPublicaScene() {
  return (
    <>
      <rect width="400" height="300" fill="#ECFDF5" />
      {/* Decorative soft circles */}
      <circle cx="86" cy="82" r="66" fill="#D1FAE5" />
      <circle cx="322" cy="224" r="78" fill="#DBEAFE" opacity="0.8" />

      {/* Left: El Estado (clean civic columns building) */}
      <g transform="translate(46, 86)">
        <polygon points="56,0 112,30 0,30" fill="#1D4ED8" />
        <rect x="6" y="30" width="100" height="10" rx="2" fill="#3B82F6" />
        <rect x="16" y="40" width="12" height="62" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="2" />
        <rect x="40" y="40" width="12" height="62" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="2" />
        <rect x="64" y="40" width="12" height="62" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="2" />
        <rect x="88" y="40" width="12" height="62" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="2" />
        <rect x="2" y="102" width="108" height="12" rx="3" fill="#1E40AF" />
        <rect x="-4" y="114" width="120" height="10" rx="3" fill="#2563EB" />
      </g>

      {/* Middle: Golden tax coins & flow arrow */}
      <path
        d="M 168 148 Q 204 114 238 144"
        fill="none"
        stroke="#0D9488"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray="8 8"
      />
      <polygon points="234,132 250,148 228,154" fill="#0D9488" />

      {/* Coins stack */}
      <g transform="translate(174, 168)">
        <ellipse cx="26" cy="40" rx="22" ry="8" fill="#D97706" />
        <rect x="4" y="30" width="44" height="10" fill="#F59E0B" />
        <ellipse cx="26" cy="30" rx="22" ry="8" fill="#FBBF24" />
        <rect x="4" y="18" width="44" height="12" fill="#F59E0B" />
        <ellipse cx="26" cy="18" rx="22" ry="8" fill="#FDE047" />
        <text
          x="26"
          y="22"
          textAnchor="middle"
          fontSize="13"
          fontWeight="700"
          fill="#92400E"
          fontFamily="sans-serif"
        >
          €
        </text>
      </g>

      {/* Right: Public health shield */}
      <g transform="translate(256, 78)">
        <path
          d="M 52 8 L 98 26 L 98 78 C 98 112 76 134 52 146 C 28 134 6 112 6 78 L 6 26 Z"
          fill="#10B981"
          stroke="#FFFFFF"
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <rect x="44" y="48" width="16" height="52" rx="4" fill="#FFFFFF" />
        <rect x="26" y="66" width="52" height="16" rx="4" fill="#FFFFFF" />
      </g>
    </>
  );
}

/* 4. Sanidad privada — Modern corporate clinic tower + insurance shield + payment card */
function SanidadPrivadaScene() {
  return (
    <>
      <rect width="400" height="300" fill="#FFF7ED" />
      <circle cx="318" cy="78" r="68" fill="#FFEDD5" />
      <circle cx="88" cy="230" r="64" fill="#E0E7FF" />

      {/* Corporate glass building */}
      <g transform="translate(56, 54)">
        <rect x="0" y="20" width="118" height="176" rx="10" fill="#312E81" />
        <rect x="92" y="20" width="26" height="176" rx="6" fill="#4338CA" />
        {/* Glass facade grid */}
        {[0, 1, 2, 3, 4].map((row) => (
          <g key={row} transform={`translate(14, ${38 + row * 28})`}>
            <rect x="0" y="0" width="24" height="16" rx="3" fill="#93C5FD" />
            <rect x="32" y="0" width="24" height="16" rx="3" fill="#BAE6FD" />
            <rect x="64" y="0" width="24" height="16" rx="3" fill="#60A5FA" />
          </g>
        ))}
        {/* Roof emblem */}
        <rect x="34" y="0" width="50" height="22" rx="6" fill="#F97316" />
        <rect x="56" y="5" width="6" height="12" rx="1.5" fill="#FFFFFF" />
        <rect x="53" y="8" width="12" height="6" rx="1.5" fill="#FFFFFF" />
      </g>

      {/* Private insurance card */}
      <g transform="translate(194, 96)">
        <rect x="6" y="10" width="154" height="96" rx="14" fill="#FDBA74" opacity="0.45" />
        <rect x="0" y="0" width="154" height="96" rx="14" fill="#FFFFFF" stroke="#F97316" strokeWidth="3" />
        <rect x="0" y="0" width="154" height="28" rx="12" fill="#F97316" />
        <rect x="0" y="16" width="154" height="12" fill="#F97316" />
        {/* Gold chip & bars */}
        <rect x="18" y="44" width="26" height="20" rx="4" fill="#FBBF24" />
        <rect x="56" y="46" width="76" height="7" rx="3.5" fill="#CBD5E1" />
        <rect x="56" y="60" width="52" height="7" rx="3.5" fill="#E2E8F0" />
        {/* Euro badge */}
        <circle cx="128" cy="72" r="14" fill="#EA580C" />
        <text
          x="128"
          y="77"
          textAnchor="middle"
          fontSize="15"
          fontWeight="700"
          fill="#FFFFFF"
          fontFamily="sans-serif"
        >
          €
        </text>
      </g>

      {/* Small receipt / visit tag */}
      <g transform="translate(212, 212)">
        <rect x="0" y="0" width="120" height="36" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
        <circle cx="22" cy="18" r="8" fill="#10B981" />
        <path d="M 18 18 L 21 21 L 26 15" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="40" y="11" width="62" height="6" rx="3" fill="#475569" />
        <rect x="40" y="21" width="42" height="5" rx="2.5" fill="#94A3B8" />
      </g>
    </>
  );
}

/* 5. Tarjeta Sanitaria — Sleek angled Spanish health card, zero gibberish text */
function TarjetaSanitariaScene() {
  return (
    <>
      <rect width="400" height="300" fill="#E0F2FE" />
      {/* Abstract warm sunlit shapes */}
      <circle cx="64" cy="240" r="78" fill="#BAE6FD" />
      <circle cx="348" cy="54" r="64" fill="#FEF08A" opacity="0.7" />
      <rect x="284" y="216" width="84" height="52" rx="12" fill="#99F6E4" opacity="0.65" />

      {/* Soft drop shadow under tilted card */}
      <g transform="rotate(-7 200 154)">
        <rect x="64" y="84" width="280" height="168" rx="18" fill="#0369A1" opacity="0.18" />
        {/* Card body */}
        <rect x="56" y="70" width="280" height="168" rx="18" fill="#0284C7" />
        {/* Teal diagonal accent panel */}
        <path d="M 224 70 L 318 70 Q 336 70 336 88 L 336 220 Q 336 238 318 238 L 194 238 Z" fill="#0D9488" />
        {/* Crisp white top stripe */}
        <rect x="56" y="70" width="280" height="44" rx="16" fill="#FFFFFF" />
        <rect x="56" y="96" width="280" height="18" fill="#FFFFFF" />

        {/* Medical cross emblem in top left */}
        <rect x="74" y="80" width="24" height="24" rx="6" fill="#2563EB" />
        <rect x="83" y="85" width="6" height="14" rx="1.5" fill="#FFFFFF" />
        <rect x="79" y="89" width="14" height="6" rx="1.5" fill="#FFFFFF" />

        {/* Clean minimal header bars (no fake text) */}
        <rect x="110" y="84" width="112" height="7" rx="3.5" fill="#1E3A8A" />
        <rect x="110" y="96" width="76" height="5" rx="2.5" fill="#94A3B8" />

        {/* Spanish warm color stripe accent */}
        <rect x="278" y="84" width="38" height="4" rx="2" fill="#EF4444" />
        <rect x="278" y="90" width="38" height="6" rx="2" fill="#FACC15" />
        <rect x="278" y="98" width="38" height="4" rx="2" fill="#EF4444" />

        {/* Gold EMV smart chip */}
        <rect x="76" y="132" width="40" height="30" rx="6" fill="#FBBF24" />
        <line x1="76" y1="147" x2="116" y2="147" stroke="#B45309" strokeWidth="1.5" />
        <line x1="96" y1="132" x2="96" y2="162" stroke="#B45309" strokeWidth="1.5" />

        {/* Clean patient ID bars */}
        <rect x="76" y="180" width="106" height="8" rx="4" fill="#E0F2FE" />
        <rect x="76" y="198" width="78" height="6" rx="3" fill="#7DD3FC" />
        <rect x="76" y="212" width="54" height="6" rx="3" fill="#7DD3FC" opacity="0.8" />

        {/* Patient avatar silhouette circle */}
        <circle cx="282" cy="174" r="32" fill="#FFFFFF" opacity="0.22" />
        <circle cx="282" cy="164" r="11" fill="#FFFFFF" />
        <path d="M 262 194 C 264 180 300 180 302 194" fill="#FFFFFF" />
      </g>
    </>
  );
}

/* 6. Médico de cabecera & Derivación — Stethoscope + referral pad flat-lay */
function MedicoCabeceraScene() {
  return (
    <>
      <rect width="400" height="300" fill="#F0FDFA" />
      {/* Warm geometric desk shapes */}
      <circle cx="332" cy="240" r="76" fill="#CCFBF1" />
      <circle cx="70" cy="64" r="56" fill="#FEF3C7" />

      {/* White referral clipboard / derivación */}
      <g transform="translate(154, 42)">
        <rect x="8" y="10" width="166" height="214" rx="14" fill="#0F766E" opacity="0.14" />
        <rect x="0" y="0" width="166" height="214" rx="14" fill="#FFFFFF" stroke="#14B8A6" strokeWidth="3" />
        {/* Top metal clip */}
        <rect x="52" y="-10" width="62" height="24" rx="8" fill="#1D4ED8" />
        <circle cx="83" cy="2" r="4" fill="#FFFFFF" />

        {/* Header cross + line */}
        <rect x="22" y="32" width="24" height="24" rx="6" fill="#CCFBF1" />
        <rect x="31" y="37" width="6" height="14" rx="1.5" fill="#0D9488" />
        <rect x="27" y="41" width="14" height="6" rx="1.5" fill="#0D9488" />
        <rect x="56" y="37" width="82" height="7" rx="3.5" fill="#1E293B" />
        <rect x="56" y="49" width="54" height="5" rx="2.5" fill="#94A3B8" />

        {/* Checklist lines */}
        <rect x="22" y="76" width="122" height="7" rx="3.5" fill="#E2E8F0" />
        <rect x="22" y="92" width="96" height="7" rx="3.5" fill="#E2E8F0" />
        <rect x="22" y="108" width="110" height="7" rx="3.5" fill="#E2E8F0" />

        {/* Visual Derivación block: General -> Arrow -> Specialist */}
        <rect x="18" y="134" width="130" height="58" rx="10" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="2" />
        <circle cx="44" cy="163" r="14" fill="#2563EB" />
        <rect x="41" y="156" width="6" height="14" rx="1.5" fill="#FFFFFF" />
        <rect x="37" y="160" width="14" height="6" rx="1.5" fill="#FFFFFF" />

        <path d="M 66 163 L 94 163" stroke="#F97316" strokeWidth="4" strokeLinecap="round" />
        <polygon points="90,155 104,163 90,171" fill="#F97316" />

        <circle cx="122" cy="163" r="14" fill="#F59E0B" />
        <polygon
          points="122,154 124.7,160 131,160.5 126.2,164.6 127.7,171 122,167.6 116.3,171 117.8,164.6 113,160.5 119.3,160"
          fill="#FFFFFF"
        />
      </g>

      {/* Clean cobalt stethoscope on the left */}
      <g transform="translate(38, 62)">
        {/* Earpieces */}
        <path
          d="M 26 16 C 14 16 12 46 28 68 C 44 90 66 90 82 68 C 98 46 96 16 84 16"
          fill="none"
          stroke="#1E40AF"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <circle cx="28" cy="16" r="7" fill="#0F172A" />
        <circle cx="82" cy="16" r="7" fill="#0F172A" />
        {/* Tube curve */}
        <path
          d="M 55 86 L 55 136 C 55 174 18 182 18 150 C 18 130 34 124 44 124"
          fill="none"
          stroke="#2563EB"
          strokeWidth="9"
          strokeLinecap="round"
        />
        {/* Chestpiece diaphragm */}
        <circle cx="54" cy="124" r="18" fill="#FFFFFF" stroke="#1E40AF" strokeWidth="5" />
        <circle cx="54" cy="124" r="7" fill="#38BDF8" />
      </g>

      {/* Minimal terracotta succulent accent bottom-right */}
      <g transform="translate(332, 198)">
        <ellipse cx="22" cy="24" rx="14" ry="18" fill="#10B981" />
        <ellipse cx="10" cy="28" rx="10" ry="13" fill="#059669" />
        <ellipse cx="34" cy="28" rx="10" ry="13" fill="#34D399" />
        <polygon points="4,34 40,34 34,64 10,64" fill="#EA580C" />
        <rect x="2" y="30" width="40" height="8" rx="3" fill="#F97316" />
      </g>
    </>
  );
}

/* 7. Hospital & Urgencias — Modern hospital + stylized ambulance */
function HospitalUrgenciasScene() {
  return (
    <>
      <rect width="400" height="300" fill="#EFF6FF" />
      {/* Sky & ground */}
      <rect x="0" y="232" width="400" height="68" fill="#CBD5E1" />
      <rect x="0" y="232" width="400" height="8" fill="#94A3B8" />
      <line x1="20" y1="266" x2="380" y2="266" stroke="#FFFFFF" strokeWidth="4" strokeDasharray="24 18" />

      {/* Hospital main tower */}
      <rect x="132" y="46" width="218" height="186" rx="10" fill="#FFFFFF" stroke="#BFDBFE" strokeWidth="3" />
      <rect x="314" y="46" width="36" height="186" rx="6" fill="#DBEAFE" />

      {/* Bold red-coral emergency cross sign on roof */}
      <rect x="206" y="22" width="68" height="44" rx="10" fill="#EF4444" />
      <rect x="235" y="30" width="10" height="28" rx="2.5" fill="#FFFFFF" />
      <rect x="226" y="39" width="28" height="10" rx="2.5" fill="#FFFFFF" />

      {/* Hospital window grid */}
      {[0, 1, 2].map((row) => (
        <g key={row} transform={`translate(152, ${82 + row * 34})`}>
          <rect x="0" y="0" width="32" height="22" rx="4" fill="#38BDF8" />
          <rect x="44" y="0" width="32" height="22" rx="4" fill="#38BDF8" />
          <rect x="88" y="0" width="32" height="22" rx="4" fill="#38BDF8" />
          <rect x="132" y="0" width="22" height="22" rx="4" fill="#60A5FA" />
        </g>
      ))}

      {/* Emergency entrance bay */}
      <rect x="224" y="182" width="74" height="50" rx="4" fill="#1D4ED8" />
      <rect x="234" y="192" width="24" height="40" fill="#BAE6FD" />
      <rect x="264" y="192" width="24" height="40" fill="#E0F2FE" />
      <rect x="218" y="176" width="86" height="8" rx="3" fill="#EF4444" />

      {/* Stylized European ambulance in foreground left */}
      <g transform="translate(34, 154)">
        {/* Roof siren beacon */}
        <rect x="92" y="-10" width="20" height="12" rx="5" fill="#2563EB" />
        <circle cx="102" cy="-14" r="14" fill="#3B82F6" opacity="0.22" />

        {/* Ambulance body */}
        <path
          d="M 10 0 L 122 0 Q 134 0 140 12 L 160 40 L 164 46 Q 170 52 170 62 L 170 80 Q 170 86 164 86 L 10 86 Q 4 86 4 80 L 4 8 Q 4 0 10 0 Z"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="2.5"
        />
        {/* Windshield */}
        <polygon points="118,12 136,12 152,40 118,40" fill="#38BDF8" />
        {/* High-vis amber & coral stripe */}
        <rect x="4" y="54" width="166" height="10" fill="#F59E0B" />
        <rect x="4" y="64" width="166" height="6" fill="#EF4444" />

        {/* Emergency cross on ambulance side */}
        <rect x="48" y="14" width="12" height="32" rx="3" fill="#EF4444" />
        <rect x="38" y="24" width="32" height="12" rx="3" fill="#EF4444" />

        {/* Wheels */}
        <circle cx="42" cy="86" r="16" fill="#1E293B" />
        <circle cx="42" cy="86" r="7" fill="#CBD5E1" />
        <circle cx="136" cy="86" r="16" fill="#1E293B" />
        <circle cx="136" cy="86" r="7" fill="#CBD5E1" />
      </g>
    </>
  );
}

/* 8. Medicinas con descuento — Spanish green Farmacia cross + medicine boxes + % tag */
function MedicinasDescuentoScene() {
  return (
    <>
      <rect width="400" height="300" fill="#ECFDF5" />
      <circle cx="122" cy="116" r="84" fill="#D1FAE5" />
      <circle cx="322" cy="212" r="74" fill="#FEF3C7" />

      {/* Iconic Spanish glowing green pharmacy cross */}
      <g transform="translate(52, 42)">
        <rect x="34" y="0" width="42" height="110" rx="10" fill="#10B981" />
        <rect x="0" y="34" width="110" height="42" rx="10" fill="#10B981" />
        <rect x="44" y="12" width="22" height="86" rx="6" fill="#34D399" />
        <rect x="12" y="44" width="86" height="22" rx="6" fill="#34D399" />
      </g>

      {/* Medicine box 1 (tall cobalt) */}
      <g transform="translate(154, 114)">
        <rect x="0" y="0" width="88" height="130" rx="10" fill="#2563EB" />
        <rect x="0" y="0" width="88" height="34" rx="10" fill="#60A5FA" />
        <rect x="0" y="22" width="88" height="12" fill="#60A5FA" />
        <rect x="14" y="50" width="60" height="44" rx="8" fill="#FFFFFF" />
        {/* Pill icon inside box label */}
        <rect x="26" y="64" width="36" height="16" rx="8" fill="#14B8A6" />
        <rect x="44" y="64" width="18" height="16" rx="8" fill="#F59E0B" />
        <rect x="14" y="106" width="44" height="6" rx="3" fill="#BFDBFE" />
      </g>

      {/* Medicine box 2 (horizontal coral) */}
      <g transform="translate(76, 178)">
        <rect x="0" y="0" width="112" height="68" rx="10" fill="#FFFFFF" stroke="#F97316" strokeWidth="3" />
        <rect x="0" y="0" width="32" height="68" rx="8" fill="#F97316" />
        <rect x="44" y="18" width="52" height="8" rx="4" fill="#1E293B" />
        <rect x="44" y="34" width="38" height="6" rx="3" fill="#94A3B8" />
        <circle cx="16" cy="34" r="8" fill="#FFFFFF" />
      </g>

      {/* Blister pack of capsules */}
      <g transform="translate(262, 162)">
        <rect x="0" y="0" width="82" height="92" rx="10" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2.5" />
        {[0, 1, 2].map((r) => (
          <g key={r} transform={`translate(14, ${16 + r * 24})`}>
            <rect x="0" y="0" width="22" height="12" rx="6" fill="#0EA5E9" />
            <rect x="11" y="0" width="11" height="12" rx="6" fill="#BAE6FD" />
            <rect x="32" y="0" width="22" height="12" rx="6" fill="#10B981" />
            <rect x="43" y="0" width="11" height="12" rx="6" fill="#A7F3D0" />
          </g>
        ))}
      </g>

      {/* Sunny amber discount tag (-40%) */}
      <g transform="rotate(10 294 94)">
        <path
          d="M 234 62 L 328 62 L 352 94 L 328 126 L 234 126 Q 222 126 222 114 L 222 74 Q 222 62 234 62 Z"
          fill="#F59E0B"
          stroke="#FFFFFF"
          strokeWidth="4"
        />
        <circle cx="332" cy="94" r="6" fill="#FFFFFF" />
        <text
          x="274"
          y="104"
          textAnchor="middle"
          fontSize="30"
          fontWeight="800"
          fill="#FFFFFF"
          fontFamily="sans-serif"
        >
          %
        </text>
      </g>
    </>
  );
}

/* 9. Listas de espera / Pocos médicos / Mucha gente — Clock + calendar + waiting line */
function ListasEsperaScene() {
  return (
    <>
      <rect width="400" height="300" fill="#FFFBEB" />
      {/* Warm background accents */}
      <circle cx="94" cy="96" r="70" fill="#FEF3C7" />
      <rect x="0" y="246" width="400" height="54" fill="#FDE68A" opacity="0.55" />

      {/* Wall Clock */}
      <g transform="translate(56, 36)">
        <circle cx="46" cy="46" r="42" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="6" />
        <circle cx="46" cy="46" r="4" fill="#1E293B" />
        {/* Clock ticks */}
        <line x1="46" y1="12" x2="46" y2="18" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
        <line x1="46" y1="74" x2="46" y2="80" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
        <line x1="12" y1="46" x2="18" y2="46" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
        <line x1="74" y1="46" x2="80" y2="46" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
        {/* Hands */}
        <line x1="46" y1="46" x2="46" y2="24" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
        <line x1="46" y1="46" x2="66" y2="54" stroke="#EA580C" strokeWidth="3.5" strokeLinecap="round" />
      </g>

      {/* Calendar sheet showing waiting days */}
      <g transform="translate(174, 34)">
        <rect x="0" y="10" width="112" height="86" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
        <rect x="0" y="10" width="112" height="24" rx="8" fill="#EF4444" />
        <rect x="0" y="24" width="112" height="10" fill="#EF4444" />
        <rect x="24" y="2" width="10" height="18" rx="4" fill="#1E293B" />
        <rect x="78" y="2" width="10" height="18" rx="4" fill="#1E293B" />
        {/* Calendar day grid */}
        {[0, 1, 2].map((row) =>
          [0, 1, 2, 3].map((col) => {
            const isMarked = row === 2 && col === 3;
            return (
              <rect
                key={`${row}-${col}`}
                x={14 + col * 23}
                y={44 + row * 16}
                width="16"
                height="10"
                rx="3"
                fill={isMarked ? '#F97316' : '#E2E8F0'}
              />
            );
          })
        )}
      </g>

      {/* Single clinic consultation door on the right (pocos médicos) */}
      <g transform="translate(314, 118)">
        <rect x="0" y="0" width="60" height="128" rx="6" fill="#FFFFFF" stroke="#2563EB" strokeWidth="3" />
        <rect x="18" y="20" width="24" height="24" rx="6" fill="#DBEAFE" />
        <rect x="27" y="25" width="6" height="14" rx="1.5" fill="#2563EB" />
        <rect x="23" y="29" width="14" height="6" rx="1.5" fill="#2563EB" />
        <circle cx="12" cy="72" r="4" fill="#F59E0B" />
      </g>

      {/* Row of stylized waiting silhouettes (mucha gente) */}
      {[
        { x: 46, color: '#2563EB', h: 52 },
        { x: 90, color: '#0D9488', h: 56 },
        { x: 134, color: '#F97316', h: 50 },
        { x: 178, color: '#6366F1', h: 58 },
        { x: 222, color: '#0284C7', h: 52 },
        { x: 266, color: '#EC4899', h: 54 },
      ].map((person) => (
        <g key={person.x} transform={`translate(${person.x}, ${246 - person.h - 24})`}>
          <circle cx="14" cy="12" r="11" fill={person.color} />
          <path
            d={`M 2 ${person.h + 24} L 2 34 Q 2 24 14 24 Q 26 24 26 34 L 26 ${person.h + 24} Z`}
            fill={person.color}
            opacity="0.92"
          />
        </g>
      ))}
    </>
  );
}

/* 10. Fiestas Altar — Día de Muertos marigolds, papel picado, candles & framed photo */
function FiestasAltarScene() {
  return (
    <>
      <rect width="400" height="300" fill="#FFF7ED" />
      <circle cx="200" cy="148" r="106" fill="#FFEDD5" />

      {/* Festive papel picado banner along top */}
      <path d="M 0 36 Q 200 66 400 36" fill="none" stroke="#9A3412" strokeWidth="2.5" />
      {[
        { x: 24, y: 40, color: '#EC4899' },
        { x: 96, y: 49, color: '#0EA5E9' },
        { x: 168, y: 53, color: '#F59E0B' },
        { x: 240, y: 49, color: '#10B981' },
        { x: 312, y: 40, color: '#8B5CF6' },
      ].map((flag) => (
        <g key={flag.x} transform={`translate(${flag.x}, ${flag.y})`}>
          <path d="M 0 0 L 58 0 L 58 34 L 44 26 L 29 36 L 14 26 L 0 34 Z" fill={flag.color} />
          <circle cx="29" cy="14" r="5" fill="#FFFFFF" opacity="0.85" />
        </g>
      ))}

      {/* Two-tier colorful altar */}
      <rect x="64" y="216" width="272" height="58" rx="8" fill="#7C3AED" />
      <rect x="64" y="216" width="272" height="14" rx="4" fill="#F59E0B" />
      <rect x="112" y="168" width="176" height="48" rx="6" fill="#0D9488" />
      <rect x="112" y="168" width="176" height="10" rx="3" fill="#FBBF24" />

      {/* Framed portrait of loved ones (personas queridas) */}
      <g transform="translate(162, 92)">
        <rect x="0" y="0" width="76" height="82" rx="10" fill="#F59E0B" />
        <rect x="8" y="8" width="60" height="66" rx="6" fill="#FFFBEB" />
        <circle cx="38" cy="31" r="12" fill="#FB923C" />
        <path d="M 18 64 C 20 47 56 47 58 64 Z" fill="#0284C7" />
      </g>

      {/* Warm glowing candles */}
      {[128, 256].map((cx) => (
        <g key={cx} transform={`translate(${cx}, 128)`}>
          <rect x="0" y="12" width="16" height="28" rx="3" fill="#FFFFFF" stroke="#FDE68A" strokeWidth="2" />
          <path d="M 8 0 Q 14 8 8 14 Q 2 8 8 0 Z" fill="#F97316" />
          <circle cx="8" cy="8" r="3" fill="#FEF08A" />
        </g>
      ))}

      {/* Marigold flowers (flores de cempasúchil) */}
      {[92, 134, 266, 308].map((fx) => (
        <g key={fx} transform={`translate(${fx}, 206)`}>
          <circle cx="0" cy="0" r="14" fill="#F97316" />
          <circle cx="0" cy="0" r="9" fill="#FBBF24" />
          <circle cx="0" cy="0" r="4" fill="#EA580C" />
        </g>
      ))}
    </>
  );
}

/* 11. Fiestas España & Perú — Archway, Tomatina tomatoes, Pamplona scarf & Inca Sun */
function FiestasEspanaScene() {
  return (
    <>
      <rect width="400" height="300" fill="#FEF3C7" />
      {/* Golden Inca Sun (Inti Raymi) top right */}
      <g transform="translate(318, 68)">
        <circle cx="0" cy="0" r="38" fill="#FDE047" opacity="0.5" />
        <circle cx="0" cy="0" r="24" fill="#F59E0B" />
        <circle cx="0" cy="0" r="14" fill="#FDE047" />
      </g>

      {/* Sunlit Spanish street plaza & Andalusian arch */}
      <rect x="0" y="226" width="400" height="74" fill="#FED7AA" />
      <rect x="52" y="76" width="182" height="150" rx="12" fill="#FFFFFF" stroke="#FDBA74" strokeWidth="3" />
      <path d="M 94 226 L 94 148 A 49 49 0 0 1 192 148 L 192 226 Z" fill="#0284C7" />
      <path d="M 106 226 L 106 154 A 37 37 0 0 1 180 154 L 180 226 Z" fill="#38BDF8" />
      {/* Roof tiles */}
      <rect x="44" y="64" width="198" height="16" rx="5" fill="#EA580C" />

      {/* Festive La Tomatina bright red tomatoes */}
      {[
        { x: 274, y: 194, r: 22 },
        { x: 320, y: 210, r: 20 },
        { x: 298, y: 156, r: 17 },
      ].map((t) => (
        <g key={`${t.x}-${t.y}`} transform={`translate(${t.x}, ${t.y})`}>
          <circle cx="0" cy="0" r={t.r} fill="#EF4444" />
          <circle cx={-t.r * 0.28} cy={-t.r * 0.25} r={t.r * 0.22} fill="#FCA5A5" opacity="0.7" />
          <path d="M -6 -16 Q 0 -24 6 -16 L 0 -11 Z" fill="#16A34A" />
        </g>
      ))}

      {/* Pamplona red pañuelo accent bottom-left */}
      <polygon points="30,226 112,226 71,274" fill="#DC2626" />
      <polygon points="48,226 94,226 71,254" fill="#EF4444" />
    </>
  );
}

/* 12. Español de España y América Latina — Atlantic bridge + speech bubbles */
function EspanolMapaScene() {
  return (
    <>
      <rect width="400" height="300" fill="#E0F2FE" />
      <circle cx="200" cy="150" r="118" fill="#BAE6FD" opacity="0.55" />

      {/* Left: Stylized Latin America silhouette */}
      <path
        d="M 54 68 L 116 74 L 136 122 L 154 156 L 122 252 L 96 254 L 84 188 L 62 146 L 44 106 Z"
        fill="#14B8A6"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* Right: Stylized Spain silhouette */}
      <polygon
        points="268,94 348,88 356,144 330,176 276,174 260,136"
        fill="#F59E0B"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeLinejoin="round"
      />

      {/* Connecting curved dashed arc across the Atlantic */}
      <path
        d="M 140 132 Q 204 82 266 124"
        fill="none"
        stroke="#2563EB"
        strokeWidth="4"
        strokeDasharray="8 7"
        strokeLinecap="round"
      />
      <path
        d="M 146 184 Q 208 224 274 176"
        fill="none"
        stroke="#0D9488"
        strokeWidth="4"
        strokeDasharray="8 7"
        strokeLinecap="round"
      />

      {/* Speech bubble 1: América Latina (ustedes / vos) */}
      <g transform="translate(116, 48)">
        <rect x="0" y="0" width="114" height="44" rx="14" fill="#FFFFFF" stroke="#0D9488" strokeWidth="3" />
        <text
          x="57"
          y="27"
          textAnchor="middle"
          fontSize="14"
          fontWeight="700"
          fill="#0F766E"
          fontFamily="sans-serif"
        >
          ustedes · vos
        </text>
      </g>

      {/* Speech bubble 2: España (vosotros) */}
      <g transform="translate(216, 204)">
        <rect x="0" y="0" width="110" height="44" rx="14" fill="#FFFFFF" stroke="#EA580C" strokeWidth="3" />
        <text
          x="55"
          y="27"
          textAnchor="middle"
          fontSize="14"
          fontWeight="700"
          fill="#C2410C"
          fontFamily="sans-serif"
        >
          vosotros
        </text>
      </g>
    </>
  );
}

/* 13. Español Vocabulario — ordenador/computadora, coche/carro, zumo/jugo */
function EspanolVocabScene() {
  return (
    <>
      <rect width="400" height="300" fill="#EFF6FF" />

      {/* 3 clean icon tiles showing vocabulary variants */}
      {/* Tile 1: Laptop (ordenador / computadora) */}
      <g transform="translate(30, 56)">
        <rect x="0" y="0" width="106" height="186" rx="16" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="3" />
        <rect x="18" y="34" width="70" height="46" rx="6" fill="#2563EB" />
        <rect x="24" y="40" width="58" height="34" rx="3" fill="#BAE6FD" />
        <rect x="10" y="84" width="86" height="8" rx="4" fill="#1E3A8A" />
        <rect x="18" y="114" width="70" height="22" rx="6" fill="#FEF3C7" />
        <text x="53" y="129" textAnchor="middle" fontSize="11" fontWeight="700" fill="#B45309" fontFamily="sans-serif">
          ordenador
        </text>
        <rect x="12" y="144" width="82" height="22" rx="6" fill="#CCFBF1" />
        <text x="53" y="159" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F766E" fontFamily="sans-serif">
          computadora
        </text>
      </g>

      {/* Tile 2: Car (coche / carro) */}
      <g transform="translate(148, 56)">
        <rect x="0" y="0" width="106" height="186" rx="16" fill="#FFFFFF" stroke="#5EEAD4" strokeWidth="3" />
        <path d="M 22 68 L 32 46 L 74 46 L 84 68 Z" fill="#0EA5E9" />
        <rect x="16" y="64" width="74" height="22" rx="7" fill="#0284C7" />
        <circle cx="32" cy="88" r="9" fill="#1E293B" />
        <circle cx="74" cy="88" r="9" fill="#1E293B" />
        <rect x="20" y="114" width="66" height="22" rx="6" fill="#FEF3C7" />
        <text x="53" y="129" textAnchor="middle" fontSize="12" fontWeight="700" fill="#B45309" fontFamily="sans-serif">
          coche
        </text>
        <rect x="20" y="144" width="66" height="22" rx="6" fill="#CCFBF1" />
        <text x="53" y="159" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F766E" fontFamily="sans-serif">
          carro
        </text>
      </g>

      {/* Tile 3: Orange juice (zumo / jugo) */}
      <g transform="translate(266, 56)">
        <rect x="0" y="0" width="106" height="186" rx="16" fill="#FFFFFF" stroke="#FDBA74" strokeWidth="3" />
        <polygon points="34,36 72,36 66,92 40,92" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="3" />
        <polygon points="38,52 68,52 64,89 42,89" fill="#F97316" />
        <line x1="60" y1="22" x2="54" y2="52" stroke="#10B981" strokeWidth="4" strokeLinecap="round" />
        <rect x="20" y="114" width="66" height="22" rx="6" fill="#FEF3C7" />
        <text x="53" y="129" textAnchor="middle" fontSize="12" fontWeight="700" fill="#B45309" fontFamily="sans-serif">
          zumo
        </text>
        <rect x="20" y="144" width="66" height="22" rx="6" fill="#CCFBF1" />
        <text x="53" y="159" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F766E" fontFamily="sans-serif">
          jugo
        </text>
      </g>
    </>
  );
}

/* 14. Ritmos Caribe — Vinyl record, maracas, bright musical notes */
function RitmosCaribeScene() {
  return (
    <>
      <rect width="400" height="300" fill="#F0FDFA" />
      <circle cx="316" cy="76" r="72" fill="#FEF08A" opacity="0.65" />
      <circle cx="82" cy="236" r="76" fill="#CCFBF1" />

      {/* Stylized vinyl record */}
      <g transform="translate(154, 154)">
        <circle cx="0" cy="0" r="92" fill="#1E293B" />
        <circle cx="0" cy="0" r="74" fill="none" stroke="#334155" strokeWidth="3" />
        <circle cx="0" cy="0" r="56" fill="none" stroke="#334155" strokeWidth="3" />
        <circle cx="0" cy="0" r="36" fill="#F97316" />
        <circle cx="0" cy="0" r="24" fill="#FBBF24" />
        <circle cx="0" cy="0" r="8" fill="#FFFFFF" />
      </g>

      {/* Festive Caribbean maracas */}
      <g transform="translate(278, 128) rotate(20)">
        <ellipse cx="22" cy="28" rx="22" ry="28" fill="#14B8A6" />
        <rect x="2" y="22" width="40" height="8" fill="#FDE047" />
        <rect x="17" y="54" width="10" height="54" rx="5" fill="#92400E" />
      </g>

      {/* Musical notes */}
      <g fill="#2563EB">
        <circle cx="294" cy="82" r="10" />
        <rect x="301" y="38" width="6" height="44" rx="3" />
        <circle cx="334" cy="72" r="10" />
        <rect x="341" y="28" width="6" height="44" rx="3" />
        <polygon points="301,38 347,28 347,38 301,48" />
      </g>
    </>
  );
}

/* 15. Ritmos Baile — Andalusian Spanish guitar & coral flamenco fan */
function RitmosBaileScene() {
  return (
    <>
      <rect width="400" height="300" fill="#FFF1F2" />
      <circle cx="122" cy="148" r="96" fill="#FFE4E6" />
      <circle cx="310" cy="212" r="74" fill="#FEF3C7" />

      {/* Acoustic Spanish Guitar */}
      <g transform="translate(116, 162) rotate(-24)">
        <rect x="-8" y="-128" width="16" height="106" rx="4" fill="#78350F" />
        <rect x="-12" y="-144" width="24" height="22" rx="4" fill="#451A03" />
        <circle cx="0" cy="-16" r="34" fill="#F59E0B" />
        <circle cx="0" cy="36" r="46" fill="#EA580C" />
        <circle cx="0" cy="-6" r="15" fill="#451A03" stroke="#FEF08A" strokeWidth="4" />
        <rect x="-16" y="34" width="32" height="8" rx="3" fill="#451A03" />
      </g>

      {/* Flamenco coral-red fan (abanico) */}
      <g transform="translate(274, 202)">
        <path d="M 0 0 L -74 -58 A 94 94 0 0 1 74 -58 Z" fill="#EF4444" />
        <path d="M 0 0 L -56 -44 A 72 72 0 0 1 56 -44 Z" fill="#F97316" />
        <path d="M 0 0 L -34 -26 A 44 44 0 0 1 34 -26 Z" fill="#FDE047" />
        <circle cx="0" cy="0" r="8" fill="#7C2D12" />
      </g>

      {/* Energetic rhythm waves */}
      <path d="M 232 68 Q 254 50 276 68 Q 298 86 320 68" fill="none" stroke="#EC4899" strokeWidth="5" strokeLinecap="round" />
      <path d="M 244 92 Q 266 74 288 92 Q 310 110 332 92" fill="none" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
    </>
  );
}

/* 16. Sanidad Pública vs Privada — Split comparison editorial illustration */
function PublicaVsPrivadaScene() {
  return (
    <>
      {/* Left half: Public healthcare (sky blue) */}
      <rect x="0" y="0" width="200" height="300" fill="#DBEAFE" />
      <rect x="0" y="232" width="200" height="68" fill="#BFDBFE" />
      {/* Right half: Private healthcare (warm amber/cream) */}
      <rect x="200" y="0" width="200" height="300" fill="#FEF3C7" />
      <rect x="200" y="232" width="200" height="68" fill="#FDE68A" />
      {/* Clean central divider */}
      <line x1="200" y1="0" x2="200" y2="300" stroke="#FFFFFF" strokeWidth="4" />

      {/* Public Hospital building on left */}
      <rect x="34" y="102" width="132" height="130" rx="10" fill="#FFFFFF" />
      <rect x="34" y="102" width="132" height="22" rx="6" fill="#2563EB" />
      <rect x="82" y="64" width="36" height="36" rx="9" fill="#10B981" />
      <rect x="96" y="71" width="8" height="22" rx="2" fill="#FFFFFF" />
      <rect x="89" y="78" width="22" height="8" rx="2" fill="#FFFFFF" />
      <rect x="52" y="138" width="28" height="24" rx="4" fill="#93C5FD" />
      <rect x="86" y="138" width="28" height="24" rx="4" fill="#93C5FD" />
      <rect x="120" y="138" width="28" height="24" rx="4" fill="#93C5FD" />
      <rect x="82" y="178" width="36" height="54" rx="5" fill="#1D4ED8" />
      {/* Public label badge */}
      <rect x="52" y="246" width="96" height="28" rx="14" fill="#1D4ED8" />
      <text x="100" y="264" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="sans-serif">
        PÚBLICA
      </text>

      {/* Private Clinic + fast calendar badge on right */}
      <rect x="234" y="108" width="132" height="124" rx="10" fill="#FFFFFF" />
      <rect x="234" y="108" width="132" height="18" rx="6" fill="#0F766E" />
      <rect x="252" y="140" width="96" height="28" rx="6" fill="#CCFBF1" />
      <rect x="262" y="150" width="44" height="8" rx="4" fill="#0D9488" />
      {/* Private Insurance Card floating top right */}
      <rect x="282" y="54" width="88" height="54" rx="9" fill="#F59E0B" />
      <rect x="294" y="68" width="22" height="14" rx="3" fill="#FEF3C7" />
      <rect x="294" y="90" width="54" height="6" rx="3" fill="#FFFFFF" opacity="0.9" />
      <rect x="278" y="182" width="44" height="50" rx="5" fill="#0F766E" />
      {/* Private label badge */}
      <rect x="252" y="246" width="96" height="28" rx="14" fill="#0F766E" />
      <text x="300" y="264" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="sans-serif">
        PRIVADA
      </text>

      {/* Center comparison emblem */}
      <circle cx="200" cy="150" r="22" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="3" />
      <text x="200" y="155" textAnchor="middle" fill="#1E293B" fontSize="13" fontWeight="800" fontFamily="sans-serif">
        VS
      </text>
    </>
  );
}

/* 17. Derecho Universal — Diverse residents, family, and Tarjeta Sanitaria shield */
function DerechoUniversalScene() {
  return (
    <>
      <rect width="400" height="300" fill="#ECFEFF" />
      <circle cx="326" cy="74" r="68" fill="#BAE6FD" opacity="0.55" />
      <circle cx="72" cy="240" r="76" fill="#FEF3C7" opacity="0.7" />
      <rect x="0" y="236" width="400" height="64" fill="#E0F2FE" />

      {/* Central protective universal healthcare shield */}
      <path
        d="M 200 38 L 274 64 L 274 134 C 274 186 242 220 200 236 C 158 220 126 186 126 134 L 126 64 Z"
        fill="#FFFFFF"
        stroke="#0284C7"
        strokeWidth="5"
      />
      <path
        d="M 200 52 L 260 73 L 260 132 C 260 176 234 205 200 220 C 166 205 140 176 140 132 L 140 73 Z"
        fill="#E0F2FE"
      />
      {/* Heart + medical cross inside shield */}
      <rect x="190" y="96" width="20" height="58" rx="5" fill="#10B981" />
      <rect x="171" y="115" width="58" height="20" rx="5" fill="#10B981" />

      {/* Left resident silhouette */}
      <circle cx="76" cy="146" r="20" fill="#F59E0B" />
      <path d="M 46 236 C 46 196 58 176 76 176 C 94 176 106 196 106 236 Z" fill="#2563EB" />

      {/* Right resident + child silhouettes */}
      <circle cx="316" cy="142" r="20" fill="#EA580C" />
      <path d="M 286 236 C 286 194 298 174 316 174 C 334 174 346 194 346 236 Z" fill="#0D9488" />
      <circle cx="358" cy="176" r="14" fill="#FBBF24" />
      <path d="M 338 236 C 338 210 346 198 358 198 C 370 198 378 210 378 236 Z" fill="#F97316" />

      {/* European Health Card mini-badge at bottom center */}
      <rect x="134" y="246" width="132" height="36" rx="10" fill="#1D4ED8" />
      <circle cx="156" cy="264" r="9" fill="#FDE047" />
      <rect x="174" y="258" width="76" height="6" rx="3" fill="#FFFFFF" />
      <rect x="174" y="268" width="50" height="5" rx="2.5" fill="#93C5FD" />
    </>
  );
}

/* 18. Financiación por Impuestos — Taxes flowing into public healthcare budget */
function FinanciacionImpuestosScene() {
  return (
    <>
      <rect width="400" height="300" fill="#F0F9FF" />
      <circle cx="96" cy="84" r="76" fill="#FEF3C7" opacity="0.7" />
      <circle cx="322" cy="218" r="82" fill="#CCFBF1" opacity="0.65" />

      {/* Left: Euro tax coins stack */}
      <g transform="translate(46, 108)">
        <ellipse cx="44" cy="112" rx="36" ry="12" fill="#D97706" />
        <rect x="8" y="96" width="72" height="16" fill="#F59E0B" />
        <ellipse cx="44" cy="96" rx="36" ry="12" fill="#FBBF24" />

        <rect x="8" y="76" width="72" height="16" fill="#F59E0B" />
        <ellipse cx="44" cy="76" rx="36" ry="12" fill="#FDE047" />

        <circle cx="44" cy="40" r="28" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="4" />
        <text x="44" y="49" textAnchor="middle" fill="#FFFFFF" fontSize="26" fontWeight="800" fontFamily="sans-serif">
          €
        </text>
      </g>

      {/* Curved flow arrows from taxes to public hospital */}
      <path
        d="M 134 152 Q 186 112 226 144"
        fill="none"
        stroke="#0284C7"
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray="10 8"
      />
      <polygon points="224,132 242,148 220,154" fill="#0284C7" />

      {/* Right: Public hospital + budget bars */}
      <rect x="246" y="72" width="118" height="148" rx="12" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="3" />
      <rect x="246" y="72" width="118" height="26" rx="8" fill="#2563EB" />
      {/* Medical cross */}
      <rect x="299" y="112" width="12" height="36" rx="3" fill="#10B981" />
      <rect x="287" y="124" width="36" height="12" rx="3" fill="#10B981" />
      {/* Budget allocation bars */}
      <rect x="264" y="164" width="82" height="10" rx="5" fill="#E0F2FE" />
      <rect x="264" y="164" width="64" height="10" rx="5" fill="#0284C7" />
      <rect x="264" y="182" width="82" height="10" rx="5" fill="#E0F2FE" />
      <rect x="264" y="182" width="48" height="10" rx="5" fill="#14B8A6" />
      <rect x="264" y="200" width="82" height="10" rx="5" fill="#E0F2FE" />
      <rect x="264" y="200" width="72" height="10" rx="5" fill="#F59E0B" />

      {/* Bottom ribbon */}
      <rect x="44" y="246" width="312" height="28" rx="14" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="2" />
      <text x="200" y="264" textAnchor="middle" fill="#1E3A8A" fontSize="11.5" fontWeight="700" fontFamily="sans-serif">
        IMPUESTOS → PRESUPUESTO → SANIDAD
      </text>
    </>
  );
}

/* 19. Sistema de Salud en Argentina — Modern Argentine public hospital with celeste/white/sun accents */
function ArgentinaSaludScene() {
  return (
    <>
      <rect width="400" height="300" fill="#EFF6FF" />
      <rect width="400" height="224" fill="#DBEAFE" />
      {/* Golden Sol de Mayo sun */}
      <circle cx="332" cy="64" r="28" fill="#F59E0B" />
      <circle cx="332" cy="64" r="38" fill="#FDE047" opacity="0.45" />
      {/* Soft clouds */}
      <rect x="38" y="48" width="76" height="18" rx="9" fill="#FFFFFF" opacity="0.9" />
      <rect x="56" y="38" width="44" height="16" rx="8" fill="#FFFFFF" opacity="0.9" />
      {/* Ground plaza */}
      <rect x="0" y="224" width="400" height="76" fill="#E0F2FE" />
      <rect x="0" y="224" width="400" height="8" fill="#7DD3FC" />

      {/* Main Argentine Hospital building */}
      <rect x="86" y="94" width="228" height="130" rx="10" fill="#FFFFFF" />
      {/* Argentine celeste-white-celeste architectural cornice */}
      <rect x="86" y="94" width="228" height="7" rx="2" fill="#38BDF8" />
      <rect x="86" y="101" width="228" height="7" fill="#F8FAFC" />
      <rect x="86" y="108" width="228" height="7" fill="#38BDF8" />

      {/* Medical cross badge on top */}
      <rect x="180" y="50" width="40" height="40" rx="10" fill="#0284C7" />
      <rect x="195" y="58" width="10" height="24" rx="2.5" fill="#FFFFFF" />
      <rect x="188" y="65" width="24" height="10" rx="2.5" fill="#FFFFFF" />

      {/* Windows */}
      <rect x="106" y="128" width="38" height="26" rx="5" fill="#7DD3FC" />
      <rect x="156" y="128" width="38" height="26" rx="5" fill="#7DD3FC" />
      <rect x="206" y="128" width="38" height="26" rx="5" fill="#7DD3FC" />
      <rect x="256" y="128" width="38" height="26" rx="5" fill="#7DD3FC" />

      {/* Main entrance */}
      <rect x="158" y="170" width="84" height="54" rx="6" fill="#1D4ED8" />
      <rect x="172" y="180" width="24" height="44" rx="3" fill="#E0F2FE" />
      <rect x="204" y="180" width="24" height="44" rx="3" fill="#E0F2FE" />

      {/* Jacaranda / Buenos Aires boulevard trees */}
      <circle cx="48" cy="182" r="24" fill="#818CF8" />
      <circle cx="38" cy="174" r="14" fill="#A5B4FC" />
      <rect x="44" y="198" width="8" height="26" rx="3" fill="#78350F" />

      <circle cx="352" cy="182" r="24" fill="#818CF8" />
      <circle cx="362" cy="174" r="14" fill="#A5B4FC" />
      <rect x="348" y="198" width="8" height="26" rx="3" fill="#78350F" />

      {/* Bottom badge */}
      <rect x="106" y="248" width="188" height="28" rx="14" fill="#0284C7" />
      <text x="200" y="266" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="sans-serif">
        ARGENTINA · SALUD
      </text>
    </>
  );
}

/* 20. Salita de Barrio — Argentine primary care neighborhood clinic */
function ArgentinaBarrioScene() {
  return (
    <>
      <rect width="400" height="300" fill="#F0F9FF" />
      <circle cx="78" cy="64" r="28" fill="#FDE047" />
      {/* Neighborhood ground & trees */}
      <rect x="0" y="226" width="400" height="74" fill="#DBEAFE" />
      <circle cx="68" cy="192" r="26" fill="#34D399" />
      <rect x="64" y="206" width="8" height="24" rx="3" fill="#92400E" />
      <circle cx="332" cy="192" r="26" fill="#34D399" />
      <rect x="328" y="206" width="8" height="24" rx="3" fill="#92400E" />

      {/* Local neighborhood salita */}
      <rect x="116" y="132" width="168" height="96" rx="8" fill="#FFFFFF" />
      <rect x="112" y="122" width="176" height="14" rx="4" fill="#0284C7" />
      <rect x="184" y="96" width="32" height="32" rx="8" fill="#10B981" />
      <rect x="196" y="102" width="8" height="20" rx="2" fill="#FFFFFF" />
      <rect x="190" y="108" width="20" height="8" rx="2" fill="#FFFFFF" />

      {/* Door & windows */}
      <rect x="182" y="172" width="36" height="56" rx="4" fill="#2563EB" />
      <rect x="132" y="160" width="34" height="26" rx="4" fill="#BAE6FD" />
      <rect x="234" y="160" width="34" height="26" rx="4" fill="#BAE6FD" />

      {/* Label ribbon */}
      <rect x="128" y="248" width="144" height="26" rx="13" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="2" />
      <text x="200" y="265" textAnchor="middle" fill="#1E3A8A" fontSize="11.5" fontWeight="700" fontFamily="sans-serif">
        SALITA DE BARRIO
      </text>
    </>
  );
}

/* 21. Taller de Cerámica — Sunlit pottery studio with terracotta vases & wheel */
function CeramicaTallerScene() {
  return (
    <>
      <rect width="400" height="300" fill="#FFF7ED" />
      {/* Warm sunlit studio window */}
      <rect x="34" y="28" width="136" height="122" rx="10" fill="#E0F2FE" stroke="#FDBA74" strokeWidth="4" />
      <line x1="102" y1="28" x2="102" y2="150" stroke="#FDBA74" strokeWidth="4" />
      <line x1="34" y1="88" x2="170" y2="88" stroke="#FDBA74" strokeWidth="4" />
      <circle cx="136" cy="58" r="16" fill="#FDE047" />

      {/* Wooden shelf with handmade ceramic vessels */}
      <rect x="200" y="96" width="166" height="10" rx="4" fill="#B45309" />
      {/* Terracotta amphora */}
      <ellipse cx="236" cy="76" rx="16" ry="20" fill="#EA580C" />
      <rect x="228" y="48" width="16" height="14" rx="4" fill="#C2410C" />
      <rect x="225" y="45" width="22" height="5" rx="2.5" fill="#EA580C" />
      {/* Glazed sky-blue mug */}
      <rect x="274" y="64" width="26" height="32" rx="5" fill="#0284C7" />
      <path d="M300 72 C311 72 311 88 300 88" fill="none" stroke="#0284C7" strokeWidth="4" />
      {/* Cream stoneware bowl */}
      <path d="M320 74 Q338 102 356 74 Z" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" />

      {/* Potter's workbench */}
      <rect x="0" y="206" width="400" height="94" fill="#FED7AA" />
      <rect x="0" y="200" width="400" height="12" fill="#D97706" />

      {/* Potter's wheel & wet clay vase in progress */}
      <rect x="132" y="182" width="136" height="18" rx="6" fill="#475569" />
      <rect x="164" y="172" width="72" height="12" rx="5" fill="#94A3B8" />
      <path
        d="M178 172 C170 152 176 130 186 116 L214 116 C224 130 230 152 222 172 Z"
        fill="#C2410C"
      />
      <ellipse cx="200" cy="116" rx="15" ry="5" fill="#7C2D12" />

      {/* Brushes & clay carving tools jar */}
      <rect x="52" y="160" width="38" height="40" rx="6" fill="#0D9488" />
      <rect x="60" y="128" width="5" height="34" rx="2" fill="#92400E" transform="rotate(-10 62 145)" />
      <rect x="70" y="124" width="5" height="38" rx="2" fill="#78350F" />
      <rect x="79" y="132" width="5" height="30" rx="2" fill="#B45309" transform="rotate(10 81 147)" />

      {/* Bottom studio label */}
      <rect x="114" y="238" width="172" height="28" rx="14" fill="#9A3412" />
      <text x="200" y="256" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="sans-serif">
        TALLER DE CERÁMICA
      </text>
    </>
  );
}

/* 22. Cuaderno de Dibujo — Sketchbook, pencils & botanical sprout */
function DibujoCuadernoScene() {
  return (
    <>
      <rect width="400" height="300" fill="#FEFCE8" />
      <circle cx="332" cy="64" r="40" fill="#FEF08A" opacity="0.65" />

      {/* Desk surface */}
      <rect x="0" y="218" width="400" height="82" fill="#FDE68A" />

      {/* Open sketchbook */}
      <rect x="64" y="64" width="240" height="162" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
      <line x1="184" y1="64" x2="184" y2="226" stroke="#CBD5E1" strokeWidth="3" />

      {/* Left page: sketch lines */}
      <line x1="86" y1="98" x2="160" y2="98" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
      <line x1="86" y1="116" x2="152" y2="116" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />
      <line x1="86" y1="134" x2="162" y2="134" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />
      {/* Small vase doodle */}
      <ellipse cx="122" cy="178" rx="18" ry="22" fill="none" stroke="#EA580C" strokeWidth="3" />
      <line x1="112" y1="158" x2="132" y2="158" stroke="#EA580C" strokeWidth="3" />

      {/* Right page: sprouting plant illustration */}
      <path d="M244 198 C244 162 244 134 244 114" fill="none" stroke="#15803D" strokeWidth="4" strokeLinecap="round" />
      <path d="M244 156 C220 144 214 126 232 122 C244 120 246 138 244 156 Z" fill="#22C55E" />
      <path d="M244 140 C268 128 276 110 258 106 C246 104 242 122 244 140 Z" fill="#4ADE80" />

      {/* Diagonal artist pencil */}
      <g transform="rotate(-24 316 154)">
        <rect x="306" y="76" width="16" height="134" rx="3" fill="#F59E0B" />
        <rect x="306" y="76" width="16" height="18" rx="3" fill="#FB7185" />
        <polygon points="306,210 322,210 314,230" fill="#FDE68A" />
        <polygon points="311,222 317,222 314,230" fill="#1E293B" />
      </g>

      {/* Label pill */}
      <rect x="120" y="246" width="160" height="26" rx="13" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="2" />
      <text x="200" y="263" textAnchor="middle" fill="#92400E" fontSize="11.5" fontWeight="700" fontFamily="sans-serif">
        DIBUJO Y CREACIÓN
      </text>
    </>
  );
}

/* 23. Arcilla Fría y Horno — Ceramic kiln, tools & handmade bowls */
function ArcillaHornoScene() {
  return (
    <>
      <rect width="400" height="300" fill="#FFFBEB" />
      <rect x="0" y="218" width="400" height="82" fill="#E2E8F0" />

      {/* Ceramic kiln (horno) on the left */}
      <rect x="46" y="74" width="138" height="148" rx="12" fill="#475569" />
      <rect x="58" y="88" width="114" height="84" rx="8" fill="#1E293B" />
      {/* Warm kiln glow inside */}
      <rect x="68" y="98" width="94" height="64" rx="5" fill="#F97316" />
      <rect x="76" y="106" width="78" height="48" rx="4" fill="#FDBA74" />
      {/* Kiln shelves & firing pots */}
      <line x1="76" y1="132" x2="154" y2="132" stroke="#9A3412" strokeWidth="3" />
      <ellipse cx="102" cy="122" rx="10" ry="9" fill="#C2410C" />
      <ellipse cx="130" cy="121" rx="9" ry="10" fill="#EA580C" />
      <rect x="92" y="138" width="22" height="14" rx="3" fill="#9A3412" />
      <rect x="122" y="136" width="18" height="16" rx="4" fill="#C2410C" />
      {/* Kiln control dials */}
      <circle cx="82" cy="196" r="8" fill="#F59E0B" />
      <circle cx="108" cy="196" r="8" fill="#38BDF8" />
      <rect x="132" y="188" width="34" height="16" rx="4" fill="#0F172A" />

      {/* Right side: sculpting table with clay & tools */}
      <rect x="212" y="176" width="152" height="12" rx="4" fill="#B45309" />
      <rect x="224" y="188" width="10" height="34" fill="#92400E" />
      <rect x="342" y="188" width="10" height="34" fill="#92400E" />

      {/* Cold clay sculpture & handmade cups */}
      <path d="M236 176 C236 144 268 144 268 176 Z" fill="#D6D3D1" stroke="#78716C" strokeWidth="2.5" />
      <ellipse cx="304" cy="154" rx="18" ry="22" fill="#0EA5E9" />
      <rect x="294" y="126" width="20" height="12" rx="4" fill="#0284C7" />
      <circle cx="342" cy="162" r="14" fill="#EA580C" />

      {/* Bottom label */}
      <rect x="116" y="246" width="168" height="26" rx="13" fill="#EA580C" />
      <text x="200" y="263" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700" fontFamily="sans-serif">
        ARCILLA Y HORNO
      </text>
    </>
  );
}

/* 24. Universidad de Arte en Argentina — Sunlit celeste arches & open ceramic notebook */
function ArgentinaUniversidadScene() {
  return (
    <>
      <rect width="400" height="300" fill="#EFF6FF" />
      <rect width="400" height="222" fill="#DBEAFE" />
      {/* Warm Argentine Sol de Mayo */}
      <circle cx="332" cy="60" r="26" fill="#F59E0B" />
      <circle cx="332" cy="60" r="36" fill="#FDE047" opacity="0.45" />
      {/* Soft clouds */}
      <rect x="38" y="46" width="76" height="16" rx="8" fill="#FFFFFF" opacity="0.9" />

      {/* Courtyard floor */}
      <rect x="0" y="222" width="400" height="78" fill="#E0F2FE" />
      <rect x="0" y="222" width="400" height="7" fill="#38BDF8" />

      {/* Classical university facade */}
      <rect x="74" y="106" width="252" height="116" rx="8" fill="#FFFFFF" />
      <polygon points="64,108 200,56 336,108" fill="#0284C7" />
      <polygon points="88,104 200,66 312,104" fill="#BAE6FD" />

      {/* Columns & arches */}
      <rect x="94" y="114" width="14" height="108" fill="#E2E8F0" />
      <rect x="152" y="114" width="14" height="108" fill="#E2E8F0" />
      <rect x="234" y="114" width="14" height="108" fill="#E2E8F0" />
      <rect x="292" y="114" width="14" height="108" fill="#E2E8F0" />

      {/* Central open archway with terracotta ceramic emblem */}
      <path d="M176 222 L176 146 A24 24 0 0 1 224 146 L224 222 Z" fill="#1D4ED8" />
      <ellipse cx="200" cy="184" rx="13" ry="17" fill="#F97316" />
      <rect x="193" y="162" width="14" height="9" rx="3" fill="#EA580C" />

      {/* Argentine flag stripe banner */}
      <rect x="108" y="248" width="184" height="28" rx="14" fill="#0284C7" />
      <text x="200" y="266" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700" fontFamily="sans-serif">
        UNIVERSIDAD · ARGENTINA
      </text>
    </>
  );
}




