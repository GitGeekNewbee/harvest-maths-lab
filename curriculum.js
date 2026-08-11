const CURRICULUM = {
    red: {
        name: "Number Sense",
        skills: [
            { id: "red_1", title: "Place Value to 1000s", conceptVisual: [
                `<div class="concept-visual-step"><strong>Step 1: Definition</strong><br>The value a digit has because of its place in a number.</div>`,
                `<div class="concept-visual-step"><strong>Step 2: Concrete Visual</strong><br>
                    <svg class="geometric-svg" viewBox="0 0 200 50">
                        <rect x="10" y="10" width="30" height="30" fill="#dc3545" /><text x="25" y="30" text-anchor="middle" fill="#fff" font-size="14">Th</text>
                        <rect x="50" y="10" width="30" height="30" fill="#007bff" /><text x="65" y="30" text-anchor="middle" fill="#fff" font-size="14">H</text>
                        <rect x="90" y="10" width="30" height="30" fill="#28a745" /><text x="105" y="30" text-anchor="middle" fill="#fff" font-size="14">T</text>
                        <rect x="130" y="10" width="30" height="30" fill="#ffc107" /><text x="145" y="30" text-anchor="middle" font-size="14">U</text>
                    </svg>
                </div>`,
                `<div class="concept-visual-step"><strong>Step 3: Example</strong><br>In 4325, the 3 is in the Hundreds place, so its value is 300.</div>`
            ] },
            { id: "red_2", title: "Rounding (10, 100, 1000)", conceptVisual: [
                `<div class="concept-visual-step"><strong>Step 1: The Rule</strong><br>Look at the digit to the right of the place you are rounding to.</div>`,
                `<div class="concept-visual-step"><strong>Step 2: 5 or More?</strong><br>If it is 5 or more, round up. If it is 4 or less, stay the same.</div>`,
                `<div class="concept-visual-step"><strong>Step 3: Visual</strong><br>
                    <svg class="geometric-svg" viewBox="0 0 200 50">
                        <line x1="20" y1="25" x2="180" y2="25" stroke="#333" stroke-width="2"/>
                        <circle cx="20" cy="25" r="4" fill="#333"/><text x="20" y="45" text-anchor="middle" font-size="10">70</text>
                        <circle cx="100" cy="25" r="4" fill="#dc3545"/><text x="100" y="15" text-anchor="middle" font-size="10" fill="#dc3545">75 (up)</text>
                        <circle cx="180" cy="25" r="4" fill="#333"/><text x="180" y="45" text-anchor="middle" font-size="10">80</text>
                    </svg>
                </div>`
            ] },
            { id: "red_3", title: "Comparing Numbers", conceptVisual: [
                `<div class="concept-visual-step"><strong>Step 1: The Rule</strong><br>Start comparing from the largest place value (left to right).</div>`,
                `<div class="concept-visual-step"><strong>Step 2: Example</strong><br>Compare 345 and 354. Hundreds are the same (3).</div>`,
                `<div class="concept-visual-step"><strong>Step 3: Finding the Difference</strong><br>Look at the tens: 4 is less than 5, so 345 &lt; 354.</div>`
            ] },
            { id: "red_4", title: "Multiples & Factors", conceptVisual: [
                `<div class="concept-visual-step"><strong>Step 1: Factors</strong><br>Factors divide exactly into a number. e.g. Factors of 12: 1, 2, 3, 4, 6, 12</div>`,
                `<div class="concept-visual-step"><strong>Step 2: Multiples</strong><br>Multiples are in the times table. e.g. Multiples of 3: 3, 6, 9, 12...</div>`,
                `<div class="concept-visual-step"><strong>Step 3: Highest Common Factor (HCF)</strong><br>The largest factor two numbers share. HCF of 8 and 12 is 4.</div>`,
                `<div class="concept-visual-step"><strong>Step 4: Lowest Common Multiple (LCM)</strong><br>The smallest multiple two numbers share. LCM of 4 and 6 is 12.</div>`
            ] },
            { id: "red_5", title: "Prime Numbers", conceptVisual: [
                `<div class="concept-visual-step"><strong>Step 1: Definition</strong><br>A number with exactly two factors: 1 and itself.</div>`,
                `<div class="concept-visual-step"><strong>Step 2: Visual</strong><br>
                    <svg class="geometric-svg" viewBox="0 0 200 50">
                        <circle cx="70" cy="25" r="15" fill="#dc3545" /><text x="70" y="30" text-anchor="middle" fill="white">7</text>
                        <circle cx="130" cy="25" r="15" fill="#007bff" /><text x="130" y="30" text-anchor="middle" fill="white">11</text>
                    </svg>
                </div>`,
                `<div class="concept-visual-step"><strong>Step 3: List of Primes</strong><br>2, 3, 5, 7, 11, 13, 17, 19...</div>`
            ] }
        ]
    },
    blue: {
        name: "Operations",
        skills: [
            { id: "blue_1", title: "Column Addition", conceptVisual: [
                `<div class="concept-visual-step"><strong>Step 1: Alignment</strong><br>Align numbers by their place value columns.</div>`,
                `<div class="concept-visual-step"><strong>Step 2: Start from the Right</strong><br>Always start adding from the Units column.</div>`,
                `<div class="concept-visual-step"><strong>Step 3: Visual</strong><br>
                    <svg class="geometric-svg" viewBox="0 0 200 50">
                        <text x="100" y="20" text-anchor="middle" font-size="14" font-family="monospace">  12</text>
                        <text x="100" y="35" text-anchor="middle" font-size="14" font-family="monospace">+ 34</text>
                        <line x1="85" y1="40" x2="115" y2="40" stroke="#333" stroke-width="1"/>
                        <text x="100" y="50" text-anchor="middle" font-size="14" font-family="monospace">  46</text>
                    </svg>
                </div>`
            ] },
            { id: "blue_2", title: "Column Subtraction", conceptVisual: [
                `<div class="concept-visual-step"><strong>Step 1: Alignment</strong><br>Align numbers by their place value columns.</div>`,
                `<div class="concept-visual-step"><strong>Step 2: Borrowing</strong><br>If the top digit is smaller, borrow 1 ten from the next column to the left.</div>`,
                `<div class="concept-visual-step"><strong>Step 3: Visual</strong><br>
                    <svg class="geometric-svg" viewBox="0 0 200 50">
                        <text x="100" y="20" text-anchor="middle" font-size="14" font-family="monospace">  42</text>
                        <text x="100" y="35" text-anchor="middle" font-size="14" font-family="monospace">- 15</text>
                        <line x1="85" y1="40" x2="115" y2="40" stroke="#333" stroke-width="1"/>
                        <text x="100" y="50" text-anchor="middle" font-size="14" font-family="monospace">  27</text>
                    </svg>
                </div>`
            ] },
            { id: "blue_3", title: "Long Multiplication", conceptVisual: [
                `<div class="concept-visual-step"><strong>Step 1: Multiply by Units</strong><br>Multiply the top number by the units digit of the bottom number.</div>`,
                `<div class="concept-visual-step"><strong>Step 2: Multiply by Tens</strong><br>Place a 0 in the units column, then multiply by the tens digit.</div>`,
                `<div class="concept-visual-step"><strong>Step 3: Add</strong><br>Add the two results together.</div>`
            ] },
            { id: "blue_4", title: "Short Division", conceptVisual: [
                `<div class="concept-visual-step"><strong>Step 1: Setup</strong><br>Write the dividend (number being divided) inside, and the divisor outside.</div>`,
                `<div class="concept-visual-step"><strong>Step 2: Divide</strong><br>See how many times the divisor fits into each digit, from left to right.</div>`,
                `<div class="concept-visual-step"><strong>Step 3: Visual</strong><br>
                    <svg class="geometric-svg" viewBox="0 0 200 50">
                        <text x="90" y="30" text-anchor="end" font-size="14" font-family="monospace">2 )</text>
                        <line x1="95" y1="18" x2="135" y2="18" stroke="#333" stroke-width="1"/>
                        <text x="115" y="30" text-anchor="middle" font-size="14" font-family="monospace">456</text>
                        <text x="115" y="15" text-anchor="middle" font-size="14" font-family="monospace">228</text>
                    </svg>
                </div>`
            ] },
            { id: "blue_5", title: "Order of Operations", conceptVisual: [
                `<div class="concept-visual-step"><strong>Step 1: B O</strong><br>Brackets first, then Orders (indices).</div>`,
                `<div class="concept-visual-step"><strong>Step 2: D M</strong><br>Division and Multiplication (left to right).</div>`,
                `<div class="concept-visual-step"><strong>Step 3: A S</strong><br>Addition and Subtraction (left to right).</div>`,
                `<div class="concept-visual-step"><strong>Step 4: Example</strong><br>2 + 3 × 4 = 2 + 12 = 14 (Multiply before adding).</div>`
            ] }
        ]
    },
    green: {
        name: "Fractions",
        skills: [
            { id: "green_1", title: "Identifying Fractions", conceptVisual: [
                `<div class="concept-visual-step"><strong>Step 1: The Numerator</strong><br>The top number. It shows how many parts we have.</div>`,
                `<div class="concept-visual-step"><strong>Step 2: The Denominator</strong><br>The bottom number. It shows the total number of equal parts.</div>`,
                `<div class="concept-visual-step"><strong>Step 3: Visual</strong><br>
                    <svg class="geometric-svg" viewBox="0 0 200 50">
                        <circle cx="100" cy="25" r="20" fill="none" stroke="#333" stroke-width="2"/>
                        <path d="M 100 5 A 20 20 0 0 1 100 45 Z" fill="#28a745" stroke="#333" stroke-width="1"/>
                        <text x="135" y="30" font-size="12">1/2</text>
                    </svg>
                </div>`
            ] },
            { id: "green_2", title: "Equivalent Fractions", conceptVisual: [
                `<div class="concept-visual-step"><strong>Step 1: Meaning</strong><br>Fractions that look different but have the exact same value.</div>`,
                `<div class="concept-visual-step"><strong>Step 2: The Rule</strong><br>Multiply or divide the top AND bottom by the SAME number.</div>`,
                `<div class="concept-visual-step"><strong>Step 3: Visual</strong><br>
                    <svg class="geometric-svg" viewBox="0 0 200 50">
                        <rect x="30" y="10" width="60" height="30" fill="none" stroke="#333"/>
                        <rect x="30" y="10" width="30" height="30" fill="#28a745"/>
                        <text x="60" y="25" text-anchor="middle" font-size="14" fill="white">1/2</text>

                        <rect x="110" y="10" width="60" height="30" fill="none" stroke="#333"/>
                        <rect x="110" y="10" width="30" height="30" fill="#28a745"/>
                        <line x1="110" y1="25" x2="170" y2="25" stroke="#333"/>
                    </svg>
                </div>`
            ] },
            { id: "green_3", title: "Simplify Fractions", conceptVisual: [
                `<div class="concept-visual-step"><strong>Step 1: Goal</strong><br>Make a fraction as simple as possible (smallest numbers).</div>`,
                `<div class="concept-visual-step"><strong>Step 2: The Method</strong><br>Find the Highest Common Factor (HCF) for the top and bottom.</div>`,
                `<div class="concept-visual-step"><strong>Step 3: Example</strong><br>Divide both by the HCF. 4/8 &divide; 4/4 = 1/2.</div>`
            ] },
            { id: "green_4", title: "Add/Sub (Common Denominator)", conceptVisual: [
                `<div class="concept-visual-step"><strong>Step 1: Check Denominators</strong><br>Are they the same? If yes, keep the denominator exactly the same.</div>`,
                `<div class="concept-visual-step"><strong>Step 2: Calculate</strong><br>Add or subtract the numerators only.</div>`,
                `<div class="concept-visual-step"><strong>Step 3: Visual</strong><br>
                    <svg class="geometric-svg" viewBox="0 0 200 50">
                        <text x="100" y="30" text-anchor="middle" font-size="14">1/5 + 2/5 = (1+2)/5 = 3/5</text>
                    </svg>
                </div>`
            ] },
            { id: "green_5", title: "Fraction of a Whole Number", conceptVisual: [
                `<div class="concept-visual-step"><strong>Step 1: Divide</strong><br>Divide the whole number by the denominator (bottom).</div>`,
                `<div class="concept-visual-step"><strong>Step 2: Multiply</strong><br>Multiply that answer by the numerator (top).</div>`,
                `<div class="concept-visual-step"><strong>Step 3: Example</strong><br>3/4 of 20 = (20 &divide; 4) × 3 = 5 × 3 = 15.</div>`
            ] }
        ]
    },
    yellow: {
        name: "Integers",
        skills: [
            { id: "yellow_1", title: "Identify Integers", conceptVisual: [
                `<div class="concept-visual-step"><strong>Step 1: Definition</strong><br>Whole numbers, including positive, negative, and zero.</div>`,
                `<div class="concept-visual-step"><strong>Step 2: Negative Contexts</strong><br>Below zero, debts, losses, and descending usually mean negative integers.</div>`,
                `<div class="concept-visual-step"><strong>Step 3: Visual</strong><br>
                    <svg class="geometric-svg" viewBox="0 0 200 50">
                        <line x1="10" y1="25" x2="190" y2="25" stroke="#333" stroke-width="2"/>
                        <circle cx="50" cy="25" r="4" fill="#333"/><text x="50" y="45" text-anchor="middle" font-size="10">-5</text>
                        <circle cx="100" cy="25" r="4" fill="#333"/><text x="100" y="45" text-anchor="middle" font-size="10">0</text>
                        <circle cx="150" cy="25" r="4" fill="#333"/><text x="150" y="45" text-anchor="middle" font-size="10">5</text>
                    </svg>
                </div>`
            ] },
            { id: "yellow_2", title: "Compare Integers", conceptVisual: [
                `<div class="concept-visual-step"><strong>Step 1: The Number Line</strong><br>Numbers further to the right are always larger.</div>`,
                `<div class="concept-visual-step"><strong>Step 2: Negative Numbers</strong><br>The closer a negative number is to zero, the larger it is.</div>`,
                `<div class="concept-visual-step"><strong>Step 3: Example</strong><br>-2 is closer to zero than -5. So, -2 &gt; -5.</div>`
            ] },
            { id: "yellow_3", title: "Add Integers", conceptVisual: [
                `<div class="concept-visual-step"><strong>Step 1: The Rule</strong><br>Adding a negative number is exactly the same as subtracting.</div>`,
                `<div class="concept-visual-step"><strong>Step 2: Rewrite</strong><br>Change "+ (-)" into "-".</div>`,
                `<div class="concept-visual-step"><strong>Step 3: Example</strong><br>5 + (-3) becomes 5 - 3 = 2.</div>`
            ] },
            { id: "yellow_4", title: "Subtract Integers", conceptVisual: [
                `<div class="concept-visual-step"><strong>Step 1: The Rule</strong><br>Subtracting a negative number is exactly the same as adding.</div>`,
                `<div class="concept-visual-step"><strong>Step 2: Rewrite</strong><br>Change "- (-)" into "+".</div>`,
                `<div class="concept-visual-step"><strong>Step 3: Example</strong><br>5 - (-3) becomes 5 + 3 = 8.</div>`
            ] },
            { id: "yellow_5", title: "Multiply Integers (Basic)", conceptVisual: [
                `<div class="concept-visual-step"><strong>Step 1: Same Signs</strong><br>If both numbers are positive, or both are negative, the answer is POSITIVE. (+) × (+) = (+) and (-) × (-) = (+).</div>`,
                `<div class="concept-visual-step"><strong>Step 2: Different Signs</strong><br>If one is positive and one is negative, the answer is NEGATIVE. (+) × (-) = (-).</div>`,
                `<div class="concept-visual-step"><strong>Step 3: Examples</strong><br>-4 × -2 = 8. But 4 × -2 = -8.</div>`
            ] }
        ]
    }
};

