/*
 * Super Tobias (Jogos do Tobias) — Ilustrações SVG vetoriais (100% offline)
 * Criado com Google Antigravity
 * Motor utilizado nesta atualização/publicação: Gemini Helium (Medium)
 */
// Ilustrações SVG vetoriais embutidas (100% offline e super nítidas no iPad)
window.TobiasArt = (() => {
  const scenes = [
    {
      name: 'Super-Herói Voador',
      svg: `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="heroSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#1D4ED8"/>
            <stop offset="65%" stop-color="#38BDF8"/>
            <stop offset="100%" stop-color="#FDE047"/>
          </linearGradient>
        </defs>
        <rect width="400" height="400" fill="url(#heroSky)"/>
        <circle cx="322" cy="74" r="46" fill="#FDE047"/>
        <circle cx="322" cy="74" r="62" fill="#FEF08A" opacity="0.35"/>
        <ellipse cx="95" cy="78" rx="44" ry="18" fill="#FFFFFF" opacity="0.9"/>
        <ellipse cx="128" cy="72" rx="28" ry="16" fill="#FFFFFF" opacity="0.9"/>
        <!-- Prédios da cidade -->
        <rect x="0" y="292" width="66" height="108" fill="#1E3A8A"/>
        <rect x="58" y="256" width="70" height="144" fill="#1D4ED8"/>
        <rect x="122" y="302" width="62" height="98" fill="#1E40AF"/>
        <rect x="234" y="274" width="74" height="126" fill="#1E3A8A"/>
        <rect x="302" y="242" width="98" height="158" fill="#1D4ED8"/>
        <rect x="74" y="274" width="12" height="14" rx="2" fill="#FDE047"/>
        <rect x="98" y="274" width="12" height="14" rx="2" fill="#FDE047"/>
        <rect x="74" y="302" width="12" height="14" rx="2" fill="#FDE047"/>
        <rect x="320" y="264" width="14" height="16" rx="2" fill="#FDE047"/>
        <rect x="348" y="264" width="14" height="16" rx="2" fill="#FDE047"/>
        <rect x="320" y="296" width="14" height="16" rx="2" fill="#FDE047"/>
        <rect x="252" y="296" width="12" height="14" rx="2" fill="#FEF08A"/>
        <rect x="276" y="296" width="12" height="14" rx="2" fill="#FEF08A"/>
        <!-- Linhas de velocidade -->
        <path d="M26 196 L92 196" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" opacity="0.7"/>
        <path d="M40 226 L108 226" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="0.6"/>
        <!-- Capa vermelha -->
        <path d="M168 188 L64 164 Q88 218 118 248 L192 224 Z" fill="#EF233C"/>
        <path d="M170 194 L92 178 Q108 212 132 232 L188 214 Z" fill="#D90429"/>
        <!-- Corpo e braço estendido -->
        <path d="M150 228 L120 264" stroke="#1D4ED8" stroke-width="24" stroke-linecap="round"/>
        <circle cx="114" cy="270" r="13" fill="#EF233C"/>
        <ellipse cx="196" cy="204" rx="46" ry="30" transform="rotate(-18 196 204)" fill="#2563EB"/>
        <path d="M226 184 L286 154" stroke="#2563EB" stroke-width="22" stroke-linecap="round"/>
        <circle cx="294" cy="150" r="14" fill="#FBBF24"/>
        <!-- Emblema de raio no peito -->
        <polygon points="204,186 190,206 200,206 194,222 214,200 202,200" fill="#FDE047"/>
        <!-- Cabeça com máscara -->
        <circle cx="222" cy="146" r="34" fill="#FFCCB0"/>
        <path d="M190 138 Q222 106 254 134 Q248 114 222 110 Q196 112 190 138 Z" fill="#3B2F2F"/>
        <path d="M192 136 Q222 128 254 136 L252 154 Q238 148 222 156 Q206 148 192 154 Z" fill="#EF233C"/>
        <ellipse cx="210" cy="145" rx="7" ry="6" fill="#FFFFFF"/>
        <ellipse cx="235" cy="145" rx="7" ry="6" fill="#FFFFFF"/>
        <circle cx="212" cy="145" r="3" fill="#1E293B"/>
        <circle cx="237" cy="145" r="3" fill="#1E293B"/>
        <path d="M210 164 Q224 176 238 164" fill="none" stroke="#9A3412" stroke-width="4" stroke-linecap="round"/>
      </svg>`
    },
    {
      name: 'Escudo da Vitória',
      svg: `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="powBg" cx="50%" cy="50%" r="70%">
            <stop offset="0%" stop-color="#FEF08A"/>
            <stop offset="55%" stop-color="#38BDF8"/>
            <stop offset="100%" stop-color="#1E3A8A"/>
          </radialGradient>
        </defs>
        <rect width="400" height="400" fill="url(#powBg)"/>
        <!-- Raios de HQ -->
        <g fill="#FFFFFF" opacity="0.24">
          <polygon points="200,200 140,0 260,0"/>
          <polygon points="200,200 400,100 400,230"/>
          <polygon points="200,200 280,400 120,400"/>
          <polygon points="200,200 0,250 0,110"/>
        </g>
        <!-- Escudo circular clássico de herói -->
        <circle cx="200" cy="200" r="144" fill="#DC2626" stroke="#7F1D1D" stroke-width="8"/>
        <circle cx="200" cy="200" r="110" fill="#FFFFFF"/>
        <circle cx="200" cy="200" r="78" fill="#DC2626"/>
        <circle cx="200" cy="200" r="50" fill="#2563EB"/>
        <polygon points="200,154 212,186 246,186 218,206 229,238 200,218 171,238 182,206 154,186 188,186" fill="#FFFFFF"/>
        <!-- Estrelinhas de brilho -->
        <polygon points="62,74 68,88 82,92 68,98 62,112 56,98 42,92 56,88" fill="#FDE047"/>
        <polygon points="340,86 346,98 358,102 346,106 340,118 334,106 322,102 334,98" fill="#FDE047"/>
        <polygon points="74,316 80,328 92,332 80,336 74,348 68,336 56,332 68,328" fill="#FFFFFF"/>
      </svg>`
    },
    {
      name: 'Heroína das Estrelas',
      svg: `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="nightHero" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#312E81"/>
            <stop offset="100%" stop-color="#7E22CE"/>
          </linearGradient>
        </defs>
        <rect width="400" height="400" fill="url(#nightHero)"/>
        <path d="M84 52 A38 38 0 1 0 112 110 A30 30 0 1 1 84 52 Z" fill="#FDE047"/>
        <circle cx="290" cy="64" r="6" fill="#FEF08A"/>
        <circle cx="348" cy="126" r="8" fill="#FFFFFF"/>
        <circle cx="52" cy="168" r="6" fill="#FFFFFF"/>
        <circle cx="332" cy="212" r="5" fill="#FDE047"/>
        <circle cx="152" cy="54" r="5" fill="#FFFFFF"/>
        <!-- Nuvem fofa embaixo -->
        <ellipse cx="110" cy="348" rx="84" ry="38" fill="#FFFFFF" opacity="0.92"/>
        <ellipse cx="212" cy="356" rx="92" ry="42" fill="#FFFFFF" opacity="0.95"/>
        <ellipse cx="306" cy="348" rx="84" ry="36" fill="#FFFFFF" opacity="0.92"/>
        <!-- Capa rosa -->
        <path d="M196 196 L104 268 Q154 294 202 288 L216 206 Z" fill="#EC4899"/>
        <path d="M204 196 L296 268 Q246 294 198 288 L184 206 Z" fill="#DB2777"/>
        <!-- Corpo heroína -->
        <rect x="166" y="192" width="68" height="84" rx="28" fill="#F43F5E"/>
        <rect x="164" y="236" width="72" height="14" rx="6" fill="#FDE047"/>
        <polygon points="200,202 206,216 220,218 209,226 212,238 200,231 188,238 191,226 180,218 194,216" fill="#FDE047"/>
        <!-- Cabeça e tiara -->
        <circle cx="200" cy="144" r="44" fill="#FFD6BA"/>
        <path d="M154 140 Q154 88 200 88 Q246 88 246 140 Q246 116 220 112 Q180 112 154 140 Z" fill="#4A2511"/>
        <path d="M160 120 Q200 104 240 120 L236 130 Q200 118 164 130 Z" fill="#FDE047"/>
        <polygon points="200,104 206,116 218,118 208,125 210,136 200,130 190,136 192,125 182,118 194,116" fill="#EF233C"/>
        <circle cx="184" cy="148" r="5" fill="#1E293B"/>
        <circle cx="216" cy="148" r="5" fill="#1E293B"/>
        <path d="M186 168 Q200 180 214 168" fill="none" stroke="#9A3412" stroke-width="4" stroke-linecap="round"/>
      </svg>`
    },
    {
      name: 'Robô Guardião',
      svg: `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="400" fill="#DBEAFE"/>
        <circle cx="200" cy="200" r="158" fill="#BFDBFE"/>
        <!-- Antena -->
        <rect x="194" y="34" width="12" height="40" rx="6" fill="#64748B"/>
        <circle cx="200" cy="30" r="16" fill="#FDE047" stroke="#F59E0B" stroke-width="5"/>
        <!-- Braços -->
        <rect x="66" y="182" width="44" height="106" rx="22" fill="#2563EB"/>
        <rect x="290" y="182" width="44" height="106" rx="22" fill="#2563EB"/>
        <circle cx="88" cy="296" r="22" fill="#EF233C"/>
        <circle cx="312" cy="296" r="22" fill="#EF233C"/>
        <!-- Cabeça -->
        <rect x="122" y="72" width="156" height="96" rx="28" fill="#EF233C" stroke="#991B1B" stroke-width="6"/>
        <rect x="142" y="96" width="116" height="44" rx="16" fill="#0F172A"/>
        <circle cx="172" cy="118" r="12" fill="#38BDF8"/>
        <circle cx="228" cy="118" r="12" fill="#38BDF8"/>
        <rect x="176" y="150" width="48" height="8" rx="4" fill="#FDE047"/>
        <!-- Tronco -->
        <rect x="108" y="176" width="184" height="148" rx="30" fill="#2563EB" stroke="#1E3A8A" stroke-width="6"/>
        <circle cx="200" cy="242" r="42" fill="#FDE047" stroke="#FFFFFF" stroke-width="6"/>
        <polygon points="206,214 184,246 200,246 192,272 218,238 202,238" fill="#EF233C"/>
        <!-- Pernas -->
        <rect x="132" y="324" width="46" height="54" rx="14" fill="#334155"/>
        <rect x="222" y="324" width="46" height="54" rx="14" fill="#334155"/>
      </svg>`
    },
    {
      name: 'Foguete no Espaço',
      svg: `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#1D3557"/>
            <stop offset="100%" stop-color="#457B9D"/>
          </linearGradient>
        </defs>
        <rect width="400" height="400" fill="url(#sky)"/>
        <circle cx="65" cy="70" r="8" fill="#FFD166"/>
        <circle cx="330" cy="60" r="6" fill="#FFF3B0"/>
        <circle cx="120" cy="145" r="5" fill="#FFFFFF"/>
        <circle cx="300" cy="160" r="7" fill="#FFD166"/>
        <circle cx="60" cy="270" r="6" fill="#FFFFFF"/>
        <circle cx="350" cy="295" r="5" fill="#FFF3B0"/>
        <circle cx="318" cy="105" r="36" fill="#F4A261"/>
        <ellipse cx="318" cy="105" rx="56" ry="12" fill="none" stroke="#FFE8A3" stroke-width="6" transform="rotate(-18 318 105)"/>
        <circle cx="84" cy="335" r="62" fill="#2EC4B6"/>
        <path d="M52 315 Q90 300 105 335 Q72 355 52 315Z" fill="#52B788"/>
        <path d="M200 66 Q248 130 248 228 L152 228 Q152 130 200 66Z" fill="#FFFFFF"/>
        <path d="M200 66 Q226 102 237 132 L163 132 Q174 102 200 66Z" fill="#E63946"/>
        <circle cx="200" cy="176" r="24" fill="#A8DADC" stroke="#1D3557" stroke-width="6"/>
        <path d="M152 186 L112 246 L156 238 Z" fill="#E63946"/>
        <path d="M248 186 L288 246 L244 238 Z" fill="#E63946"/>
        <rect x="172" y="228" width="56" height="18" rx="6" fill="#457B9D"/>
        <path d="M174 246 Q200 342 226 246 Z" fill="#FF9F1C"/>
        <path d="M186 246 Q200 306 214 246 Z" fill="#FFD166"/>
      </svg>`
    },
    {
      name: 'Dinossauro Alegre',
      svg: `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="400" fill="#A8E6FF"/>
        <circle cx="328" cy="76" r="42" fill="#FFD166"/>
        <ellipse cx="90" cy="90" rx="44" ry="22" fill="#FFFFFF"/>
        <ellipse cx="122" cy="84" rx="28" ry="18" fill="#FFFFFF"/>
        <ellipse cx="265" cy="128" rx="34" ry="16" fill="#FFFFFF"/>
        <rect y="280" width="400" height="120" fill="#52B788"/>
        <ellipse cx="200" cy="306" rx="140" ry="20" fill="#40916C" opacity="0.35"/>
        <path d="M90 250 Q42 242 40 205 Q84 220 112 228 Z" fill="#38B000"/>
        <ellipse cx="182" cy="236" rx="88" ry="60" fill="#38B000"/>
        <ellipse cx="192" cy="252" rx="54" ry="36" fill="#B7E4C7"/>
        <path d="M222 198 Q242 128 286 118 L314 146 Q268 158 260 218 Z" fill="#38B000"/>
        <ellipse cx="304" cy="124" rx="42" ry="30" fill="#38B000"/>
        <circle cx="316" cy="116" r="7" fill="#FFFFFF"/>
        <circle cx="318" cy="116" r="3.5" fill="#1D3557"/>
        <path d="M312 138 Q326 146 336 135" fill="none" stroke="#1D3557" stroke-width="4" stroke-linecap="round"/>
        <circle cx="150" cy="206" r="10" fill="#FFD166"/>
        <circle cx="184" cy="194" r="12" fill="#FF9F1C"/>
        <circle cx="212" cy="212" r="9" fill="#FFD166"/>
        <rect x="128" y="274" width="32" height="50" rx="14" fill="#2D6A4F"/>
        <rect x="208" y="274" width="32" height="50" rx="14" fill="#2D6A4F"/>
        <circle cx="340" cy="336" r="12" fill="#FF5D8F"/>
        <circle cx="340" cy="336" r="5" fill="#FFD166"/>
        <circle cx="62" cy="342" r="10" fill="#FFD166"/>
        <circle cx="62" cy="342" r="4" fill="#FF9F1C"/>
      </svg>`
    },
    {
      name: 'Carrinho Vermelho',
      svg: `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="400" fill="#BCE7FF"/>
        <circle cx="80" cy="76" r="40" fill="#FFD166"/>
        <ellipse cx="290" cy="82" rx="46" ry="20" fill="#FFFFFF"/>
        <ellipse cx="322" cy="76" rx="28" ry="18" fill="#FFFFFF"/>
        <rect y="232" width="400" height="62" fill="#70E000"/>
        <rect y="286" width="400" height="114" fill="#495057"/>
        <rect x="24" y="336" width="60" height="12" rx="6" fill="#FFD166"/>
        <rect x="124" y="336" width="60" height="12" rx="6" fill="#FFD166"/>
        <rect x="224" y="336" width="60" height="12" rx="6" fill="#FFD166"/>
        <rect x="324" y="336" width="60" height="12" rx="6" fill="#FFD166"/>
        <path d="M56 266 L56 226 Q56 206 82 204 L126 144 Q138 128 164 128 L254 128 Q276 128 292 146 L326 196 Q356 200 356 228 L356 266 Z" fill="#EF233C"/>
        <path d="M138 148 L200 148 L200 194 L106 194 Z" fill="#A8DADC"/>
        <path d="M214 148 L256 148 Q266 148 274 158 L302 194 L214 194 Z" fill="#A8DADC"/>
        <circle cx="348" cy="232" r="12" fill="#FFF3B0"/>
        <rect x="52" y="220" width="16" height="22" rx="4" fill="#FF9F1C"/>
        <circle cx="122" cy="272" r="40" fill="#212529"/>
        <circle cx="122" cy="272" r="18" fill="#CED4DA"/>
        <circle cx="290" cy="272" r="40" fill="#212529"/>
        <circle cx="290" cy="272" r="18" fill="#CED4DA"/>
        <rect x="184" y="210" width="24" height="8" rx="4" fill="#FFD166"/>
      </svg>`
    },
    {
      name: 'Casa no Campo',
      svg: `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="400" fill="#A9DEF9"/>
        <circle cx="322" cy="74" r="38" fill="#FFD166"/>
        <ellipse cx="105" cy="86" rx="42" ry="20" fill="#FFFFFF"/>
        <ellipse cx="136" cy="80" rx="28" ry="18" fill="#FFFFFF"/>
        <rect y="280" width="400" height="120" fill="#52B788"/>
        <rect x="56" y="216" width="26" height="86" rx="6" fill="#7F5539"/>
        <circle cx="69" cy="186" r="46" fill="#2D6A4F"/>
        <rect x="122" y="182" width="196" height="126" rx="10" fill="#FFF1D0"/>
        <polygon points="100,192 220,104 340,192" fill="#E63946"/>
        <rect x="266" y="114" width="28" height="46" rx="4" fill="#9D0208"/>
        <rect x="196" y="228" width="48" height="80" rx="12" fill="#B08968"/>
        <circle cx="232" cy="270" r="5" fill="#FFD166"/>
        <rect x="142" y="214" width="38" height="38" rx="6" fill="#90E0EF" stroke="#457B9D" stroke-width="4"/>
        <rect x="260" y="214" width="38" height="38" rx="6" fill="#90E0EF" stroke="#457B9D" stroke-width="4"/>
        <path d="M196 308 L244 308 L272 400 L168 400 Z" fill="#DDB892"/>
      </svg>`
    }
  ];

  // Figuras distintas para o jogo das sombras e sequências (foco em super-heróis!)
  const icons = {
    shield: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><path d="M60 10 L102 26 V58 C102 84 82 102 60 112 C38 102 18 84 18 58 V26 Z" fill="#DC2626" stroke="#7F1D1D" stroke-width="4" stroke-linejoin="round"/><path d="M60 22 L90 34 V58 C90 77 75 91 60 99 C45 91 30 77 30 58 V34 Z" fill="#2563EB"/><polygon points="60,36 66,52 83,52 69,62 74,78 60,68 46,78 51,62 37,52 54,52" fill="#FFFFFF"/></svg>`,
    bolt: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><polygon points="68,8 22,66 56,66 48,112 98,52 64,52" fill="#FDE047" stroke="#D97706" stroke-width="5" stroke-linejoin="round"/></svg>`,
    mask: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><path d="M10 48 Q35 28 60 44 Q85 28 110 48 L104 78 Q82 86 60 66 Q38 86 16 78 Z" fill="#EF233C" stroke="#991B1B" stroke-width="4" stroke-linejoin="round"/><ellipse cx="38" cy="56" rx="13" ry="9" fill="#FFFFFF"/><ellipse cx="82" cy="56" rx="13" ry="9" fill="#FFFFFF"/><circle cx="38" cy="56" r="4" fill="#1E293B"/><circle cx="82" cy="56" r="4" fill="#1E293B"/></svg>`,
    cape: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><path d="M38 18 Q60 12 82 18 L104 98 Q80 108 60 96 Q40 108 16 98 Z" fill="#DC2626" stroke="#991B1B" stroke-width="4" stroke-linejoin="round"/><path d="M40 18 Q60 32 80 18" fill="none" stroke="#FDE047" stroke-width="8" stroke-linecap="round"/><circle cx="40" cy="20" r="6" fill="#FDE047"/><circle cx="80" cy="20" r="6" fill="#FDE047"/></svg>`,
    hammer: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><rect x="52" y="54" width="16" height="54" rx="6" fill="#92400E" stroke="#451A03" stroke-width="4"/><rect x="20" y="18" width="80" height="44" rx="10" fill="#94A3B8" stroke="#334155" stroke-width="5"/><rect x="30" y="26" width="60" height="12" rx="4" fill="#CBD5E1"/></svg>`,
    wings: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><path d="M60 66 C48 34 26 22 10 26 C18 44 20 62 34 74 C24 76 18 82 18 88 C36 90 50 86 60 76 C70 86 84 90 102 88 C102 82 96 76 86 74 C100 62 102 44 110 26 C94 22 72 34 60 66 Z" fill="#FDE047" stroke="#D97706" stroke-width="4" stroke-linejoin="round"/><circle cx="60" cy="68" r="14" fill="#2563EB" stroke="#FFFFFF" stroke-width="4"/></svg>`,
    star: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><polygon points="60,10 75,43 111,46 84,70 92,106 60,87 28,106 36,70 9,46 45,43" fill="#FFD166" stroke="#F4A261" stroke-width="5" stroke-linejoin="round"/></svg>`,
    heart: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><path d="M60 104 C60 104 14 74 14 42 C14 25 27 14 42 14 C51 14 57 19 60 25 C63 19 69 14 78 14 C93 14 106 25 106 42 C106 74 60 104 60 104 Z" fill="#FF5D8F" stroke="#D62865" stroke-width="4"/></svg>`,
    rocket: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><path d="M60 10 Q84 36 84 74 L36 74 Q36 36 60 10 Z" fill="#3A86FF"/><path d="M36 58 L16 86 L40 80 Z" fill="#E63946"/><path d="M84 58 L104 86 L80 80 Z" fill="#E63946"/><circle cx="60" cy="48" r="11" fill="#FFF"/><path d="M46 74 Q60 112 74 74 Z" fill="#FF9F1C"/></svg>`,
    car: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><path d="M12 76 L12 58 Q12 48 24 48 L36 30 Q42 24 54 24 L78 24 Q88 24 94 34 L102 48 Q110 50 110 62 L110 76 Z" fill="#EF233C"/><rect x="38" y="34" width="22" height="16" rx="4" fill="#A8DADC"/><rect x="64" y="34" width="22" height="16" rx="4" fill="#A8DADC"/><circle cx="34" cy="78" r="15" fill="#212529"/><circle cx="34" cy="78" r="6" fill="#CED4DA"/><circle cx="88" cy="78" r="15" fill="#212529"/><circle cx="88" cy="78" r="6" fill="#CED4DA"/></svg>`,
    dino: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><path d="M10 80 Q28 72 34 62 Q40 48 64 52 L76 26 Q86 14 102 22 Q112 30 104 42 Q94 46 84 44 L80 76 L80 100 L64 100 L64 84 L48 84 L48 100 L32 100 L32 82 Z" fill="#38B000"/><circle cx="94" cy="30" r="4" fill="#FFFFFF"/><circle cx="95" cy="30" r="2" fill="#1D3557"/></svg>`,
    apple: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><path d="M60 28 C44 16 18 24 18 54 C18 82 38 106 60 98 C82 106 102 82 102 54 C102 24 76 16 60 28 Z" fill="#E63946"/><path d="M60 26 Q60 10 72 10" fill="none" stroke="#6C4A2B" stroke-width="6" stroke-linecap="round"/><ellipse cx="78" cy="20" rx="14" ry="7" fill="#52B788" transform="rotate(-25 78 20)"/></svg>`,
    tree: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><rect x="48" y="72" width="24" height="36" rx="6" fill="#8D5524"/><polygon points="60,10 18,62 102,62" fill="#2D6A4F"/><polygon points="60,34 22,82 98,82" fill="#40916C"/></svg>`,
    moon: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><path d="M78 18 A44 44 0 1 0 102 82 A34 34 0 1 1 78 18 Z" fill="#FFD166" stroke="#F4A261" stroke-width="4"/></svg>`,
    fish: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><polygon points="88,60 112,38 112,82" fill="#FF9F1C"/><ellipse cx="56" cy="60" rx="40" ry="28" fill="#2EC4B6"/><circle cx="34" cy="52" r="6" fill="#FFFFFF"/><circle cx="32" cy="52" r="3" fill="#1D3557"/><path d="M58 46 Q68 60 58 74" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/></svg>`,
    house: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><polygon points="60,14 14,56 106,56" fill="#E63946"/><rect x="24" y="54" width="72" height="54" rx="6" fill="#FFD166"/><rect x="48" y="74" width="24" height="34" rx="6" fill="#7F5539"/><rect x="30" y="64" width="14" height="14" rx="3" fill="#A8DADC"/><rect x="76" y="64" width="14" height="14" rx="3" fill="#A8DADC"/></svg>`,
    ball: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="60" r="46" fill="#3A86FF"/><path d="M22 38 Q60 60 98 38" fill="none" stroke="#FFFFFF" stroke-width="7"/><path d="M22 82 Q60 60 98 82" fill="none" stroke="#FFFFFF" stroke-width="7"/></svg>`,
    circle: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="60" r="46" fill="#3A86FF"/></svg>`,
    square: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><rect x="16" y="16" width="88" height="88" rx="16" fill="#FF9F1C"/></svg>`,
    triangle: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><polygon points="60,14 108,102 12,102" fill="#38B000" stroke="#38B000" stroke-width="10" stroke-linejoin="round"/></svg>`,
    diamond: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><polygon points="60,10 106,60 60,110 14,60" fill="#8338EC" stroke="#8338EC" stroke-width="6" stroke-linejoin="round"/></svg>`
  };

  function shapeSvg(kind, color, sizePx) {
    const map = {
      circle: `<circle cx="60" cy="60" r="46" fill="${color}"/>`,
      square: `<rect x="16" y="16" width="88" height="88" rx="16" fill="${color}"/>`,
      triangle: `<polygon points="60,14 108,102 12,102" fill="${color}" stroke="${color}" stroke-width="8" stroke-linejoin="round"/>`,
      star: `<polygon points="60,10 75,43 111,46 84,70 92,106 60,87 28,106 36,70 9,46 45,43" fill="${color}" stroke="${color}" stroke-width="4" stroke-linejoin="round"/>`
    };
    const style = sizePx ? `width:${sizePx}px;height:${sizePx}px;` : `width:100%;height:100%;`;
    return `<svg viewBox="0 0 120 120" style="${style}" xmlns="http://www.w3.org/2000/svg">${map[kind]}</svg>`;
  }

  return { scenes, icons, shapeSvg };
})();
