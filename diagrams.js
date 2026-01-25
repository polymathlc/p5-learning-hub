// P5 Science Hub - SVG Diagrams
// Clean, educational diagrams for each topic

const diagrams = {
    waterCycle: `
        <svg viewBox="0 0 500 300" class="diagram-svg">
            <defs>
                <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style="stop-color:#87CEEB"/>
                    <stop offset="100%" style="stop-color:#E0F4FF"/>
                </linearGradient>
                <linearGradient id="waterGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style="stop-color:#4A90D9"/>
                    <stop offset="100%" style="stop-color:#2E5A8B"/>
                </linearGradient>
            </defs>
            <!-- Sky -->
            <rect x="0" y="0" width="500" height="200" fill="url(#skyGrad)"/>
            <!-- Sun -->
            <circle cx="80" cy="50" r="35" fill="#FFD700"/>
            <g stroke="#FFD700" stroke-width="3">
                <line x1="80" y1="5" x2="80" y2="-10"/>
                <line x1="115" y1="25" x2="130" y2="15"/>
                <line x1="125" y1="50" x2="140" y2="50"/>
                <line x1="115" y1="75" x2="130" y2="85"/>
            </g>
            <!-- Cloud -->
            <g fill="#fff">
                <ellipse cx="350" cy="60" rx="50" ry="25"/>
                <ellipse cx="320" cy="70" rx="35" ry="20"/>
                <ellipse cx="380" cy="70" rx="40" ry="22"/>
            </g>
            <!-- Rain drops -->
            <g fill="#4A90D9">
                <ellipse cx="330" cy="100" rx="3" ry="6"/>
                <ellipse cx="350" cy="110" rx="3" ry="6"/>
                <ellipse cx="370" cy="105" rx="3" ry="6"/>
                <ellipse cx="340" cy="120" rx="3" ry="6"/>
                <ellipse cx="360" cy="125" rx="3" ry="6"/>
            </g>
            <!-- Mountain -->
            <polygon points="200,200 280,100 360,200" fill="#6B8E6B"/>
            <polygon points="280,100 310,130 280,130" fill="#fff"/>
            <!-- Water/Ocean -->
            <rect x="0" y="200" width="500" height="100" fill="url(#waterGrad)"/>
            <!-- Evaporation arrows -->
            <g fill="none" stroke="#87CEEB" stroke-width="2" stroke-dasharray="5,3">
                <path d="M 100 200 Q 120 150 140 100"/>
                <path d="M 150 200 Q 180 140 200 80"/>
            </g>
            <!-- Condensation arrow -->
            <path d="M 280 70 Q 300 50 320 60" fill="none" stroke="#4A90D9" stroke-width="2" marker-end="url(#arrow)"/>
            <!-- Labels -->
            <text x="80" y="130" font-size="11" fill="#333" text-anchor="middle">Evaporation</text>
            <text x="350" y="45" font-size="11" fill="#333" text-anchor="middle">Condensation</text>
            <text x="350" y="145" font-size="11" fill="#333" text-anchor="middle">Precipitation</text>
            <text x="80" y="250" font-size="11" fill="#fff" text-anchor="middle">Collection</text>
            <text x="80" y="85" font-size="10" fill="#333" text-anchor="middle">☀️ Sun</text>
        </svg>
    `,
    
    statesOfMatter: `
        <svg viewBox="0 0 500 200" class="diagram-svg">
            <!-- Solid -->
            <g transform="translate(30, 20)">
                <rect x="0" y="0" width="120" height="120" rx="10" fill="#E8F4FD" stroke="#3B82F6" stroke-width="2"/>
                <text x="60" y="-5" font-size="14" font-weight="bold" fill="#3B82F6" text-anchor="middle">SOLID</text>
                <!-- Tightly packed particles -->
                <g fill="#3B82F6">
                    <circle cx="30" cy="35" r="12"/><circle cx="60" cy="35" r="12"/><circle cx="90" cy="35" r="12"/>
                    <circle cx="30" cy="65" r="12"/><circle cx="60" cy="65" r="12"/><circle cx="90" cy="65" r="12"/>
                    <circle cx="30" cy="95" r="12"/><circle cx="60" cy="95" r="12"/><circle cx="90" cy="95" r="12"/>
                </g>
                <text x="60" y="145" font-size="10" fill="#666" text-anchor="middle">Fixed shape</text>
                <text x="60" y="158" font-size="10" fill="#666" text-anchor="middle">Fixed volume</text>
            </g>
            <!-- Liquid -->
            <g transform="translate(180, 20)">
                <rect x="0" y="0" width="120" height="120" rx="10" fill="#E8FDF4" stroke="#10B981" stroke-width="2"/>
                <text x="60" y="-5" font-size="14" font-weight="bold" fill="#10B981" text-anchor="middle">LIQUID</text>
                <!-- Loosely arranged particles -->
                <g fill="#10B981">
                    <circle cx="25" cy="40" r="12"/><circle cx="55" cy="35" r="12"/><circle cx="95" cy="42" r="12"/>
                    <circle cx="35" cy="70" r="12"/><circle cx="70" cy="68" r="12"/><circle cx="100" cy="75" r="12"/>
                    <circle cx="28" cy="100" r="12"/><circle cx="62" cy="95" r="12"/><circle cx="88" cy="102" r="12"/>
                </g>
                <text x="60" y="145" font-size="10" fill="#666" text-anchor="middle">No fixed shape</text>
                <text x="60" y="158" font-size="10" fill="#666" text-anchor="middle">Fixed volume</text>
            </g>
            <!-- Gas -->
            <g transform="translate(330, 20)">
                <rect x="0" y="0" width="120" height="120" rx="10" fill="#FEF3E8" stroke="#F59E0B" stroke-width="2"/>
                <text x="60" y="-5" font-size="14" font-weight="bold" fill="#F59E0B" text-anchor="middle">GAS</text>
                <!-- Spread out particles -->
                <g fill="#F59E0B">
                    <circle cx="20" cy="25" r="10"/><circle cx="70" cy="20" r="10"/><circle cx="105" cy="35" r="10"/>
                    <circle cx="40" cy="60" r="10"/><circle cx="90" cy="70" r="10"/><circle cx="15" cy="85" r="10"/>
                    <circle cx="60" cy="100" r="10"/><circle cx="100" cy="105" r="10"/>
                </g>
                <text x="60" y="145" font-size="10" fill="#666" text-anchor="middle">No fixed shape</text>
                <text x="60" y="158" font-size="10" fill="#666" text-anchor="middle">No fixed volume</text>
            </g>
        </svg>
    `,
    
    plantTransport: `
        <svg viewBox="0 0 400 350" class="diagram-svg">
            <!-- Soil -->
            <rect x="0" y="280" width="400" height="70" fill="#8B6914"/>
            <!-- Root system -->
            <g stroke="#A0522D" stroke-width="6" fill="none">
                <path d="M 200 280 L 200 320"/>
                <path d="M 200 290 Q 160 310 140 340"/>
                <path d="M 200 290 Q 240 310 260 340"/>
                <path d="M 200 300 Q 180 330 170 350"/>
                <path d="M 200 300 Q 220 330 230 350"/>
            </g>
            <!-- Root hairs -->
            <g stroke="#A0522D" stroke-width="1">
                <line x1="140" y1="340" x2="125" y2="345"/>
                <line x1="140" y1="340" x2="130" y2="350"/>
                <line x1="260" y1="340" x2="275" y2="345"/>
                <line x1="260" y1="340" x2="270" y2="350"/>
            </g>
            <!-- Stem -->
            <rect x="185" y="100" width="30" height="180" fill="#228B22"/>
            <!-- Xylem (blue) -->
            <rect x="190" y="100" width="8" height="180" fill="#4A90D9"/>
            <!-- Phloem (orange) -->
            <rect x="202" y="100" width="8" height="180" fill="#F59E0B"/>
            <!-- Leaves -->
            <ellipse cx="130" cy="80" rx="60" ry="30" fill="#32CD32"/>
            <ellipse cx="270" cy="80" rx="60" ry="30" fill="#32CD32"/>
            <ellipse cx="200" cy="50" rx="50" ry="25" fill="#32CD32"/>
            <!-- Stomata on leaves -->
            <g fill="#228B22">
                <ellipse cx="130" cy="90" rx="8" ry="3"/>
                <ellipse cx="270" cy="90" rx="8" ry="3"/>
            </g>
            <!-- Water arrows (blue, going up) -->
            <g fill="#4A90D9">
                <polygon points="194,180 190,190 198,190"/>
                <polygon points="194,150 190,160 198,160"/>
                <polygon points="194,120 190,130 198,130"/>
            </g>
            <!-- Food arrows (orange, going down) -->
            <g fill="#F59E0B">
                <polygon points="206,140 202,130 210,130"/>
                <polygon points="206,170 202,160 210,160"/>
                <polygon points="206,200 202,190 210,190"/>
            </g>
            <!-- Labels -->
            <text x="100" y="45" font-size="12" fill="#333">Leaf</text>
            <text x="95" y="110" font-size="10" fill="#333">Stomata</text>
            <text x="230" y="150" font-size="10" fill="#4A90D9">Xylem</text>
            <text x="230" y="165" font-size="8" fill="#4A90D9">(water up)</text>
            <text x="230" y="200" font-size="10" fill="#F59E0B">Phloem</text>
            <text x="230" y="215" font-size="8" fill="#F59E0B">(food down)</text>
            <text x="200" y="310" font-size="10" fill="#fff" text-anchor="middle">Roots</text>
            <text x="140" y="355" font-size="9" fill="#333">Root hairs absorb water</text>
            <!-- Transpiration arrows -->
            <g stroke="#87CEEB" stroke-width="1.5" stroke-dasharray="3,2" fill="none">
                <path d="M 130 75 Q 130 55 120 45" marker-end="url(#arrowBlue)"/>
                <path d="M 270 75 Q 270 55 280 45" marker-end="url(#arrowBlue)"/>
            </g>
            <text x="125" y="35" font-size="9" fill="#4A90D9">Transpiration</text>
        </svg>
    `,
    
    heartDiagram: `
        <svg viewBox="0 0 400 320" class="diagram-svg">
            <!-- Heart outline -->
            <path d="M 200 280 
                     Q 100 220 100 150 
                     Q 100 80 150 60 
                     Q 200 40 200 100
                     Q 200 40 250 60
                     Q 300 80 300 150
                     Q 300 220 200 280" 
                  fill="#FFE4E1" stroke="#DC143C" stroke-width="3"/>
            <!-- Septum -->
            <line x1="200" y1="80" x2="200" y2="250" stroke="#DC143C" stroke-width="3"/>
            <!-- Horizontal divider -->
            <line x1="110" y1="140" x2="290" y2="140" stroke="#DC143C" stroke-width="2"/>
            <!-- Right Atrium -->
            <text x="145" y="115" font-size="11" fill="#333" text-anchor="middle">Right</text>
            <text x="145" y="128" font-size="11" fill="#333" text-anchor="middle">Atrium</text>
            <!-- Left Atrium -->
            <text x="255" y="115" font-size="11" fill="#333" text-anchor="middle">Left</text>
            <text x="255" y="128" font-size="11" fill="#333" text-anchor="middle">Atrium</text>
            <!-- Right Ventricle -->
            <text x="145" y="185" font-size="11" fill="#333" text-anchor="middle">Right</text>
            <text x="145" y="198" font-size="11" fill="#333" text-anchor="middle">Ventricle</text>
            <!-- Left Ventricle -->
            <text x="255" y="185" font-size="11" fill="#333" text-anchor="middle">Left</text>
            <text x="255" y="198" font-size="11" fill="#333" text-anchor="middle">Ventricle</text>
            <!-- Blood vessels -->
            <!-- To lungs (from right) -->
            <path d="M 130 70 Q 100 40 70 50" stroke="#4A90D9" stroke-width="8" fill="none"/>
            <text x="50" y="45" font-size="9" fill="#4A90D9">To Lungs</text>
            <!-- From lungs (to left) -->
            <path d="M 270 70 Q 300 40 330 50" stroke="#DC143C" stroke-width="8" fill="none"/>
            <text x="310" y="45" font-size="9" fill="#DC143C">From Lungs</text>
            <!-- To body (from left) -->
            <path d="M 250 60 Q 250 30 280 20" stroke="#DC143C" stroke-width="10" fill="none"/>
            <text x="290" y="18" font-size="9" fill="#DC143C">To Body</text>
            <!-- From body (to right) -->
            <path d="M 150 60 Q 150 30 120 20" stroke="#4A90D9" stroke-width="10" fill="none"/>
            <text x="70" y="18" font-size="9" fill="#4A90D9">From Body</text>
            <!-- Legend -->
            <rect x="30" y="270" width="15" height="15" fill="#DC143C"/>
            <text x="50" y="282" font-size="10" fill="#333">Oxygen-rich blood</text>
            <rect x="30" y="290" width="15" height="15" fill="#4A90D9"/>
            <text x="50" y="302" font-size="10" fill="#333">Oxygen-poor blood</text>
        </svg>
    `,
    
    electricCircuit: `
        <svg viewBox="0 0 400 250" class="diagram-svg">
            <!-- Circuit path -->
            <rect x="50" y="50" width="300" height="150" rx="10" fill="none" stroke="#333" stroke-width="4"/>
            <!-- Battery -->
            <g transform="translate(50, 100)">
                <line x1="0" y1="0" x2="0" y2="30" stroke="#333" stroke-width="6"/>
                <line x1="-10" y1="10" x2="10" y2="10" stroke="#333" stroke-width="3"/>
                <line x1="-5" y1="20" x2="5" y2="20" stroke="#333" stroke-width="3"/>
                <text x="-25" y="18" font-size="10" fill="#333">+ −</text>
            </g>
            <text x="25" y="145" font-size="11" fill="#333">Battery</text>
            <!-- Switch (open) -->
            <g transform="translate(200, 50)">
                <circle cx="0" cy="0" r="5" fill="#333"/>
                <circle cx="40" cy="0" r="5" fill="#333"/>
                <line x1="5" y1="0" x2="35" y2="-15" stroke="#333" stroke-width="3"/>
            </g>
            <text x="200" y="30" font-size="11" fill="#333">Switch (Open)</text>
            <!-- Bulb -->
            <g transform="translate(350, 125)">
                <circle cx="0" cy="0" r="20" fill="#FFF9E6" stroke="#333" stroke-width="2"/>
                <path d="M -8 -5 Q 0 -15 8 -5" stroke="#333" stroke-width="2" fill="none"/>
                <path d="M -8 0 Q 0 -10 8 0" stroke="#333" stroke-width="2" fill="none"/>
                <path d="M -8 5 Q 0 -5 8 5" stroke="#333" stroke-width="2" fill="none"/>
            </g>
            <text x="350" y="165" font-size="11" fill="#333" text-anchor="middle">Bulb</text>
            <!-- Wire labels -->
            <text x="150" y="220" font-size="10" fill="#666">Wire (conductor)</text>
            <!-- Current direction arrows -->
            <g fill="#4A90D9">
                <polygon points="150,200 145,210 155,210"/>
                <polygon points="250,200 255,210 245,210"/>
            </g>
            <!-- Legend -->
            <text x="50" y="235" font-size="9" fill="#333">⚡ Current flows when switch is CLOSED (complete circuit)</text>
        </svg>
    `,
    
    cellStructure: `
        <svg viewBox="0 0 400 300" class="diagram-svg">
            <!-- Cell membrane -->
            <ellipse cx="200" cy="150" rx="170" ry="120" fill="#E8F5E9" stroke="#4CAF50" stroke-width="4"/>
            <text x="370" y="150" font-size="10" fill="#4CAF50" transform="rotate(80, 370, 150)">Cell Membrane</text>
            <!-- Cytoplasm label -->
            <text x="80" y="230" font-size="11" fill="#81C784">Cytoplasm</text>
            <!-- Nucleus -->
            <ellipse cx="200" cy="140" rx="60" ry="50" fill="#E3F2FD" stroke="#2196F3" stroke-width="3"/>
            <text x="200" y="145" font-size="12" fill="#1976D2" text-anchor="middle" font-weight="bold">Nucleus</text>
            <text x="200" y="160" font-size="9" fill="#1976D2" text-anchor="middle">(control center)</text>
            <!-- Nuclear membrane -->
            <ellipse cx="200" cy="140" rx="55" ry="45" fill="none" stroke="#1976D2" stroke-width="1" stroke-dasharray="4,2"/>
            <!-- Mitochondria -->
            <ellipse cx="100" cy="120" rx="25" ry="12" fill="#FFECB3" stroke="#FFA000" stroke-width="2"/>
            <line x1="80" y1="120" x2="120" y2="120" stroke="#FFA000" stroke-width="1"/>
            <text x="100" y="100" font-size="9" fill="#F57C00" text-anchor="middle">Mitochondria</text>
            <!-- Another mitochondria -->
            <ellipse cx="300" cy="180" rx="22" ry="10" fill="#FFECB3" stroke="#FFA000" stroke-width="2"/>
            <!-- Vacuole -->
            <ellipse cx="280" cy="100" rx="30" ry="25" fill="#E1F5FE" stroke="#03A9F4" stroke-width="2"/>
            <text x="280" y="105" font-size="9" fill="#0288D1" text-anchor="middle">Vacuole</text>
            <!-- Labels with lines -->
            <line x1="350" y1="150" x2="370" y2="150" stroke="#4CAF50" stroke-width="1"/>
            <!-- Title -->
            <text x="200" y="25" font-size="14" fill="#333" text-anchor="middle" font-weight="bold">Animal Cell</text>
        </svg>
    `,
    
    flowerStructure: `
        <svg viewBox="0 0 400 320" class="diagram-svg">
            <!-- Stem -->
            <rect x="190" y="200" width="20" height="120" fill="#228B22"/>
            <!-- Receptacle -->
            <ellipse cx="200" cy="200" rx="40" ry="15" fill="#90EE90"/>
            <!-- Sepals -->
            <ellipse cx="150" cy="195" rx="25" ry="8" fill="#228B22" transform="rotate(-30, 150, 195)"/>
            <ellipse cx="250" cy="195" rx="25" ry="8" fill="#228B22" transform="rotate(30, 250, 195)"/>
            <!-- Petals -->
            <ellipse cx="130" cy="150" rx="40" ry="20" fill="#FF69B4" transform="rotate(-45, 130, 150)"/>
            <ellipse cx="270" cy="150" rx="40" ry="20" fill="#FF69B4" transform="rotate(45, 270, 150)"/>
            <ellipse cx="200" cy="100" rx="35" ry="50" fill="#FF69B4"/>
            <ellipse cx="160" cy="180" rx="35" ry="18" fill="#FFB6C1" transform="rotate(-20, 160, 180)"/>
            <ellipse cx="240" cy="180" rx="35" ry="18" fill="#FFB6C1" transform="rotate(20, 240, 180)"/>
            <!-- Pistil (female) -->
            <ellipse cx="200" cy="185" rx="12" ry="20" fill="#FFE4B5" stroke="#DAA520" stroke-width="2"/>
            <rect x="196" y="140" width="8" height="45" fill="#DAA520"/>
            <ellipse cx="200" cy="135" rx="12" ry="8" fill="#DAA520"/>
            <!-- Stamens (male) -->
            <g stroke="#8B4513" stroke-width="2">
                <line x1="175" y1="185" x2="165" y2="145"/>
                <line x1="225" y1="185" x2="235" y2="145"/>
                <line x1="185" y1="185" x2="180" y2="140"/>
                <line x1="215" y1="185" x2="220" y2="140"/>
            </g>
            <!-- Anthers -->
            <ellipse cx="165" cy="140" rx="8" ry="5" fill="#FFD700"/>
            <ellipse cx="235" cy="140" rx="8" ry="5" fill="#FFD700"/>
            <ellipse cx="180" cy="135" rx="7" ry="4" fill="#FFD700"/>
            <ellipse cx="220" cy="135" rx="7" ry="4" fill="#FFD700"/>
            <!-- Labels -->
            <line x1="200" y1="130" x2="140" y2="90" stroke="#333" stroke-width="1"/>
            <text x="100" y="88" font-size="10" fill="#333">Stigma</text>
            <line x1="200" y1="160" x2="130" y2="160" stroke="#333" stroke-width="1"/>
            <text x="100" y="163" font-size="10" fill="#333">Style</text>
            <line x1="200" y1="190" x2="130" y2="210" stroke="#333" stroke-width="1"/>
            <text x="90" y="215" font-size="10" fill="#333">Ovary</text>
            <line x1="235" y1="140" x2="290" y2="120" stroke="#333" stroke-width="1"/>
            <text x="295" y="123" font-size="10" fill="#333">Anther</text>
            <line x1="235" y1="155" x2="290" y2="155" stroke="#333" stroke-width="1"/>
            <text x="295" y="158" font-size="10" fill="#333">Filament</text>
            <line x1="270" y1="150" x2="310" y2="90" stroke="#333" stroke-width="1"/>
            <text x="315" y="93" font-size="10" fill="#333">Petal</text>
            <line x1="250" y1="195" x2="300" y2="220" stroke="#333" stroke-width="1"/>
            <text x="305" y="223" font-size="10" fill="#333">Sepal</text>
            <!-- Legend -->
            <rect x="30" y="270" width="12" height="12" fill="#DAA520"/>
            <text x="47" y="280" font-size="9" fill="#333">Pistil (♀ female)</text>
            <rect x="30" y="288" width="12" height="12" fill="#FFD700"/>
            <text x="47" y="298" font-size="9" fill="#333">Stamen (♂ male)</text>
        </svg>
    `
};

// Function to insert diagrams
function getDiagram(name) {
    return diagrams[name] || '';
}