class ContentGenerator {
    static generateQuestion(skillId) {
        // Red Track
        if (skillId === 'red_1') {
            let digits = [1, 2, 3, 4, 5, 6, 7, 8, 9];
            for (let i = digits.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [digits[i], digits[j]] = [digits[j], digits[i]];
            }
            const selectedDigits = digits.slice(0, 4);
            const num = selectedDigits.join('');
            const places = [
                { name: 'thousands', val: selectedDigits[0] * 1000 },
                { name: 'hundreds', val: selectedDigits[1] * 100 },
                { name: 'tens', val: selectedDigits[2] * 10 },
                { name: 'units', val: selectedDigits[3] }
            ];
            const p = places[Math.floor(Math.random() * places.length)];
            const digit = p.val.toString()[0];
            return {
                q: `What is the value of the digit ${digit} in ${num}?`,
                a: p.val.toString(),
                hint: `Look at the ${p.name} column.`,
                solution: `The digit ${digit} is in the ${p.name} place, so its value is ${p.val}.`,
                isFraction: false
            };
        }
        if (skillId === 'red_2') {
            const roundOptions = [10, 100, 1000];
            const roundTo = roundOptions[Math.floor(Math.random() * roundOptions.length)];
            const num = Math.floor(Math.random() * 9000) + 1000;
            const ans = Math.round(num / roundTo) * roundTo;
            return {
                q: `Round ${num} to the nearest ${roundTo}.`,
                a: ans.toString(),
                hint: `Look at the digit to the right of the ${roundTo}s place.`,
                solution: `Rounding ${num} to the nearest ${roundTo} gives ${ans}.`,
                isFraction: false
            };
        }
        if (skillId === 'red_3') {
             const n1 = Math.floor(Math.random() * 900) + 100;
             let n2 = Math.floor(Math.random() * 900) + 100;
             while(n1 === n2) n2 = Math.floor(Math.random() * 900) + 100;
             const ans = Math.max(n1, n2);
             return {
                 q: `Which is larger: ${n1} or ${n2}?`,
                 a: ans.toString(),
                 hint: `Compare the hundreds first, then tens, then units.`,
                 solution: `Comparing ${n1} and ${n2}, the larger number is ${ans}.`,
                 isFraction: false
             };
        }
        if (skillId === 'red_4') {
            const isHcf = Math.random() < 0.5;
            const a = Math.floor(Math.random() * 10) + 2;
            const b = Math.floor(Math.random() * 10) + 2;
            const n1 = a * (Math.floor(Math.random() * 3) + 1);
            const n2 = a * (Math.floor(Math.random() * 3) + 1);

            const gcd = (x, y) => (!y ? x : gcd(y, x % y));
            const lcm = (x, y) => (x * y) / gcd(x, y);

            if (isHcf) {
                const ans = gcd(n1, n2);
                return {
                    q: `What is the Highest Common Factor of ${n1} and ${n2}?`,
                    a: ans.toString(),
                    hint: `Find the largest number that divides exactly into both.`,
                    solution: `The Highest Common Factor of ${n1} and ${n2} is ${ans}.`,
                    isFraction: false
                };
            } else {
                const ans = lcm(n1, n2);
                return {
                    q: `What is the Lowest Common Multiple of ${n1} and ${n2}?`,
                    a: ans.toString(),
                    hint: `Find the smallest number that is in both their times tables.`,
                    solution: `The Lowest Common Multiple of ${n1} and ${n2} is ${ans}.`,
                    isFraction: false
                };
            }
        }
        if (skillId === 'red_5') {
            const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];
            const composites = [4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 25, 26, 27, 28, 30, 32, 33, 34, 35, 36, 38, 39, 40, 42, 44, 45, 46, 48, 49];

            const thePrime = primes[Math.floor(Math.random() * primes.length)];
            let options = [thePrime];
            while (options.length < 4) {
                const comp = composites[Math.floor(Math.random() * composites.length)];
                if (!options.includes(comp)) options.push(comp);
            }
            options.sort(() => Math.random() - 0.5);

            return {
                q: `Which of these is prime: ${options.join(', ')}? Type the prime number.`,
                a: thePrime.toString(),
                hint: `A prime number only has 1 and itself as factors.`,
                solution: `The only prime number in the list is ${thePrime}. It only has factors 1 and itself.`,
                isFraction: false
            };
        }

