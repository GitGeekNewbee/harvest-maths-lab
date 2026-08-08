const SCREENER_QUESTIONS = {
    part1: [
        { term: "Sum", definition: "The result of addition." },
        { term: "Product", definition: "The result of multiplication." },
        { term: "Difference", definition: "The result of subtraction." },
        { term: "Quotient", definition: "The result of division." },
        { term: "Numerator", definition: "The top number in a fraction." },
        { term: "Denominator", definition: "The bottom number in a fraction." }
    ],
    part2: [
        { q: "What is the value of the digit 5 in 3542?", a: "500" },
        { q: "Which is larger: 0.75 or 0.8?", a: "0.8" },
        { q: "Which is larger: -5 or -2?", a: "-2" },
        { q: "Round 345 to the nearest 10.", a: "350" },
        { q: "Round 8499 to the nearest 1000.", a: "8000" }
    ],
    part3: [
        { q: "7 &times; 8 =", a: "56" },
        { q: "54 &divide; 6 =", a: "9" },
        { q: "456 + 128 =", a: "584" },
        { q: "802 - 345 =", a: "457" },
        { q: "432 &divide; 12 =", a: "36" }
    ],
    part4: [
        { q: "Write the fraction for: 1 part shaded out of 4 total parts.", a: "1/4", isFraction: true },
        { q: "Which is larger: 1/2 or 1/3?", a: "1/2", isFraction: true },
        { q: "Write an equivalent fraction for 1/2 with a denominator of 4.", a: "2/4", isFraction: true },
        { q: "1/5 + 2/5 =", a: "3/5", isFraction: true },
        { q: "Write the fraction for three quarters.", a: "3/4", isFraction: true }
    ]
};
