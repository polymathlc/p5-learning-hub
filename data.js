// P5 Science Hub - Complete Learning Content
// Interactive textbook with notes, images, and quizzes

const topicsData = [
    {
        id: "water",
        name: "Water & States of Matter",
        icon: "💧",
        color: "#3b82f6",
        description: "Learn about water cycle and the three states of matter",
        sections: [
            {
                title: "Introduction to Matter",
                content: `
                    <div class="content-block">
                        <h2>What is Matter?</h2>
                        <p>Everything around us is made of <strong>matter</strong>. Matter is anything that has <strong>mass</strong> and takes up <strong>space</strong>.</p>
                        
                        <div class="diagram-container">
                            <svg viewBox="0 0 500 200" class="diagram-svg">
                                <g transform="translate(30, 20)">
                                    <rect x="0" y="0" width="120" height="120" rx="10" fill="#E8F4FD" stroke="#3B82F6" stroke-width="2"/>
                                    <text x="60" y="-5" font-size="14" font-weight="bold" fill="#3B82F6" text-anchor="middle">SOLID</text>
                                    <g fill="#3B82F6">
                                        <circle cx="30" cy="35" r="12"/><circle cx="60" cy="35" r="12"/><circle cx="90" cy="35" r="12"/>
                                        <circle cx="30" cy="65" r="12"/><circle cx="60" cy="65" r="12"/><circle cx="90" cy="65" r="12"/>
                                        <circle cx="30" cy="95" r="12"/><circle cx="60" cy="95" r="12"/><circle cx="90" cy="95" r="12"/>
                                    </g>
                                    <text x="60" y="145" font-size="10" fill="#666" text-anchor="middle">Fixed shape</text>
                                    <text x="60" y="158" font-size="10" fill="#666" text-anchor="middle">Fixed volume</text>
                                </g>
                                <g transform="translate(180, 20)">
                                    <rect x="0" y="0" width="120" height="120" rx="10" fill="#E8FDF4" stroke="#10B981" stroke-width="2"/>
                                    <text x="60" y="-5" font-size="14" font-weight="bold" fill="#10B981" text-anchor="middle">LIQUID</text>
                                    <g fill="#10B981">
                                        <circle cx="25" cy="40" r="12"/><circle cx="55" cy="35" r="12"/><circle cx="95" cy="42" r="12"/>
                                        <circle cx="35" cy="70" r="12"/><circle cx="70" cy="68" r="12"/><circle cx="100" cy="75" r="12"/>
                                        <circle cx="28" cy="100" r="12"/><circle cx="62" cy="95" r="12"/><circle cx="88" cy="102" r="12"/>
                                    </g>
                                    <text x="60" y="145" font-size="10" fill="#666" text-anchor="middle">No fixed shape</text>
                                    <text x="60" y="158" font-size="10" fill="#666" text-anchor="middle">Fixed volume</text>
                                </g>
                                <g transform="translate(330, 20)">
                                    <rect x="0" y="0" width="120" height="120" rx="10" fill="#FEF3E8" stroke="#F59E0B" stroke-width="2"/>
                                    <text x="60" y="-5" font-size="14" font-weight="bold" fill="#F59E0B" text-anchor="middle">GAS</text>
                                    <g fill="#F59E0B">
                                        <circle cx="20" cy="25" r="10"/><circle cx="70" cy="20" r="10"/><circle cx="105" cy="35" r="10"/>
                                        <circle cx="40" cy="60" r="10"/><circle cx="90" cy="70" r="10"/><circle cx="15" cy="85" r="10"/>
                                        <circle cx="60" cy="100" r="10"/><circle cx="100" cy="105" r="10"/>
                                    </g>
                                    <text x="60" y="145" font-size="10" fill="#666" text-anchor="middle">No fixed shape</text>
                                    <text x="60" y="158" font-size="10" fill="#666" text-anchor="middle">No fixed volume</text>
                                </g>
                            </svg>
                        </div>
                        
                        <p>Matter exists in three main states:</p>
                        <ul class="content-list">
                            <li><strong>Solid</strong> - has a fixed shape and volume (particles tightly packed)</li>
                            <li><strong>Liquid</strong> - has a fixed volume but takes the shape of its container (particles close but can slide)</li>
                            <li><strong>Gas</strong> - has no fixed shape or volume (particles spread far apart)</li>
                        </ul>
                    </div>
                `
            },
            {
                title: "Properties of Solids",
                content: `
                    <div class="content-block">
                        <h2>Solids</h2>
                        <img src="https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=800" alt="Ice - solid water" class="content-image">
                        <p>In a solid, particles are <strong>tightly packed</strong> together and can only vibrate in place.</p>
                        
                        <div class="info-card">
                            <h3>🧊 Key Properties of Solids</h3>
                            <ul>
                                <li>Have a <strong>definite shape</strong></li>
                                <li>Have a <strong>definite volume</strong></li>
                                <li>Cannot be compressed easily</li>
                                <li>Particles vibrate but stay in fixed positions</li>
                            </ul>
                        </div>
                        
                        <p><strong>Examples:</strong> Ice, wood, metal, rocks, plastic</p>
                        
                        <div class="interactive-box" onclick="this.classList.toggle('revealed')">
                            <p class="prompt">🤔 Click to think: Why can't you walk through a wall?</p>
                            <p class="answer">Because the particles in the solid wall are tightly packed and cannot be pushed aside easily!</p>
                        </div>
                    </div>
                `
            },
            {
                title: "Properties of Liquids",
                content: `
                    <div class="content-block">
                        <h2>Liquids</h2>
                        <img src="https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800" alt="Water flowing" class="content-image">
                        <p>In a liquid, particles are <strong>close together</strong> but can <strong>slide past each other</strong>.</p>
                        
                        <div class="info-card blue">
                            <h3>💧 Key Properties of Liquids</h3>
                            <ul>
                                <li><strong>No fixed shape</strong> - takes the shape of container</li>
                                <li>Have a <strong>definite volume</strong></li>
                                <li>Can flow from one place to another</li>
                                <li>Cannot be compressed easily</li>
                            </ul>
                        </div>
                        
                        <p><strong>Examples:</strong> Water, milk, juice, oil, honey</p>
                        
                        <div class="comparison-box">
                            <div class="compare-item">
                                <img src="https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400" alt="Glass of water">
                                <p>Water in a glass takes the shape of the glass</p>
                            </div>
                            <div class="compare-item">
                                <img src="https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400" alt="Water bottle">
                                <p>Same water in a bottle takes the shape of the bottle</p>
                            </div>
                        </div>
                    </div>
                `
            },
            {
                title: "Properties of Gases",
                content: `
                    <div class="content-block">
                        <h2>Gases</h2>
                        <img src="https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=800" alt="Steam and clouds" class="content-image">
                        <p>In a gas, particles are <strong>far apart</strong> and move <strong>freely in all directions</strong>.</p>
                        
                        <div class="info-card green">
                            <h3>💨 Key Properties of Gases</h3>
                            <ul>
                                <li><strong>No fixed shape</strong> - spreads to fill container</li>
                                <li><strong>No fixed volume</strong> - expands or compresses</li>
                                <li>Can be compressed easily</li>
                                <li>Particles move quickly in all directions</li>
                            </ul>
                        </div>
                        
                        <p><strong>Examples:</strong> Air, oxygen, water vapour, carbon dioxide</p>
                        
                        <div class="fun-fact">
                            <span class="fact-icon">💡</span>
                            <p><strong>Fun Fact:</strong> You can't see most gases, but you can feel them! When wind blows on your face, you're feeling moving air (a gas).</p>
                        </div>
                    </div>
                `
            },
            {
                title: "Changes of State",
                content: `
                    <div class="content-block">
                        <h2>Changing States</h2>
                        <p>Matter can change from one state to another by <strong>gaining or losing heat energy</strong>.</p>
                        
                        <div class="diagram-container">
                            <img src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800" alt="Water cycle in nature" class="content-image">
                        </div>
                        
                        <div class="state-changes">
                            <div class="change-card">
                                <h4>🔥 Heating (Gaining Heat)</h4>
                                <p><strong>Melting:</strong> Solid → Liquid<br><em>Ice melts into water</em></p>
                                <p><strong>Evaporation/Boiling:</strong> Liquid → Gas<br><em>Water becomes water vapour</em></p>
                            </div>
                            <div class="change-card">
                                <h4>❄️ Cooling (Losing Heat)</h4>
                                <p><strong>Freezing:</strong> Liquid → Solid<br><em>Water freezes into ice</em></p>
                                <p><strong>Condensation:</strong> Gas → Liquid<br><em>Water vapour becomes water droplets</em></p>
                            </div>
                        </div>
                        
                        <div class="key-points">
                            <h3>📌 Key Temperatures for Water</h3>
                            <ul>
                                <li><strong>Melting/Freezing point:</strong> 0°C</li>
                                <li><strong>Boiling point:</strong> 100°C (at sea level)</li>
                            </ul>
                        </div>
                    </div>
                `
            },
            {
                title: "Factors Affecting Evaporation",
                content: `
                    <div class="content-block">
                        <h2>3 Factors That Affect Rate of Evaporation</h2>
                        <img src="https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=800" alt="Drying clothes" class="content-image">
                        
                        <p>Not all water evaporates at the same rate. <strong>Three main factors</strong> affect how fast water evaporates:</p>
                        
                        <div class="factors-grid">
                            <div class="factor-card">
                                <span class="factor-num">1</span>
                                <h4>🌡️ Temperature</h4>
                                <p><strong>Higher temperature = Faster evaporation</strong></p>
                                <p>When temperature is higher, water particles gain more heat energy and move faster. They can escape from the water surface more easily.</p>
                                <div class="example-box">
                                    <strong>Example:</strong> Clothes dry faster on a hot sunny day than on a cool cloudy day.
                                </div>
                            </div>
                            
                            <div class="factor-card">
                                <span class="factor-num">2</span>
                                <h4>📐 Surface Area</h4>
                                <p><strong>Larger surface area = Faster evaporation</strong></p>
                                <p>A larger surface area exposed to air allows more water particles to escape at the same time.</p>
                                <div class="example-box">
                                    <strong>Example:</strong> Water in a wide plate evaporates faster than water in a narrow cup (same amount of water).
                                </div>
                            </div>
                            
                            <div class="factor-card">
                                <span class="factor-num">3</span>
                                <h4>💨 Wind / Air Movement</h4>
                                <p><strong>More wind = Faster evaporation</strong></p>
                                <p>Moving air carries away water vapour from above the water surface, allowing more water to evaporate.</p>
                                <div class="example-box">
                                    <strong>Example:</strong> Clothes dry faster on a windy day. A fan helps wet hair dry faster.
                                </div>
                            </div>
                        </div>
                        
                        <div class="key-points">
                            <h3>📌 Remember: TEA helps water evaporate faster!</h3>
                            <ul>
                                <li><strong>T</strong>emperature (higher)</li>
                                <li><strong>E</strong>xposed surface area (larger)</li>
                                <li><strong>A</strong>ir movement (more wind)</li>
                            </ul>
                        </div>
                        
                        <div class="interactive-box" onclick="this.classList.toggle('revealed')">
                            <p class="prompt">🤔 Why do we spread clothes out when drying instead of bunching them up?</p>
                            <p class="answer">Spreading clothes out increases the surface area exposed to air, allowing water to evaporate faster!</p>
                        </div>
                        
                        <div class="info-card blue">
                            <h3>🔬 PSLE Tip: Experiment Questions</h3>
                            <p>When comparing evaporation rates, make sure to identify which factor is being tested (the variable) and which factors are kept the same (controls).</p>
                            <p><strong>Fair test:</strong> Change only ONE factor at a time!</p>
                        </div>
                    </div>
                `
            },
            {
                title: "The Water Cycle",
                content: `
                    <div class="content-block">
                        <h2>The Water Cycle</h2>
                        <p>The <strong>water cycle</strong> is the continuous movement of water between Earth's surface and the atmosphere.</p>
                        
                        <div class="diagram-container">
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
                                <rect x="0" y="0" width="500" height="200" fill="url(#skyGrad)"/>
                                <circle cx="80" cy="50" r="35" fill="#FFD700"/>
                                <g stroke="#FFD700" stroke-width="3">
                                    <line x1="80" y1="5" x2="80" y2="-10"/>
                                    <line x1="115" y1="25" x2="130" y2="15"/>
                                    <line x1="125" y1="50" x2="140" y2="50"/>
                                </g>
                                <g fill="#fff">
                                    <ellipse cx="350" cy="60" rx="50" ry="25"/>
                                    <ellipse cx="320" cy="70" rx="35" ry="20"/>
                                    <ellipse cx="380" cy="70" rx="40" ry="22"/>
                                </g>
                                <g fill="#4A90D9">
                                    <ellipse cx="330" cy="100" rx="3" ry="6"/>
                                    <ellipse cx="350" cy="110" rx="3" ry="6"/>
                                    <ellipse cx="370" cy="105" rx="3" ry="6"/>
                                    <ellipse cx="340" cy="120" rx="3" ry="6"/>
                                </g>
                                <polygon points="200,200 280,100 360,200" fill="#6B8E6B"/>
                                <polygon points="280,100 310,130 280,130" fill="#fff"/>
                                <rect x="0" y="200" width="500" height="100" fill="url(#waterGrad)"/>
                                <g fill="none" stroke="#87CEEB" stroke-width="2" stroke-dasharray="5,3">
                                    <path d="M 100 200 Q 120 150 140 100"/>
                                    <path d="M 150 200 Q 180 140 200 80"/>
                                </g>
                                <text x="80" y="130" font-size="11" fill="#333" text-anchor="middle">Evaporation</text>
                                <text x="350" y="45" font-size="11" fill="#333" text-anchor="middle">Condensation</text>
                                <text x="350" y="145" font-size="11" fill="#333" text-anchor="middle">Precipitation</text>
                                <text x="80" y="250" font-size="11" fill="#fff" text-anchor="middle">Collection</text>
                            </svg>
                        </div>
                        
                        <div class="cycle-steps">
                            <div class="step">
                                <span class="step-num">1</span>
                                <h4>Evaporation</h4>
                                <p>Sun heats water in oceans, rivers, and lakes. Water evaporates and rises as water vapour.</p>
                            </div>
                            <div class="step">
                                <span class="step-num">2</span>
                                <h4>Condensation</h4>
                                <p>Water vapour rises, cools down, and condenses into tiny water droplets forming clouds.</p>
                            </div>
                            <div class="step">
                                <span class="step-num">3</span>
                                <h4>Precipitation</h4>
                                <p>When droplets combine and become heavy, they fall as rain, snow, or hail.</p>
                            </div>
                            <div class="step">
                                <span class="step-num">4</span>
                                <h4>Collection</h4>
                                <p>Water collects in oceans, rivers, lakes, and underground. The cycle repeats!</p>
                            </div>
                        </div>
                    </div>
                `
            }
        ],
        questions: [
            {
                question: "What is the process called when water changes from liquid to gas?",
                options: ["Condensation", "Evaporation", "Melting", "Freezing"],
                correct: 1,
                explanation: "Evaporation is when liquid water gains heat energy and changes to water vapour (gas)."
            },
            {
                question: "At what temperature does water boil at sea level?",
                options: ["90°C", "100°C", "110°C", "120°C"],
                correct: 1,
                explanation: "Water boils at 100°C (212°F) at sea level."
            },
            {
                question: "What is the process when water vapour changes to liquid water?",
                options: ["Evaporation", "Melting", "Condensation", "Boiling"],
                correct: 2,
                explanation: "Condensation occurs when water vapour loses heat and changes back to liquid water."
            },
            {
                question: "Which state of matter has a definite shape and volume?",
                options: ["Solid", "Liquid", "Gas", "All of them"],
                correct: 0,
                explanation: "Solids have a definite shape and volume because their particles are tightly packed."
            },
            {
                question: "What happens to water molecules when water freezes?",
                options: ["They move faster", "They slow down and form fixed positions", "They disappear", "They get smaller"],
                correct: 1,
                explanation: "When water freezes, molecules lose energy and move slower, forming a fixed arrangement."
            }
        ]
    },
    {
        id: "plants",
        name: "Plant Transport System",
        icon: "🌱",
        color: "#22c55e",
        description: "How water and nutrients move through plants",
        sections: [
            {
                title: "Introduction to Plant Transport",
                content: `
                    <div class="content-block">
                        <h2>How Plants Move Water and Nutrients</h2>
                        
                        <div class="diagram-container">
                            <svg viewBox="0 0 400 350" class="diagram-svg">
                                <rect x="0" y="280" width="400" height="70" fill="#8B6914"/>
                                <g stroke="#A0522D" stroke-width="6" fill="none">
                                    <path d="M 200 280 L 200 320"/>
                                    <path d="M 200 290 Q 160 310 140 340"/>
                                    <path d="M 200 290 Q 240 310 260 340"/>
                                    <path d="M 200 300 Q 180 330 170 350"/>
                                    <path d="M 200 300 Q 220 330 230 350"/>
                                </g>
                                <g stroke="#A0522D" stroke-width="1">
                                    <line x1="140" y1="340" x2="125" y2="345"/>
                                    <line x1="140" y1="340" x2="130" y2="350"/>
                                    <line x1="260" y1="340" x2="275" y2="345"/>
                                    <line x1="260" y1="340" x2="270" y2="350"/>
                                </g>
                                <rect x="185" y="100" width="30" height="180" fill="#228B22"/>
                                <rect x="190" y="100" width="8" height="180" fill="#4A90D9"/>
                                <rect x="202" y="100" width="8" height="180" fill="#F59E0B"/>
                                <ellipse cx="130" cy="80" rx="60" ry="30" fill="#32CD32"/>
                                <ellipse cx="270" cy="80" rx="60" ry="30" fill="#32CD32"/>
                                <ellipse cx="200" cy="50" rx="50" ry="25" fill="#32CD32"/>
                                <g fill="#228B22">
                                    <ellipse cx="130" cy="90" rx="8" ry="3"/>
                                    <ellipse cx="270" cy="90" rx="8" ry="3"/>
                                </g>
                                <g fill="#4A90D9">
                                    <polygon points="194,180 190,190 198,190"/>
                                    <polygon points="194,150 190,160 198,160"/>
                                    <polygon points="194,120 190,130 198,130"/>
                                </g>
                                <g fill="#F59E0B">
                                    <polygon points="206,140 202,130 210,130"/>
                                    <polygon points="206,170 202,160 210,160"/>
                                    <polygon points="206,200 202,190 210,190"/>
                                </g>
                                <text x="100" y="45" font-size="12" fill="#333">Leaf</text>
                                <text x="95" y="110" font-size="10" fill="#333">Stomata</text>
                                <text x="240" y="150" font-size="10" fill="#4A90D9">Xylem ↑</text>
                                <text x="240" y="200" font-size="10" fill="#F59E0B">Phloem ↓</text>
                                <text x="200" y="310" font-size="10" fill="#fff" text-anchor="middle">Roots</text>
                                <text x="140" y="355" font-size="9" fill="#333">Root hairs</text>
                                <g stroke="#87CEEB" stroke-width="1.5" stroke-dasharray="3,2" fill="none">
                                    <path d="M 130 65 Q 130 45 120 35"/>
                                    <path d="M 270 65 Q 270 45 280 35"/>
                                </g>
                                <text x="200" y="25" font-size="9" fill="#4A90D9" text-anchor="middle">💨 Transpiration</text>
                            </svg>
                        </div>
                        
                        <p>Plants need <strong>water</strong> and <strong>minerals</strong> from the soil, and they need to transport <strong>food</strong> made in leaves to other parts. But plants don't have hearts or blood vessels like us!</p>
                        
                        <div class="info-card green">
                            <h3>🌿 Plants Transport:</h3>
                            <ul>
                                <li><strong>Water</strong> - from roots to leaves</li>
                                <li><strong>Minerals</strong> - from roots to all parts</li>
                                <li><strong>Food (sugars)</strong> - from leaves to all parts</li>
                            </ul>
                        </div>
                    </div>
                `
            },
            {
                title: "Roots - The Water Collectors",
                content: `
                    <div class="content-block">
                        <h2>Roots and Root Hairs</h2>
                        <img src="https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?w=800" alt="Plant roots" class="content-image">
                        
                        <p>Roots are found underground and have three main jobs:</p>
                        <ol class="content-list numbered">
                            <li><strong>Anchor</strong> the plant in the soil</li>
                            <li><strong>Absorb</strong> water and minerals</li>
                            <li><strong>Store</strong> food (in some plants like carrots)</li>
                        </ol>
                        
                        <div class="info-card">
                            <h3>🔬 Root Hairs</h3>
                            <p>Roots have tiny <strong>root hairs</strong> that increase the surface area for absorbing water and minerals from the soil.</p>
                            <p>Think of root hairs like millions of tiny straws sucking up water!</p>
                        </div>
                        
                        <div class="interactive-box" onclick="this.classList.toggle('revealed')">
                            <p class="prompt">🤔 Why do root hairs help absorption?</p>
                            <p class="answer">More root hairs = more surface area = more water can be absorbed at the same time!</p>
                        </div>
                    </div>
                `
            },
            {
                title: "Xylem - The Water Highway",
                content: `
                    <div class="content-block">
                        <h2>Xylem Vessels</h2>
                        <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800" alt="Plant stem cross section" class="content-image">
                        
                        <p><strong>Xylem</strong> are tube-like vessels that transport water and dissolved minerals from the roots UP to the leaves.</p>
                        
                        <div class="info-card blue">
                            <h3>💧 Xylem Facts</h3>
                            <ul>
                                <li>Made of dead cells joined end-to-end</li>
                                <li>Forms continuous tubes from roots to leaves</li>
                                <li>Water moves in <strong>one direction only</strong> - UP!</li>
                                <li>Located in the stem and throughout the plant</li>
                            </ul>
                        </div>
                        
                        <div class="fun-fact">
                            <span class="fact-icon">🌲</span>
                            <p><strong>Amazing!</strong> In tall trees, xylem can transport water over 100 meters high - that's taller than a 30-story building!</p>
                        </div>
                    </div>
                `
            },
            {
                title: "Transpiration - The Water Exit",
                content: `
                    <div class="content-block">
                        <h2>Transpiration</h2>
                        <img src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=800" alt="Water droplets on leaves" class="content-image">
                        
                        <p><strong>Transpiration</strong> is the loss of water vapour from the plant through tiny holes called <strong>stomata</strong> (singular: stoma).</p>
                        
                        <div class="diagram-box">
                            <h4>How Transpiration Works:</h4>
                            <div class="process-flow">
                                <div class="process-step">☀️ Sun heats leaves</div>
                                <div class="arrow">→</div>
                                <div class="process-step">💧 Water evaporates</div>
                                <div class="arrow">→</div>
                                <div class="process-step">💨 Exits through stomata</div>
                            </div>
                        </div>
                        
                        <div class="info-card green">
                            <h3>🍃 Stomata</h3>
                            <ul>
                                <li>Tiny pores (holes) mainly on the <strong>underside of leaves</strong></li>
                                <li>Can open and close to control water loss</li>
                                <li>Also allow gases (CO₂ and O₂) in and out</li>
                                <li>Surrounded by guard cells</li>
                            </ul>
                        </div>
                        
                        <div class="key-points">
                            <h3>📌 Transpiration Pull</h3>
                            <p>When water leaves through stomata, it creates a "pull" that draws more water up through the xylem - like sucking on a straw!</p>
                        </div>
                    </div>
                `
            },
            {
                title: "Phloem - The Food Delivery",
                content: `
                    <div class="content-block">
                        <h2>Phloem Vessels</h2>
                        <img src="https://images.unsplash.com/photo-1457530378978-8bac673b8062?w=800" alt="Plant leaves photosynthesis" class="content-image">
                        
                        <p><strong>Phloem</strong> transports food (sugars) made in the leaves to all other parts of the plant.</p>
                        
                        <div class="comparison-table">
                            <div class="table-row header">
                                <div>Feature</div>
                                <div>Xylem</div>
                                <div>Phloem</div>
                            </div>
                            <div class="table-row">
                                <div>Transports</div>
                                <div>Water & minerals</div>
                                <div>Food (sugars)</div>
                            </div>
                            <div class="table-row">
                                <div>Direction</div>
                                <div>Roots → Leaves (UP)</div>
                                <div>Leaves → All parts (UP & DOWN)</div>
                            </div>
                            <div class="table-row">
                                <div>Made of</div>
                                <div>Dead cells</div>
                                <div>Living cells</div>
                            </div>
                        </div>
                        
                        <div class="fun-fact">
                            <span class="fact-icon">🍎</span>
                            <p><strong>Think about it:</strong> Fruits are sweet because phloem transported sugars from the leaves to help the fruit grow!</p>
                        </div>
                    </div>
                `
            },
            {
                title: "Photosynthesis Connection",
                content: `
                    <div class="content-block">
                        <h2>Photosynthesis & Transport</h2>
                        <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800" alt="Sunlight through leaves" class="content-image">
                        
                        <p>The transport system supports <strong>photosynthesis</strong> - the process where plants make their own food.</p>
                        
                        <div class="equation-box">
                            <h4>Photosynthesis Equation:</h4>
                            <p class="equation">Carbon Dioxide + Water → Glucose + Oxygen</p>
                            <p class="equation-note">(with sunlight and chlorophyll)</p>
                        </div>
                        
                        <div class="info-card">
                            <h3>🌿 Chlorophyll</h3>
                            <p><strong>Chlorophyll</strong> is the green pigment in leaves that captures sunlight energy for photosynthesis. It's found in chloroplasts.</p>
                        </div>
                        
                        <div class="key-points">
                            <h3>📌 How Transport Helps Photosynthesis</h3>
                            <ul>
                                <li><strong>Xylem</strong> brings water to the leaves</li>
                                <li><strong>Stomata</strong> let carbon dioxide in</li>
                                <li><strong>Phloem</strong> carries glucose to other parts</li>
                                <li><strong>Stomata</strong> release oxygen as a by-product</li>
                            </ul>
                        </div>
                    </div>
                `
            }
        ],
        questions: [
            {
                question: "Which part of the plant absorbs water from the soil?",
                options: ["Stem", "Leaves", "Roots", "Flowers"],
                correct: 2,
                explanation: "Roots have root hairs that absorb water and minerals from the soil."
            },
            {
                question: "What is the process by which water is lost through tiny holes in leaves?",
                options: ["Photosynthesis", "Transpiration", "Respiration", "Absorption"],
                correct: 1,
                explanation: "Transpiration is the loss of water vapour through stomata (tiny holes) in leaves."
            },
            {
                question: "What are the tiny holes on the surface of leaves called?",
                options: ["Pores", "Stomata", "Root hairs", "Veins"],
                correct: 1,
                explanation: "Stomata are tiny openings on leaves that allow gases and water vapour to pass through."
            },
            {
                question: "What type of tubes transport water from roots to leaves?",
                options: ["Xylem", "Phloem", "Stomata", "Chloroplasts"],
                correct: 0,
                explanation: "Xylem tubes transport water and minerals from roots upward to the leaves."
            },
            {
                question: "What is the green pigment in leaves that helps make food?",
                options: ["Xanthophyll", "Chlorophyll", "Carotene", "Melanin"],
                correct: 1,
                explanation: "Chlorophyll is the green pigment that captures light energy for photosynthesis."
            }
        ]
    },
    {
        id: "circulation",
        name: "Human Circulatory System",
        icon: "❤️",
        color: "#ef4444",
        description: "Heart, blood, and blood vessels",
        sections: [
            {
                title: "Introduction to Circulation",
                content: `
                    <div class="content-block">
                        <h2>The Circulatory System</h2>
                        <img src="https://images.unsplash.com/photo-1559757175-5700dde675bc?w=800" alt="Heart health" class="content-image">
                        
                        <p>The <strong>circulatory system</strong> is your body's transport network. It moves blood around your body to deliver important things to cells and remove waste.</p>
                        
                        <div class="info-card red">
                            <h3>🔴 What the Circulatory System Does:</h3>
                            <ul>
                                <li>Delivers <strong>oxygen</strong> to all cells</li>
                                <li>Delivers <strong>nutrients</strong> from digested food</li>
                                <li>Removes <strong>carbon dioxide</strong> and waste</li>
                                <li>Helps fight <strong>diseases</strong></li>
                                <li>Regulates body <strong>temperature</strong></li>
                            </ul>
                        </div>
                        
                        <div class="key-points">
                            <h3>📌 Three Main Parts</h3>
                            <ol>
                                <li><strong>Heart</strong> - the pump</li>
                                <li><strong>Blood vessels</strong> - the tubes</li>
                                <li><strong>Blood</strong> - the transport fluid</li>
                            </ol>
                        </div>
                    </div>
                `
            },
            {
                title: "The Heart - Your Body's Pump",
                content: `
                    <div class="content-block">
                        <h2>The Heart</h2>
                        
                        <div class="diagram-container">
                            <svg viewBox="0 0 400 320" class="diagram-svg">
                                <path d="M 200 280 Q 100 220 100 150 Q 100 80 150 60 Q 200 40 200 100 Q 200 40 250 60 Q 300 80 300 150 Q 300 220 200 280" fill="#FFE4E1" stroke="#DC143C" stroke-width="3"/>
                                <line x1="200" y1="80" x2="200" y2="250" stroke="#DC143C" stroke-width="3"/>
                                <line x1="110" y1="140" x2="290" y2="140" stroke="#DC143C" stroke-width="2"/>
                                <text x="145" y="115" font-size="11" fill="#333" text-anchor="middle">Right</text>
                                <text x="145" y="128" font-size="11" fill="#333" text-anchor="middle">Atrium</text>
                                <text x="255" y="115" font-size="11" fill="#333" text-anchor="middle">Left</text>
                                <text x="255" y="128" font-size="11" fill="#333" text-anchor="middle">Atrium</text>
                                <text x="145" y="185" font-size="11" fill="#333" text-anchor="middle">Right</text>
                                <text x="145" y="198" font-size="11" fill="#333" text-anchor="middle">Ventricle</text>
                                <text x="255" y="185" font-size="11" fill="#333" text-anchor="middle">Left</text>
                                <text x="255" y="198" font-size="11" fill="#333" text-anchor="middle">Ventricle</text>
                                <path d="M 130 70 Q 100 40 70 50" stroke="#4A90D9" stroke-width="8" fill="none"/>
                                <text x="50" y="45" font-size="9" fill="#4A90D9">To Lungs</text>
                                <path d="M 270 70 Q 300 40 330 50" stroke="#DC143C" stroke-width="8" fill="none"/>
                                <text x="310" y="45" font-size="9" fill="#DC143C">From Lungs</text>
                                <path d="M 250 60 Q 250 30 280 20" stroke="#DC143C" stroke-width="10" fill="none"/>
                                <text x="290" y="18" font-size="9" fill="#DC143C">To Body</text>
                                <path d="M 150 60 Q 150 30 120 20" stroke="#4A90D9" stroke-width="10" fill="none"/>
                                <text x="70" y="18" font-size="9" fill="#4A90D9">From Body</text>
                                <rect x="30" y="270" width="15" height="15" fill="#DC143C"/>
                                <text x="50" y="282" font-size="10" fill="#333">Oxygen-rich blood</text>
                                <rect x="30" y="290" width="15" height="15" fill="#4A90D9"/>
                                <text x="50" y="302" font-size="10" fill="#333">Oxygen-poor blood</text>
                            </svg>
                        </div>
                        
                        <p>Your <strong>heart</strong> is a muscular organ about the size of your fist. It pumps blood continuously throughout your life!</p>
                        
                        <div class="info-card">
                            <h3>💓 Heart Facts</h3>
                            <ul>
                                <li>Has <strong>4 chambers</strong>: 2 atria (top) and 2 ventricles (bottom)</li>
                                <li>Beats about <strong>100,000 times</strong> per day</li>
                                <li>Pumps about <strong>5 liters</strong> of blood per minute</li>
                                <li>Located slightly to the <strong>left</strong> of center in your chest</li>
                            </ul>
                        </div>
                        
                        <div class="diagram-box">
                            <h4>The 4 Chambers:</h4>
                            <div class="heart-diagram">
                                <div class="chamber top-left">Right Atrium<br><small>Receives used blood</small></div>
                                <div class="chamber top-right">Left Atrium<br><small>Receives oxygen-rich blood</small></div>
                                <div class="chamber bottom-left">Right Ventricle<br><small>Pumps to lungs</small></div>
                                <div class="chamber bottom-right">Left Ventricle<br><small>Pumps to body</small></div>
                            </div>
                        </div>
                        
                        <div class="fun-fact">
                            <span class="fact-icon">💪</span>
                            <p><strong>Amazing!</strong> The left ventricle has the thickest walls because it needs to pump blood all the way around your body!</p>
                        </div>
                    </div>
                `
            },
            {
                title: "Blood Vessels",
                content: `
                    <div class="content-block">
                        <h2>Types of Blood Vessels</h2>
                        <img src="https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800" alt="Blood vessels illustration" class="content-image">
                        
                        <p>Blood travels through three types of vessels:</p>
                        
                        <div class="vessel-cards">
                            <div class="vessel-card artery">
                                <h4>🔴 Arteries</h4>
                                <p>Carry blood <strong>AWAY</strong> from the heart</p>
                                <ul>
                                    <li>Thick, muscular walls</li>
                                    <li>Carry oxygen-rich blood (mostly)</li>
                                    <li>Blood flows under high pressure</li>
                                </ul>
                            </div>
                            
                            <div class="vessel-card vein">
                                <h4>🔵 Veins</h4>
                                <p>Carry blood <strong>TOWARDS</strong> the heart</p>
                                <ul>
                                    <li>Thinner walls than arteries</li>
                                    <li>Have valves to prevent backflow</li>
                                    <li>Blood flows under lower pressure</li>
                                </ul>
                            </div>
                            
                            <div class="vessel-card capillary">
                                <h4>🟣 Capillaries</h4>
                                <p><strong>Connect</strong> arteries to veins</p>
                                <ul>
                                    <li>Tiny - one cell thick</li>
                                    <li>Where exchange happens</li>
                                    <li>Oxygen and nutrients pass through walls</li>
                                </ul>
                            </div>
                        </div>
                        
                        <div class="interactive-box" onclick="this.classList.toggle('revealed')">
                            <p class="prompt">🤔 How to remember: Arteries go AWAY, Veins come ??? </p>
                            <p class="answer">Arteries go AWAY, Veins come BACK (towards the heart)! Both start with the same letters: A-Away, V-towards (like V for returning).</p>
                        </div>
                    </div>
                `
            },
            {
                title: "Blood Components",
                content: `
                    <div class="content-block">
                        <h2>What's in Blood?</h2>
                        <img src="https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=800" alt="Blood cells" class="content-image">
                        
                        <p>Blood is made up of different components, each with special jobs:</p>
                        
                        <div class="blood-components">
                            <div class="component">
                                <div class="component-icon red">🔴</div>
                                <h4>Red Blood Cells</h4>
                                <p>Carry <strong>oxygen</strong> using hemoglobin. Give blood its red color.</p>
                            </div>
                            
                            <div class="component">
                                <div class="component-icon white">⚪</div>
                                <h4>White Blood Cells</h4>
                                <p>Fight <strong>germs and diseases</strong>. Part of your immune system.</p>
                            </div>
                            
                            <div class="component">
                                <div class="component-icon yellow">🟡</div>
                                <h4>Platelets</h4>
                                <p>Help blood <strong>clot</strong> to stop bleeding when you get a cut.</p>
                            </div>
                            
                            <div class="component">
                                <div class="component-icon plasma">💛</div>
                                <h4>Plasma</h4>
                                <p>Yellowish liquid that carries blood cells, nutrients, and waste.</p>
                            </div>
                        </div>
                        
                        <div class="fun-fact">
                            <span class="fact-icon">🔬</span>
                            <p><strong>Did you know?</strong> A single drop of blood contains about 5 million red blood cells!</p>
                        </div>
                    </div>
                `
            },
            {
                title: "Blood Circulation Path",
                content: `
                    <div class="content-block">
                        <h2>How Blood Flows</h2>
                        <img src="https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=800" alt="Circulation diagram" class="content-image">
                        
                        <p>Blood follows a specific path through your body in a <strong>double circulation</strong>:</p>
                        
                        <div class="cycle-steps">
                            <div class="step">
                                <span class="step-num">1</span>
                                <h4>Right Side of Heart</h4>
                                <p>Receives used blood (low oxygen) from the body</p>
                            </div>
                            <div class="step">
                                <span class="step-num">2</span>
                                <h4>To the Lungs</h4>
                                <p>Blood picks up oxygen and releases carbon dioxide</p>
                            </div>
                            <div class="step">
                                <span class="step-num">3</span>
                                <h4>Left Side of Heart</h4>
                                <p>Receives oxygen-rich blood from lungs</p>
                            </div>
                            <div class="step">
                                <span class="step-num">4</span>
                                <h4>To the Body</h4>
                                <p>Blood delivers oxygen to all cells, then returns to step 1</p>
                            </div>
                        </div>
                        
                        <div class="key-points">
                            <h3>📌 Two Circuits</h3>
                            <ul>
                                <li><strong>Pulmonary circuit:</strong> Heart → Lungs → Heart</li>
                                <li><strong>Systemic circuit:</strong> Heart → Body → Heart</li>
                            </ul>
                        </div>
                    </div>
                `
            }
        ],
        questions: [
            {
                question: "What is the main function of the heart?",
                options: ["To digest food", "To pump blood", "To filter air", "To produce blood"],
                correct: 1,
                explanation: "The heart is a muscular organ that pumps blood throughout the body."
            },
            {
                question: "Which blood vessels carry blood AWAY from the heart?",
                options: ["Veins", "Capillaries", "Arteries", "All of them"],
                correct: 2,
                explanation: "Arteries carry blood away from the heart to the body organs."
            },
            {
                question: "What do red blood cells carry to all parts of the body?",
                options: ["Carbon dioxide", "Food", "Oxygen", "Waste"],
                correct: 2,
                explanation: "Red blood cells contain hemoglobin which carries oxygen to all body cells."
            },
            {
                question: "How many chambers does the human heart have?",
                options: ["2", "3", "4", "5"],
                correct: 2,
                explanation: "The human heart has 4 chambers: 2 atria (upper) and 2 ventricles (lower)."
            },
            {
                question: "Which blood vessels carry blood TOWARDS the heart?",
                options: ["Arteries", "Veins", "Capillaries", "Aorta"],
                correct: 1,
                explanation: "Veins carry blood back towards the heart from the body organs."
            }
        ]
    },
    {
        id: "electricity",
        name: "Electricity",
        icon: "⚡",
        color: "#eab308",
        description: "Circuits, conductors and insulators",
        sections: [
            {
                title: "What is Electricity?",
                content: `
                    <div class="content-block">
                        <h2>Introduction to Electricity</h2>
                        <img src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800" alt="Lightning" class="content-image">
                        
                        <p><strong>Electricity</strong> is a form of energy caused by the movement of tiny particles called <strong>electrons</strong>.</p>
                        
                        <div class="info-card yellow">
                            <h3>⚡ Electricity Powers:</h3>
                            <ul>
                                <li>Lights in your home</li>
                                <li>Computers and phones</li>
                                <li>Refrigerators and air conditioners</li>
                                <li>Trains and electric cars</li>
                            </ul>
                        </div>
                        
                        <div class="fun-fact">
                            <span class="fact-icon">💡</span>
                            <p><strong>Fun Fact:</strong> Lightning is a natural form of electricity! A single lightning bolt can contain up to one billion volts of electricity!</p>
                        </div>
                    </div>
                `
            },
            {
                title: "Electric Circuits",
                content: `
                    <div class="content-block">
                        <h2>Electric Circuits</h2>
                        
                        <div class="diagram-container">
                            <svg viewBox="0 0 400 250" class="diagram-svg">
                                <rect x="50" y="50" width="300" height="150" rx="10" fill="none" stroke="#333" stroke-width="4"/>
                                <g transform="translate(50, 100)">
                                    <line x1="0" y1="0" x2="0" y2="30" stroke="#333" stroke-width="6"/>
                                    <line x1="-10" y1="10" x2="10" y2="10" stroke="#333" stroke-width="3"/>
                                    <line x1="-5" y1="20" x2="5" y2="20" stroke="#333" stroke-width="3"/>
                                    <text x="-25" y="18" font-size="10" fill="#333">+ −</text>
                                </g>
                                <text x="25" y="145" font-size="11" fill="#333">Battery</text>
                                <g transform="translate(200, 50)">
                                    <circle cx="0" cy="0" r="5" fill="#333"/>
                                    <circle cx="40" cy="0" r="5" fill="#333"/>
                                    <line x1="5" y1="0" x2="35" y2="-15" stroke="#333" stroke-width="3"/>
                                </g>
                                <text x="200" y="30" font-size="11" fill="#333">Switch (Open)</text>
                                <g transform="translate(350, 125)">
                                    <circle cx="0" cy="0" r="20" fill="#FFF9E6" stroke="#333" stroke-width="2"/>
                                    <path d="M -8 -5 Q 0 -15 8 -5" stroke="#333" stroke-width="2" fill="none"/>
                                    <path d="M -8 0 Q 0 -10 8 0" stroke="#333" stroke-width="2" fill="none"/>
                                    <path d="M -8 5 Q 0 -5 8 5" stroke="#333" stroke-width="2" fill="none"/>
                                </g>
                                <text x="350" y="165" font-size="11" fill="#333" text-anchor="middle">Bulb</text>
                                <text x="150" y="220" font-size="10" fill="#666">Wire (conductor)</text>
                                <text x="50" y="235" font-size="9" fill="#333">⚡ Current flows when switch is CLOSED (complete circuit)</text>
                            </svg>
                        </div>
                        
                        <p>An <strong>electric circuit</strong> is a complete path through which electricity can flow.</p>
                        
                        <div class="info-card">
                            <h3>🔌 Parts of a Simple Circuit:</h3>
                            <ul>
                                <li><strong>Power source</strong> - battery or power supply</li>
                                <li><strong>Wires</strong> - carry electricity</li>
                                <li><strong>Load</strong> - device that uses electricity (bulb, motor)</li>
                                <li><strong>Switch</strong> - controls the flow</li>
                            </ul>
                        </div>
                        
                        <div class="comparison-box">
                            <div class="compare-item">
                                <h4>✅ Closed Circuit</h4>
                                <p>Complete path - electricity CAN flow</p>
                                <p>💡 Bulb lights up!</p>
                            </div>
                            <div class="compare-item">
                                <h4>❌ Open Circuit</h4>
                                <p>Broken path - electricity CANNOT flow</p>
                                <p>💡 Bulb stays off</p>
                            </div>
                        </div>
                        
                        <div class="key-points">
                            <h3>📌 Remember:</h3>
                            <p>Electricity needs a <strong>complete loop</strong> to flow. Any break in the circuit stops the flow!</p>
                        </div>
                    </div>
                `
            },
            {
                title: "Conductors and Insulators",
                content: `
                    <div class="content-block">
                        <h2>Conductors vs Insulators</h2>
                        <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800" alt="Electrical wires" class="content-image">
                        
                        <p>Materials can be classified based on how well they allow electricity to flow through them.</p>
                        
                        <div class="comparison-table">
                            <div class="table-row header">
                                <div>Conductors ✅</div>
                                <div>Insulators ❌</div>
                            </div>
                            <div class="table-row">
                                <div>Allow electricity to flow easily</div>
                                <div>Do NOT allow electricity to flow</div>
                            </div>
                            <div class="table-row">
                                <div>Metals: copper, iron, aluminium, gold, silver</div>
                                <div>Rubber, plastic, wood, glass, air</div>
                            </div>
                            <div class="table-row">
                                <div>Used for: wires, circuits</div>
                                <div>Used for: safety, covering wires</div>
                            </div>
                        </div>
                        
                        <div class="interactive-box" onclick="this.classList.toggle('revealed')">
                            <p class="prompt">🤔 Why are electrical wires covered in plastic?</p>
                            <p class="answer">The copper wire inside conducts electricity, but the plastic coating (insulator) protects us from electric shocks!</p>
                        </div>
                        
                        <div class="fun-fact">
                            <span class="fact-icon">🥇</span>
                            <p><strong>Best Conductor:</strong> Silver is the best conductor, but copper is used more because it's cheaper!</p>
                        </div>
                    </div>
                `
            },
            {
                title: "Series and Parallel Circuits",
                content: `
                    <div class="content-block">
                        <h2>Types of Circuits</h2>
                        <img src="https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?w=800" alt="Light bulbs" class="content-image">
                        
                        <p>Components can be connected in two ways:</p>
                        
                        <div class="circuit-types">
                            <div class="circuit-card series">
                                <h4>Series Circuit</h4>
                                <p class="circuit-diagram">🔋—💡—💡—💡—🔋</p>
                                <ul>
                                    <li>One single path for electricity</li>
                                    <li>If one bulb breaks, ALL go off</li>
                                    <li>Add more bulbs = dimmer light</li>
                                    <li>Example: Old Christmas lights</li>
                                </ul>
                            </div>
                            
                            <div class="circuit-card parallel">
                                <h4>Parallel Circuit</h4>
                                <p class="circuit-diagram">🔋—⫿💡⫿💡⫿💡⫿—🔋</p>
                                <ul>
                                    <li>Multiple paths for electricity</li>
                                    <li>If one bulb breaks, others stay ON</li>
                                    <li>Each bulb is bright</li>
                                    <li>Example: Lights in your home</li>
                                </ul>
                            </div>
                        </div>
                        
                        <div class="key-points">
                            <h3>📌 Why Parallel is Better for Homes</h3>
                            <p>Each appliance gets full power, and if one breaks, the others still work!</p>
                        </div>
                    </div>
                `
            },
            {
                title: "Effects of Changing Circuits",
                content: `
                    <div class="content-block">
                        <h2>Changing the Circuit</h2>
                        <img src="https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=800" alt="Batteries" class="content-image">
                        
                        <p>We can change how a circuit works by adding or removing components:</p>
                        
                        <div class="effects-grid">
                            <div class="effect-card">
                                <h4>➕ More Batteries</h4>
                                <p>More energy → Brighter bulb</p>
                                <p>⚠️ Too many can blow the bulb!</p>
                            </div>
                            
                            <div class="effect-card">
                                <h4>➕ More Bulbs (Series)</h4>
                                <p>Same energy shared → Dimmer bulbs</p>
                            </div>
                            
                            <div class="effect-card">
                                <h4>➕ More Bulbs (Parallel)</h4>
                                <p>Each bulb stays bright</p>
                                <p>Battery drains faster</p>
                            </div>
                            
                            <div class="effect-card">
                                <h4>🔄 Reverse Battery</h4>
                                <p>Current flows opposite direction</p>
                                <p>Motor spins opposite way</p>
                            </div>
                        </div>
                        
                        <div class="fun-fact">
                            <span class="fact-icon">⚠️</span>
                            <p><strong>Safety Note:</strong> Never experiment with mains electricity (wall sockets)! Only use batteries for experiments.</p>
                        </div>
                    </div>
                `
            }
        ],
        questions: [
            {
                question: "What is needed for an electric current to flow?",
                options: ["An open circuit", "A closed circuit", "A broken wire", "A switch only"],
                correct: 1,
                explanation: "Electric current can only flow through a complete (closed) circuit."
            },
            {
                question: "Which of these is a good conductor of electricity?",
                options: ["Rubber", "Plastic", "Copper", "Wood"],
                correct: 2,
                explanation: "Copper is a metal and metals are good conductors of electricity."
            },
            {
                question: "What is the function of a switch in a circuit?",
                options: ["To provide energy", "To open and close the circuit", "To light up", "To make sound"],
                correct: 1,
                explanation: "A switch controls the flow of electricity by opening or closing the circuit."
            },
            {
                question: "Which material is an insulator?",
                options: ["Iron", "Aluminium", "Rubber", "Silver"],
                correct: 2,
                explanation: "Rubber does not allow electricity to flow through it, making it an insulator."
            },
            {
                question: "What happens when you add more batteries to a circuit with a bulb?",
                options: ["Bulb gets dimmer", "Bulb gets brighter", "Nothing changes", "Bulb turns off"],
                correct: 1,
                explanation: "More batteries provide more electrical energy, making the bulb brighter."
            }
        ]
    },
    {
        id: "cells",
        name: "Cells & Systems",
        icon: "🔬",
        color: "#8b5cf6",
        description: "Basic unit of life and body systems",
        sections: [
            {
                title: "What are Cells?",
                content: `
                    <div class="content-block">
                        <h2>The Building Blocks of Life</h2>
                        <img src="https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=800" alt="Cells under microscope" class="content-image">
                        
                        <p><strong>Cells</strong> are the basic building blocks of all living things. Every organism is made up of cells!</p>
                        
                        <div class="info-card purple">
                            <h3>🔬 Cell Facts:</h3>
                            <ul>
                                <li>Cells are <strong>microscopic</strong> - too small to see without a microscope</li>
                                <li>Your body has about <strong>37 trillion</strong> cells!</li>
                                <li>Some organisms (like bacteria) are just ONE cell</li>
                                <li>Cells can <strong>divide</strong> to make new cells</li>
                            </ul>
                        </div>
                        
                        <div class="fun-fact">
                            <span class="fact-icon">🥚</span>
                            <p><strong>Largest Cell:</strong> The largest cell you can see with your eyes is... an egg yolk! (The whole yolk is one cell)</p>
                        </div>
                    </div>
                `
            },
            {
                title: "Parts of a Cell",
                content: `
                    <div class="content-block">
                        <h2>Cell Structure</h2>
                        
                        <div class="diagram-container">
                            <svg viewBox="0 0 400 300" class="diagram-svg">
                                <ellipse cx="200" cy="150" rx="170" ry="120" fill="#E8F5E9" stroke="#4CAF50" stroke-width="4"/>
                                <text x="370" y="150" font-size="10" fill="#4CAF50" transform="rotate(80, 370, 150)">Cell Membrane</text>
                                <text x="80" y="230" font-size="11" fill="#81C784">Cytoplasm</text>
                                <ellipse cx="200" cy="140" rx="60" ry="50" fill="#E3F2FD" stroke="#2196F3" stroke-width="3"/>
                                <text x="200" y="138" font-size="12" fill="#1976D2" text-anchor="middle" font-weight="bold">Nucleus</text>
                                <text x="200" y="153" font-size="9" fill="#1976D2" text-anchor="middle">(control center)</text>
                                <ellipse cx="200" cy="140" rx="55" ry="45" fill="none" stroke="#1976D2" stroke-width="1" stroke-dasharray="4,2"/>
                                <ellipse cx="100" cy="120" rx="25" ry="12" fill="#FFECB3" stroke="#FFA000" stroke-width="2"/>
                                <line x1="80" y1="120" x2="120" y2="120" stroke="#FFA000" stroke-width="1"/>
                                <text x="100" y="100" font-size="9" fill="#F57C00" text-anchor="middle">Mitochondria</text>
                                <ellipse cx="300" cy="180" rx="22" ry="10" fill="#FFECB3" stroke="#FFA000" stroke-width="2"/>
                                <ellipse cx="280" cy="100" rx="30" ry="25" fill="#E1F5FE" stroke="#03A9F4" stroke-width="2"/>
                                <text x="280" y="105" font-size="9" fill="#0288D1" text-anchor="middle">Vacuole</text>
                                <text x="200" y="25" font-size="14" fill="#333" text-anchor="middle" font-weight="bold">Animal Cell</text>
                            </svg>
                        </div>
                        
                        <p>Animal cells have several important parts:</p>
                        
                        <div class="cell-parts">
                            <div class="part">
                                <h4>🟢 Cell Membrane</h4>
                                <p>Thin outer layer that <strong>surrounds and protects</strong> the cell</p>
                                <p>Controls what enters and leaves the cell</p>
                            </div>
                            
                            <div class="part">
                                <h4>🔵 Nucleus</h4>
                                <p>The <strong>control center</strong> of the cell</p>
                                <p>Contains DNA - instructions for the cell</p>
                            </div>
                            
                            <div class="part">
                                <h4>🟡 Cytoplasm</h4>
                                <p>Jelly-like fluid that <strong>fills the cell</strong></p>
                                <p>Where chemical reactions happen</p>
                            </div>
                        </div>
                        
                        <div class="interactive-box" onclick="this.classList.toggle('revealed')">
                            <p class="prompt">🤔 Think of a cell like a factory. What would the nucleus be?</p>
                            <p class="answer">The nucleus is like the manager's office - it controls everything that happens in the cell factory!</p>
                        </div>
                    </div>
                `
            },
            {
                title: "From Cells to Organisms",
                content: `
                    <div class="content-block">
                        <h2>Organization of Living Things</h2>
                        <img src="https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800" alt="Human body systems" class="content-image">
                        
                        <p>Living things are organized from smallest to largest:</p>
                        
                        <div class="hierarchy-flow">
                            <div class="hierarchy-item">
                                <span class="h-icon">🔬</span>
                                <h4>Cells</h4>
                                <p>Basic unit of life</p>
                            </div>
                            <div class="arrow-down">↓</div>
                            <div class="hierarchy-item">
                                <span class="h-icon">🧬</span>
                                <h4>Tissues</h4>
                                <p>Group of similar cells</p>
                            </div>
                            <div class="arrow-down">↓</div>
                            <div class="hierarchy-item">
                                <span class="h-icon">❤️</span>
                                <h4>Organs</h4>
                                <p>Different tissues working together</p>
                            </div>
                            <div class="arrow-down">↓</div>
                            <div class="hierarchy-item">
                                <span class="h-icon">🫁</span>
                                <h4>Organ Systems</h4>
                                <p>Organs working together</p>
                            </div>
                            <div class="arrow-down">↓</div>
                            <div class="hierarchy-item">
                                <span class="h-icon">🧍</span>
                                <h4>Organism</h4>
                                <p>Complete living thing</p>
                            </div>
                        </div>
                    </div>
                `
            },
            {
                title: "Human Body Systems",
                content: `
                    <div class="content-block">
                        <h2>Major Body Systems</h2>
                        <img src="https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=800" alt="Human body" class="content-image">
                        
                        <p>Your body has many systems that work together to keep you alive:</p>
                        
                        <div class="systems-grid">
                            <div class="system-card">
                                <h4>🫁 Respiratory System</h4>
                                <p>Breathing - gets oxygen in, carbon dioxide out</p>
                                <p><em>Parts: Nose, windpipe, lungs</em></p>
                            </div>
                            
                            <div class="system-card">
                                <h4>❤️ Circulatory System</h4>
                                <p>Transports blood around the body</p>
                                <p><em>Parts: Heart, blood vessels, blood</em></p>
                            </div>
                            
                            <div class="system-card">
                                <h4>🍽️ Digestive System</h4>
                                <p>Breaks down food for energy</p>
                                <p><em>Parts: Mouth, stomach, intestines</em></p>
                            </div>
                            
                            <div class="system-card">
                                <h4>🦴 Skeletal System</h4>
                                <p>Supports and protects the body</p>
                                <p><em>Parts: Bones, joints</em></p>
                            </div>
                            
                            <div class="system-card">
                                <h4>💪 Muscular System</h4>
                                <p>Allows movement</p>
                                <p><em>Parts: Muscles</em></p>
                            </div>
                            
                            <div class="system-card">
                                <h4>🧠 Nervous System</h4>
                                <p>Controls body and processes information</p>
                                <p><em>Parts: Brain, spinal cord, nerves</em></p>
                            </div>
                        </div>
                        
                        <div class="key-points">
                            <h3>📌 Systems Work Together!</h3>
                            <p>Example: When you run, your muscular system moves your legs, respiratory system breathes faster, and circulatory system pumps more blood to deliver oxygen!</p>
                        </div>
                    </div>
                `
            }
        ],
        questions: [
            {
                question: "What is the basic unit of all living things?",
                options: ["Atom", "Cell", "Organ", "Tissue"],
                correct: 1,
                explanation: "The cell is the basic unit of life. All living things are made of cells."
            },
            {
                question: "Which part of the cell controls all its activities?",
                options: ["Cell membrane", "Cytoplasm", "Nucleus", "Cell wall"],
                correct: 2,
                explanation: "The nucleus is the control center of the cell, containing genetic material."
            },
            {
                question: "What is a group of similar cells working together called?",
                options: ["Organ", "System", "Tissue", "Organism"],
                correct: 2,
                explanation: "A tissue is a group of similar cells performing the same function."
            },
            {
                question: "Which system is responsible for breaking down food?",
                options: ["Respiratory system", "Circulatory system", "Digestive system", "Skeletal system"],
                correct: 2,
                explanation: "The digestive system breaks down food into nutrients that the body can use."
            },
            {
                question: "What surrounds and protects the cell?",
                options: ["Nucleus", "Cytoplasm", "Cell membrane", "Vacuole"],
                correct: 2,
                explanation: "The cell membrane surrounds the cell and controls what enters and leaves."
            }
        ]
    },
    {
        id: "reproduction",
        name: "Plant Reproduction",
        icon: "🌸",
        color: "#ec4899",
        description: "How plants reproduce and grow",
        sections: [
            {
                title: "Introduction to Plant Reproduction",
                content: `
                    <div class="content-block">
                        <h2>How Plants Make New Plants</h2>
                        <img src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800" alt="Flowers blooming" class="content-image">
                        
                        <p>Plants reproduce to create new plants. Many plants use <strong>flowers</strong> to reproduce.</p>
                        
                        <div class="info-card pink">
                            <h3>🌸 Why Flowers are Important:</h3>
                            <ul>
                                <li>Flowers are the <strong>reproductive parts</strong> of many plants</li>
                                <li>They contain <strong>male and female</strong> parts</li>
                                <li>After pollination, flowers develop into <strong>fruits with seeds</strong></li>
                            </ul>
                        </div>
                        
                        <div class="fun-fact">
                            <span class="fact-icon">🌻</span>
                            <p><strong>Did you know?</strong> A sunflower head is actually made up of thousands of tiny flowers!</p>
                        </div>
                    </div>
                `
            },
            {
                title: "Parts of a Flower",
                content: `
                    <div class="content-block">
                        <h2>Flower Structure</h2>
                        
                        <div class="diagram-container">
                            <svg viewBox="0 0 400 320" class="diagram-svg">
                                <rect x="190" y="200" width="20" height="120" fill="#228B22"/>
                                <ellipse cx="200" cy="200" rx="40" ry="15" fill="#90EE90"/>
                                <ellipse cx="150" cy="195" rx="25" ry="8" fill="#228B22" transform="rotate(-30, 150, 195)"/>
                                <ellipse cx="250" cy="195" rx="25" ry="8" fill="#228B22" transform="rotate(30, 250, 195)"/>
                                <ellipse cx="130" cy="150" rx="40" ry="20" fill="#FF69B4" transform="rotate(-45, 130, 150)"/>
                                <ellipse cx="270" cy="150" rx="40" ry="20" fill="#FF69B4" transform="rotate(45, 270, 150)"/>
                                <ellipse cx="200" cy="100" rx="35" ry="50" fill="#FF69B4"/>
                                <ellipse cx="160" cy="180" rx="35" ry="18" fill="#FFB6C1" transform="rotate(-20, 160, 180)"/>
                                <ellipse cx="240" cy="180" rx="35" ry="18" fill="#FFB6C1" transform="rotate(20, 240, 180)"/>
                                <ellipse cx="200" cy="185" rx="12" ry="20" fill="#FFE4B5" stroke="#DAA520" stroke-width="2"/>
                                <rect x="196" y="140" width="8" height="45" fill="#DAA520"/>
                                <ellipse cx="200" cy="135" rx="12" ry="8" fill="#DAA520"/>
                                <g stroke="#8B4513" stroke-width="2">
                                    <line x1="175" y1="185" x2="165" y2="145"/>
                                    <line x1="225" y1="185" x2="235" y2="145"/>
                                    <line x1="185" y1="185" x2="180" y2="140"/>
                                    <line x1="215" y1="185" x2="220" y2="140"/>
                                </g>
                                <ellipse cx="165" cy="140" rx="8" ry="5" fill="#FFD700"/>
                                <ellipse cx="235" cy="140" rx="8" ry="5" fill="#FFD700"/>
                                <ellipse cx="180" cy="135" rx="7" ry="4" fill="#FFD700"/>
                                <ellipse cx="220" cy="135" rx="7" ry="4" fill="#FFD700"/>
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
                                <rect x="30" y="270" width="12" height="12" fill="#DAA520"/>
                                <text x="47" y="280" font-size="9" fill="#333">Pistil (♀ female)</text>
                                <rect x="30" y="288" width="12" height="12" fill="#FFD700"/>
                                <text x="47" y="298" font-size="9" fill="#333">Stamen (♂ male)</text>
                            </svg>
                        </div>
                        
                        <p>A complete flower has both male and female parts:</p>
                        
                        <div class="flower-parts">
                            <div class="part-section male">
                                <h4>♂️ Male Parts (Stamen)</h4>
                                <div class="part">
                                    <strong>Anther:</strong> Makes pollen (contains male cells)
                                </div>
                                <div class="part">
                                    <strong>Filament:</strong> Holds up the anther
                                </div>
                            </div>
                            
                            <div class="part-section female">
                                <h4>♀️ Female Parts (Pistil)</h4>
                                <div class="part">
                                    <strong>Stigma:</strong> Sticky top that catches pollen
                                </div>
                                <div class="part">
                                    <strong>Style:</strong> Tube connecting stigma to ovary
                                </div>
                                <div class="part">
                                    <strong>Ovary:</strong> Contains ovules (female cells) - becomes the fruit
                                </div>
                            </div>
                            
                            <div class="part-section other">
                                <h4>🌸 Other Parts</h4>
                                <div class="part">
                                    <strong>Petals:</strong> Colorful parts that attract pollinators
                                </div>
                                <div class="part">
                                    <strong>Sepals:</strong> Green parts that protect the bud
                                </div>
                            </div>
                        </div>
                    </div>
                `
            },
            {
                title: "Pollination",
                content: `
                    <div class="content-block">
                        <h2>Pollination</h2>
                        <img src="https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=800" alt="Bee pollinating" class="content-image">
                        
                        <p><strong>Pollination</strong> is the transfer of pollen from the anther to the stigma.</p>
                        
                        <div class="pollination-types">
                            <div class="poll-card">
                                <h4>🐝 Insect Pollination</h4>
                                <p>Insects like bees visit flowers for nectar</p>
                                <p>Pollen sticks to their bodies and transfers to other flowers</p>
                                <p><em>Flowers are: colorful, fragrant, have nectar</em></p>
                            </div>
                            
                            <div class="poll-card">
                                <h4>💨 Wind Pollination</h4>
                                <p>Wind carries pollen from one flower to another</p>
                                <p>Common in grasses and many trees</p>
                                <p><em>Flowers are: small, no smell, lots of light pollen</em></p>
                            </div>
                        </div>
                        
                        <div class="diagram-box">
                            <h4>Pollination Process:</h4>
                            <div class="process-flow">
                                <div class="process-step">🌸 Pollen on anther</div>
                                <div class="arrow">→</div>
                                <div class="process-step">🐝 Carried by insect/wind</div>
                                <div class="arrow">→</div>
                                <div class="process-step">🌺 Lands on stigma</div>
                            </div>
                        </div>
                    </div>
                `
            },
            {
                title: "Fertilization and Seed Formation",
                content: `
                    <div class="content-block">
                        <h2>From Pollen to Seed</h2>
                        <img src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=800" alt="Seeds" class="content-image">
                        
                        <p>After pollination, <strong>fertilization</strong> happens:</p>
                        
                        <div class="cycle-steps">
                            <div class="step">
                                <span class="step-num">1</span>
                                <h4>Pollen Tube Grows</h4>
                                <p>Pollen grain grows a tube down through the style</p>
                            </div>
                            <div class="step">
                                <span class="step-num">2</span>
                                <h4>Fertilization</h4>
                                <p>Male cell joins with female cell (ovule) in the ovary</p>
                            </div>
                            <div class="step">
                                <span class="step-num">3</span>
                                <h4>Seed Forms</h4>
                                <p>Fertilized ovule develops into a seed</p>
                            </div>
                            <div class="step">
                                <span class="step-num">4</span>
                                <h4>Fruit Forms</h4>
                                <p>Ovary wall develops into fruit to protect seeds</p>
                            </div>
                        </div>
                        
                        <div class="fun-fact">
                            <span class="fact-icon">🍎</span>
                            <p><strong>Think about it:</strong> Every fruit you eat was once a flower's ovary! The seeds inside came from ovules.</p>
                        </div>
                    </div>
                `
            },
            {
                title: "Seed Dispersal",
                content: `
                    <div class="content-block">
                        <h2>Spreading Seeds</h2>
                        <img src="https://images.unsplash.com/photo-1533038590840-1cde6e668a91?w=800" alt="Dandelion seeds" class="content-image">
                        
                        <p><strong>Seed dispersal</strong> is how seeds are spread away from the parent plant. This prevents overcrowding!</p>
                        
                        <div class="dispersal-methods">
                            <div class="method">
                                <span class="method-icon">💨</span>
                                <h4>Wind</h4>
                                <p>Light seeds with wings or parachutes</p>
                                <p><em>Examples: Dandelion, maple, sycamore</em></p>
                            </div>
                            
                            <div class="method">
                                <span class="method-icon">🐦</span>
                                <h4>Animals</h4>
                                <p>Seeds eaten and passed out, or stick to fur</p>
                                <p><em>Examples: Berries, burrs</em></p>
                            </div>
                            
                            <div class="method">
                                <span class="method-icon">💧</span>
                                <h4>Water</h4>
                                <p>Seeds float and are carried by water</p>
                                <p><em>Examples: Coconut, lotus</em></p>
                            </div>
                            
                            <div class="method">
                                <span class="method-icon">💥</span>
                                <h4>Explosion</h4>
                                <p>Seed pods burst open and scatter seeds</p>
                                <p><em>Examples: Pea pods, touch-me-not</em></p>
                            </div>
                        </div>
                    </div>
                `
            },
            {
                title: "Germination",
                content: `
                    <div class="content-block">
                        <h2>Seeds Growing into Plants</h2>
                        <img src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800" alt="Seedling growing" class="content-image">
                        
                        <p><strong>Germination</strong> is when a seed starts to grow into a new plant.</p>
                        
                        <div class="info-card green">
                            <h3>🌱 Conditions Needed for Germination:</h3>
                            <ul>
                                <li><strong>Water</strong> - to soften seed coat and start reactions</li>
                                <li><strong>Warmth</strong> - right temperature for growth</li>
                                <li><strong>Air (Oxygen)</strong> - for respiration and energy</li>
                            </ul>
                            <p><em>Note: Seeds do NOT need light to germinate!</em></p>
                        </div>
                        
                        <div class="cycle-steps horizontal">
                            <div class="step small">
                                <span class="step-num">1</span>
                                <p>Seed absorbs water</p>
                            </div>
                            <div class="step small">
                                <span class="step-num">2</span>
                                <p>Seed coat breaks</p>
                            </div>
                            <div class="step small">
                                <span class="step-num">3</span>
                                <p>Root grows down</p>
                            </div>
                            <div class="step small">
                                <span class="step-num">4</span>
                                <p>Shoot grows up</p>
                            </div>
                            <div class="step small">
                                <span class="step-num">5</span>
                                <p>Leaves appear</p>
                            </div>
                        </div>
                        
                        <div class="key-points">
                            <h3>📌 Remember:</h3>
                            <p>The seed contains stored food to help the baby plant grow until its leaves can make food through photosynthesis!</p>
                        </div>
                    </div>
                `
            }
        ],
        questions: [
            {
                question: "What is the male reproductive part of a flower?",
                options: ["Pistil", "Stamen", "Petal", "Sepal"],
                correct: 1,
                explanation: "The stamen is the male part, consisting of the anther (produces pollen) and filament."
            },
            {
                question: "What is pollination?",
                options: ["Seeds growing", "Flowers blooming", "Transfer of pollen from anther to stigma", "Fruit forming"],
                correct: 2,
                explanation: "Pollination is when pollen grains are transferred from the anther to the stigma."
            },
            {
                question: "Which insect is a common pollinator?",
                options: ["Ant", "Bee", "Spider", "Cockroach"],
                correct: 1,
                explanation: "Bees are important pollinators as they visit flowers for nectar and transfer pollen."
            },
            {
                question: "What does a seed need to germinate?",
                options: ["Light only", "Water, warmth, and air", "Soil only", "Fertilizer only"],
                correct: 1,
                explanation: "Seeds need water, warmth, and air (oxygen) to germinate and start growing."
            },
            {
                question: "What is the female reproductive part of a flower?",
                options: ["Stamen", "Petal", "Pistil", "Anther"],
                correct: 2,
                explanation: "The pistil (or carpel) is the female part, containing the stigma, style, and ovary."
            }
        ]
    }
];