        // Blue Track
        if (skillId === 'blue_1') {
            const n1 = Math.floor(Math.random() * 900) + 100;
            const n2 = Math.floor(Math.random() * 900) + 100;
            const ans = n1 + n2;
            return {
                q: `${n1} + ${n2} =`,
                a: ans.toString(),
                hint: `Check your column alignment. Did you carry over correctly?`,
                solution: `${n1} + ${n2} = ${ans}. Make sure you aligned the columns correctly.`,
                isFraction: false
            };
        }
        if (skillId === 'blue_2') {
            // Ensure borrowing in the units column
            let tens = Math.floor(Math.random() * 90) + 10;
            let u1 = Math.floor(Math.random() * 8); // 0-7
            let u2 = u1 + Math.floor(Math.random() * (9 - u1)) + 1; // strictly greater than u1

            let n1 = tens * 10 + u1;
            let n2 = Math.floor(Math.random() * (tens - 1)) * 10 + u2;
            const ans = n1 - n2;

            return {
                q: `${n1} - ${n2} =`,
                a: ans.toString(),
                hint: `Since ${u1} is less than ${u2}, you must borrow from the tens column.`,
                solution: `${n1} - ${n2} = ${ans}. You needed to borrow since ${u1} < ${u2}.`,
                isFraction: false
            };
        }
        if (skillId === 'blue_3') {
            const n1 = Math.floor(Math.random() * 90) + 10;
            const n2 = Math.floor(Math.random() * 90) + 10;
            const ans = n1 * n2;
            return {
                q: `${n1} × ${n2} =`,
                a: ans.toString(),
                hint: `Multiply by the units, then by the tens (remember the zero placeholder). Add them together.`,
                solution: `${n1} × ${n2} = ${ans}.`,
                isFraction: false
            };
        }
        if (skillId === 'blue_4') {
            const divisor = Math.floor(Math.random() * 8) + 2; // 2-9
            // Ensure 3 digit dividend: dividend = divisor * quotient
            // minimum dividend = 100, maximum = 999
            const minQuotient = Math.ceil(100 / divisor);
            const maxQuotient = Math.floor(999 / divisor);
            const quotient = Math.floor(Math.random() * (maxQuotient - minQuotient + 1)) + minQuotient;
            const dividend = divisor * quotient;
            return {
                q: `${dividend} ÷ ${divisor} =`,
                a: quotient.toString(),
                hint: `See how many times ${divisor} fits into each digit from left to right.`,
                solution: `${dividend} ÷ ${divisor} = ${quotient}.`,
                isFraction: false
            };
        }
        if (skillId === 'blue_5') {
            const operations = [
                {
                    q: (a, b, c) => `${a} + ${b} × ${c}`,
                    a: (a, b, c) => a + (b * c),
                    hint: `Multiply before adding.`
                },
                {
                    q: (a, b, c) => `(${a} + ${b}) × ${c}`,
                    a: (a, b, c) => (a + b) * c,
                    hint: `Do brackets first.`
                },
                {
                    q: (a, b, c) => `${a} × ${b} - ${c}`,
                    a: (a, b, c) => (a * b) - c,
                    hint: `Multiply before subtracting.`
                },
                {
                    q: (a, b, c) => `${a * b} ÷ ${b} + ${c}`,
                    a: (a, b, c) => a + c,
                    hint: `Divide before adding.`
                }
            ];
            const op = operations[Math.floor(Math.random() * operations.length)];
            const a = Math.floor(Math.random() * 10) + 2;
            const b = Math.floor(Math.random() * 10) + 2;
            const c = Math.floor(Math.random() * 10) + 2;
            const ans = op.a(a, b, c);

            return {
                q: `${op.q(a, b, c)} =`,
                a: ans.toString(),
                hint: op.hint,
                solution: `${op.q(a, b, c)} = ${ans}. Remember BODMAS.`,
                isFraction: false
            };
        }

