const SCREENER_QUESTIONS = {
    // Red Track (Number Sense)
    part1: [
        { q: "What is the value of 5 in 3512?", a: "500", isFraction: false }, // Place Value
        { q: "Round 472 to the nearest 100.", a: "500", isFraction: false }, // Rounding
        { q: "Which is larger: 809 or 890?", a: "890", isFraction: false }, // Comparing Numbers
        { q: "What is the Highest Common Factor of 12 and 16?", a: "4", isFraction: false }, // Multiples & Factors
        { q: "Which of these is prime: 15, 21, 23, 27? Type the prime number.", a: "23", isFraction: false } // Prime Numbers
    ],
    // Blue Track (Operations)
    part2: [
        { q: "345 + 127 =", a: "472", isFraction: false }, // Column Addition
        { q: "832 - 295 =", a: "537", isFraction: false }, // Column Subtraction
        { q: "24 × 15 =", a: "360", isFraction: false }, // Long Multiplication
        { q: "456 ÷ 3 =", a: "152", isFraction: false }, // Short Division
        { q: "2 + 3 × 4 =", a: "14", isFraction: false } // Order of Operations
    ],
    // Green Track (Fractions)
    part3: [
        { q: "Write the fraction for two shaded parts out of three.", a: "2/3", isFraction: true }, // Identifying Fractions
        { q: "Write an equivalent fraction for 1/2 with a denominator of 4.", a: "2/4", isFraction: true }, // Equivalent Fractions
        { q: "Simplify 4/8 to its simplest form.", a: "1/2", isFraction: true }, // Simplify Fractions
        { q: "1/5 + 2/5 =", a: "3/5", isFraction: true }, // Add/Sub (Common Denominator)
        { q: "What is 1/4 of 16?", a: "4", isFraction: false } // Fraction of a Whole Number
    ],
    // Yellow Track (Integers)
    part4: [
        { q: "Write the integer for 5 degrees below zero.", a: "-5", isFraction: false }, // Identify Integers
        { q: "Which is larger: -2 or -5?", a: "-2", isFraction: false }, // Compare Integers
        { q: "5 + (-3) =", a: "2", isFraction: false }, // Add Integers
        { q: "5 - (-3) =", a: "8", isFraction: false }, // Subtract Integers
        { q: "-4 × 3 =", a: "-12", isFraction: false } // Multiply Integers
    ]
};
