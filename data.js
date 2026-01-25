// P5 Learning Hub - Question Data
// Based on Singapore P5 Math & Science Curriculum

const subjectsData = {
    math: {
        name: "Mathematics",
        icon: "🔢",
        topics: [
            {
                id: "ratio",
                name: "Ratio",
                icon: "⚖️",
                description: "Learn about comparing quantities",
                questions: [
                    {
                        question: "The ratio of boys to girls in a class is 3:5. If there are 15 boys, how many girls are there?",
                        options: ["20 girls", "25 girls", "30 girls", "35 girls"],
                        correct: 1,
                        explanation: "If 3 units = 15 boys, then 1 unit = 5. Girls = 5 units = 5 × 5 = 25 girls."
                    },
                    {
                        question: "Tom and Jerry share $80 in the ratio 3:5. How much does Jerry get?",
                        options: ["$30", "$40", "$50", "$60"],
                        correct: 2,
                        explanation: "Total units = 3 + 5 = 8. One unit = $80 ÷ 8 = $10. Jerry gets 5 × $10 = $50."
                    },
                    {
                        question: "The ratio of red to blue marbles is 2:3. If there are 20 marbles in total, how many are red?",
                        options: ["6", "8", "10", "12"],
                        correct: 1,
                        explanation: "Total units = 2 + 3 = 5. One unit = 20 ÷ 5 = 4. Red = 2 × 4 = 8 marbles."
                    },
                    {
                        question: "Amy has 3 times as many stickers as Ben. If Amy has 36 stickers, how many does Ben have?",
                        options: ["9", "12", "15", "18"],
                        correct: 1,
                        explanation: "Amy : Ben = 3 : 1. If Amy has 36, Ben has 36 ÷ 3 = 12 stickers."
                    },
                    {
                        question: "A recipe uses flour and sugar in the ratio 4:1. If you use 200g of flour, how much sugar do you need?",
                        options: ["40g", "50g", "60g", "80g"],
                        correct: 1,
                        explanation: "4 units = 200g, so 1 unit = 50g. Sugar = 1 unit = 50g."
                    }
                ]
            },
            {
                id: "percentage",
                name: "Percentage",
                icon: "%",
                description: "Master percentages and discounts",
                questions: [
                    {
                        question: "What is 25% of 80?",
                        options: ["15", "20", "25", "30"],
                        correct: 1,
                        explanation: "25% = 25/100 = 1/4. So 25% of 80 = 80 ÷ 4 = 20."
                    },
                    {
                        question: "A shirt costs $50. During a sale, it has a 20% discount. What is the sale price?",
                        options: ["$35", "$40", "$45", "$30"],
                        correct: 1,
                        explanation: "20% of $50 = $10 discount. Sale price = $50 - $10 = $40."
                    },
                    {
                        question: "Express 3/4 as a percentage.",
                        options: ["25%", "50%", "75%", "80%"],
                        correct: 2,
                        explanation: "3/4 = 3 ÷ 4 = 0.75 = 75%."
                    },
                    {
                        question: "Mary scored 45 out of 50 in a test. What percentage did she score?",
                        options: ["85%", "88%", "90%", "92%"],
                        correct: 2,
                        explanation: "45/50 = 90/100 = 90%."
                    },
                    {
                        question: "A bag originally costs $120. After a discount, it costs $84. What is the percentage discount?",
                        options: ["25%", "30%", "35%", "40%"],
                        correct: 1,
                        explanation: "Discount = $120 - $84 = $36. Percentage = (36/120) × 100 = 30%."
                    }
                ]
            },
            {
                id: "proportion",
                name: "Proportion",
                icon: "📊",
                description: "Understand direct and inverse proportion",
                questions: [
                    {
                        question: "If 5 books cost $35, how much do 8 books cost?",
                        options: ["$48", "$52", "$56", "$60"],
                        correct: 2,
                        explanation: "1 book = $35 ÷ 5 = $7. 8 books = 8 × $7 = $56."
                    },
                    {
                        question: "A car travels 150 km in 3 hours. At the same speed, how far will it travel in 5 hours?",
                        options: ["200 km", "225 km", "250 km", "275 km"],
                        correct: 2,
                        explanation: "Speed = 150 ÷ 3 = 50 km/h. In 5 hours = 50 × 5 = 250 km."
                    },
                    {
                        question: "6 workers can complete a job in 12 days. How many days will 9 workers take?",
                        options: ["6 days", "8 days", "10 days", "18 days"],
                        correct: 1,
                        explanation: "This is inverse proportion. 6 × 12 = 9 × x. x = 72 ÷ 9 = 8 days."
                    },
                    {
                        question: "3 identical taps can fill a tank in 4 hours. How long will 6 taps take?",
                        options: ["1 hour", "2 hours", "3 hours", "8 hours"],
                        correct: 1,
                        explanation: "Inverse proportion: 3 × 4 = 6 × x. x = 12 ÷ 6 = 2 hours."
                    },
                    {
                        question: "If 12 pencils cost $4.80, how much do 20 pencils cost?",
                        options: ["$6.00", "$7.00", "$8.00", "$9.00"],
                        correct: 2,
                        explanation: "1 pencil = $4.80 ÷ 12 = $0.40. 20 pencils = 20 × $0.40 = $8.00."
                    }
                ]
            },
            {
                id: "fractions",
                name: "Fractions",
                icon: "½",
                description: "Add, subtract, multiply and divide fractions",
                questions: [
                    {
                        question: "What is 2/3 + 1/4?",
                        options: ["3/7", "11/12", "5/7", "7/12"],
                        correct: 1,
                        explanation: "2/3 + 1/4 = 8/12 + 3/12 = 11/12."
                    },
                    {
                        question: "What is 3/4 × 2/5?",
                        options: ["5/9", "6/20", "3/10", "6/9"],
                        correct: 2,
                        explanation: "3/4 × 2/5 = (3×2)/(4×5) = 6/20 = 3/10."
                    },
                    {
                        question: "What is 5/6 - 1/3?",
                        options: ["4/3", "1/2", "2/3", "1/6"],
                        correct: 1,
                        explanation: "5/6 - 1/3 = 5/6 - 2/6 = 3/6 = 1/2."
                    },
                    {
                        question: "What is 3/4 ÷ 1/2?",
                        options: ["3/8", "3/2", "1/2", "6/4"],
                        correct: 1,
                        explanation: "3/4 ÷ 1/2 = 3/4 × 2/1 = 6/4 = 3/2 or 1½."
                    },
                    {
                        question: "Simplify 12/18 to its lowest terms.",
                        options: ["6/9", "4/6", "2/3", "3/4"],
                        correct: 2,
                        explanation: "12/18 ÷ 6/6 = 2/3."
                    }
                ]
            }
        ]
    },
    science: {
        name: "Science",
        icon: "🔬",
        topics: [
            {
                id: "water",
                name: "Water & States of Matter",
                icon: "💧",
                description: "Learn about water cycle and matter states",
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
                        options: ["They move faster", "They move slower", "They disappear", "They get smaller"],
                        correct: 1,
                        explanation: "When water freezes, molecules lose energy and move slower, forming a fixed arrangement."
                    }
                ]
            },
            {
                id: "plants",
                name: "Plant Transport System",
                icon: "🌱",
                description: "How water and nutrients move in plants",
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
                        options: ["Pores", "Stomata", "Roots", "Veins"],
                        correct: 1,
                        explanation: "Stomata are tiny openings on leaves that allow gases and water vapour to pass through."
                    },
                    {
                        question: "What type of tubes transport water from roots to leaves?",
                        options: ["Xylem", "Phloem", "Stomata", "Roots"],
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
                description: "Heart, blood, and blood vessels",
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
                description: "Circuits, conductors and insulators",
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
                description: "Basic unit of life and body systems",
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
                description: "How plants reproduce and grow",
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
        ]
    }
};