        // Green Track
        if (skillId === 'green_1') {
            const den = Math.floor(Math.random() * 7) + 3; // 3 to 9
            const num = Math.floor(Math.random() * (den - 1)) + 1;
            return {
                q: `Write the fraction for: ${num} part(s) shaded out of ${den} total parts.`,
                a: `${num}/${den}`,
                hint: `The total parts go on the bottom (denominator).`,
                solution: `The fraction is ${num}/${den}. The numerator is ${num} and the denominator is ${den}.`,
                isFraction: true
            };
        }
        if (skillId === 'green_2') {
             const baseNum = Math.floor(Math.random() * 3) + 1;
             const baseDen = baseNum + Math.floor(Math.random() * 3) + 1;
             const mult = Math.floor(Math.random() * 3) + 2;
             const newDen = baseDen * mult;
             return {
                 q: `Write an equivalent fraction for ${baseNum}/${baseDen} with a denominator of ${newDen}.`,
                 a: `${baseNum * mult}/${newDen}`,
                 hint: `What do you multiply ${baseDen} by to get ${newDen}? Do the same to the top.`,
                 solution: `To get a denominator of ${newDen}, we multiplied by ${mult}. Multiply the top by ${mult} too, to get ${baseNum * mult}/${newDen}.`,
                 isFraction: true
             };
        }
        if (skillId === 'green_3') {
            const gcd = (a, b) => (!b ? a : gcd(b, a % b));
            let baseNum, baseDen;
            do {
                baseNum = Math.floor(Math.random() * 8) + 1;
                baseDen = baseNum + Math.floor(Math.random() * 8) + 1;
            } while (gcd(baseNum, baseDen) !== 1);

            const mult = Math.floor(Math.random() * 5) + 2;
            return {
                q: `Simplify ${baseNum * mult}/${baseDen * mult} to its simplest form.`,
                a: `${baseNum}/${baseDen}`,
                hint: `Divide the top and bottom by their highest common factor.`,
                solution: `Dividing the top and bottom of ${baseNum * mult}/${baseDen * mult} by ${mult} gives ${baseNum}/${baseDen}.`,
                isFraction: true
            };
        }
        if (skillId === 'green_4') {
            const isAdd = Math.random() < 0.5;
            const den = Math.floor(Math.random() * 6) + 4;
            let num1, num2;
            if (isAdd) {
                num1 = Math.floor(Math.random() * (den/2)) + 1;
                num2 = Math.floor(Math.random() * (den/2)) + 1;
                return {
                    q: `${num1}/${den} + ${num2}/${den} =`,
                    a: `${num1+num2}/${den}`,
                    hint: `Add the numerators. Keep the denominator the same.`,
                    solution: `${num1}/${den} + ${num2}/${den} = ${num1+num2}/${den}. Remember to only add the numerators.`,
                    isFraction: true
                };
            } else {
                num1 = Math.floor(Math.random() * (den - 2)) + 2;
                num2 = Math.floor(Math.random() * (num1 - 1)) + 1;
                return {
                    q: `${num1}/${den} - ${num2}/${den} =`,
                    a: `${num1-num2}/${den}`,
                    hint: `Subtract the numerators. Keep the denominator the same.`,
                    solution: `${num1}/${den} - ${num2}/${den} = ${num1-num2}/${den}. Remember to only subtract the numerators.`,
                    isFraction: true
                };
            }
        }
        if (skillId === 'green_5') {
            const den = Math.floor(Math.random() * 6) + 2; // 2 to 7
            const num = Math.floor(Math.random() * (den - 1)) + 1;
            const wholeBase = Math.floor(Math.random() * 10) + 2;
            const wholeNumber = wholeBase * den;
            const ans = (wholeNumber / den) * num;
            return {
                q: `What is ${num}/${den} of ${wholeNumber}?`,
                a: ans.toString(),
                hint: `Divide the whole number by the denominator, then multiply by the numerator.`,
                solution: `${wholeNumber} &divide; ${den} = ${wholeNumber/den}. Then ${wholeNumber/den} × ${num} = ${ans}.`,
                isFraction: false
            };
        }

        // Yellow Track
        if (skillId === 'yellow_1') {
             const contexts = [
                 { text: "5 degrees below zero", ans: "-5" },
                 { text: "a debt of 15 rand", ans: "-15" },
                 { text: "10 metres below sea level", ans: "-10" },
                 { text: "a profit of 20 rand", ans: "20" },
                 { text: "3 floors up", ans: "3" },
                 { text: "a loss of 8 points", ans: "-8" }
             ];
             const ctx = contexts[Math.floor(Math.random() * contexts.length)];
             return {
                 q: `Write the integer for: ${ctx.text}.`,
                 a: ctx.ans,
                 hint: `Think about whether the context implies a positive or negative value.`,
                 solution: `The integer for '${ctx.text}' is ${ctx.ans}.`,
                 isFraction: false
             };
        }
        if (skillId === 'yellow_2') {
             const n1 = -(Math.floor(Math.random() * 10) + 1);
             const n2 = -(Math.floor(Math.random() * 10) + 11);
             const ans = Math.max(n1, n2);
             return {
                 q: `Which is larger: ${n1} or ${n2}?`,
                 a: ans.toString(),
                 hint: `Think of a number line. The number closer to zero is larger.`,
                 solution: `Between ${n1} and ${n2}, the number ${ans} is closer to zero, so it is larger.`,
                 isFraction: false
             };
        }
        if (skillId === 'yellow_3') {
             const n1 = Math.floor(Math.random() * 10) + 1;
             const n2 = Math.floor(Math.random() * 10) + 1;
             const ans = n1 - n2;
             return {
                 q: `${n1} + (-${n2}) =`,
                 a: ans.toString(),
                 hint: `Adding a negative number is the same as subtracting.`,
                 solution: `Adding a negative is like subtracting, so ${n1} + (-${n2}) = ${n1} - ${n2} = ${ans}.`,
                 isFraction: false
             };
        }
        if (skillId === 'yellow_4') {
             const n1 = Math.floor(Math.random() * 10) + 1;
             const n2 = Math.floor(Math.random() * 10) + 1;
             const ans = n1 + n2;
             return {
                 q: `${n1} - (-${n2}) =`,
                 a: ans.toString(),
                 hint: `Subtracting a negative number is the same as adding.`,
                 solution: `Subtracting a negative is like adding, so ${n1} - (-${n2}) = ${n1} + ${n2} = ${ans}.`,
                 isFraction: false
             };
        }
        if (skillId === 'yellow_5') {
            const signs = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
            const sign = signs[Math.floor(Math.random() * signs.length)];
            const n1 = (Math.floor(Math.random() * 9) + 1) * sign[0];
            const n2 = (Math.floor(Math.random() * 9) + 1) * sign[1];
            const ans = n1 * n2;
            return {
                q: `${n1 < 0 ? `(${n1})` : n1} × ${n2 < 0 ? `(${n2})` : n2} =`,
                a: ans.toString(),
                hint: `Multiply the numbers. Same signs give positive, different signs give negative.`,
                solution: `${n1 < 0 ? `(${n1})` : n1} × ${n2 < 0 ? `(${n2})` : n2} = ${ans}.`,
                isFraction: false
            };
        }