// Flashcards data
const flashcardsData = [
    // Math
    { front: "What is a ratio?", back: "A ratio compares two or more quantities of the same type.", subject: "math" },
    { front: "How do you find percentage of a number?", back: "Multiply the number by the percentage and divide by 100.", subject: "math" },
    { front: "What is direct proportion?", back: "When one quantity increases, the other increases by the same factor.", subject: "math" },
    { front: "What is inverse proportion?", back: "When one quantity increases, the other decreases proportionally.", subject: "math" },
    { front: "How do you simplify a fraction?", back: "Divide both numerator and denominator by their highest common factor.", subject: "math" },
    { front: "What does 50% mean?", back: "50% means 50 out of 100, or half (1/2).", subject: "math" },
    { front: "Ratio 3:5 means...", back: "For every 3 parts of one quantity, there are 5 parts of another.", subject: "math" },
    { front: "How do you add fractions with different denominators?", back: "Find a common denominator, convert fractions, then add numerators.", subject: "math" },
    
    // Science
    { front: "What is evaporation?", back: "The process where liquid water changes to water vapour (gas) by gaining heat.", subject: "science" },
    { front: "What is condensation?", back: "The process where water vapour changes to liquid water by losing heat.", subject: "science" },
    { front: "What are stomata?", back: "Tiny openings on leaves that allow gases and water vapour to pass through.", subject: "science" },
    { front: "What is transpiration?", back: "The loss of water vapour from plants through stomata in leaves.", subject: "science" },
    { front: "What is the function of xylem?", back: "To transport water and minerals from roots to leaves.", subject: "science" },
    { front: "What do arteries do?", back: "Carry blood away from the heart to the body.", subject: "science" },
    { front: "What do veins do?", back: "Carry blood from the body back to the heart.", subject: "science" },
    { front: "What is a conductor?", back: "A material that allows electricity to flow through it easily (e.g., metals).", subject: "science" },
    { front: "What is an insulator?", back: "A material that does not allow electricity to flow through it (e.g., rubber, plastic).", subject: "science" },
    { front: "What is the nucleus?", back: "The control center of a cell that contains genetic material.", subject: "science" },
    { front: "What is pollination?", back: "The transfer of pollen from the anther to the stigma of a flower.", subject: "science" },
    { front: "What does chlorophyll do?", back: "The green pigment that captures light energy for photosynthesis.", subject: "science" }
];

// Achievements data
const achievementsData = [
    { id: "first_quiz", name: "First Steps", description: "Complete your first quiz", icon: "🎯", unlocked: false },
    { id: "perfect_score", name: "Perfect!", description: "Get 100% on a quiz", icon: "⭐", unlocked: false },
    { id: "math_master", name: "Math Master", description: "Complete all Math topics", icon: "🔢", unlocked: false },
    { id: "science_star", name: "Science Star", description: "Complete all Science topics", icon: "🔬", unlocked: false },
    { id: "streak_3", name: "On Fire", description: "Maintain a 3-day streak", icon: "🔥", unlocked: false },
    { id: "streak_7", name: "Week Warrior", description: "Maintain a 7-day streak", icon: "💪", unlocked: false },
    { id: "flashcard_50", name: "Card Shark", description: "Review 50 flashcards", icon: "🎴", unlocked: false },
    { id: "quiz_10", name: "Quiz Champion", description: "Complete 10 quizzes", icon: "🏆", unlocked: false }
];