        return { q: "Error generating question", a: "0", hint: "Error", solution: "Error", isFraction: false };
    }

    static generatePrintWorksheet(trackId, skillId) {
        const track = CURRICULUM[trackId];
        const skill = track.skills.find(s => s.id === skillId);

        let questions = [];
        let answers = [];

        for(let i=0; i<15; i++) {
            const qData = this.generateQuestion(skillId);
            // Replace HTML entities for print
            let qText = qData.q.replace(/&times;/g, '×').replace(/&divide;/g, '÷');

            // Format fractions for print if needed
            if (qData.isFraction && qText.includes('/')) {
                // simple regex to make inline fractions vertical for print if they are in the question string
                qText = qText.replace(/(\d+)\/(\d+)/g, '<span class="fraction-display"><span class="fraction-numerator">$1</span><span class="fraction-denominator">$2</span></span>');
            }

            questions.push(`<p class="print-q"><b>Q${i+1}:</b> ${qText} <br><br> ___________________ </p>`);

            let aText = qData.a;
            if (qData.isFraction) {
                const parts = aText.split('/');
                if(parts.length === 2) {
                     aText = `<span class="fraction-display"><span class="fraction-numerator">${parts[0]}</span><span class="fraction-denominator">${parts[1]}</span></span>`;
                }
            }
            answers.push(`<p class="print-a"><b>A${i+1}:</b> ${aText} </p>`);
        }

        return {
            title: `Track: ${track.name} | Skill: ${skill.title}`,
            concept: skill.conceptVisual.join(''), // Combine the steps for print
            questionsHtml: questions.join(''),
            answersHtml: answers.join('')
        };
    }
}
