const CURRICULUM = {
    red: {
        name: "Number Sense",
        skills: [
            { id: "red_1", title: "Place Value to 1000s", conceptVisual: `
                <div class="concept-visual">
                    <div class="frayer-grid">
                        <div class="frayer-box"><div class="frayer-title">Definition</div>The value a digit has because of its place in a number.</div>
                        <div class="frayer-box"><div class="frayer-title">Characteristics</div>Increases by 10 times as you move left.</div>
                        <div class="frayer-box"><div class="frayer-title">Examples</div>4000 (Thousands), 300 (Hundreds), 20 (Tens), 5 (Units)</div>
                        <div class="frayer-box"><div class="frayer-title">Visual</div>
                            <svg class="geometric-svg" viewBox="0 0 200 50">
                                <rect x="10" y="10" width="30" height="30" fill="#dc3545" /><text x="25" y="30" text-anchor="middle" fill="#fff" font-size="14">Th</text>
                                <rect x="50" y="10" width="30" height="30" fill="#007bff" /><text x="65" y="30" text-anchor="middle" fill="#fff" font-size="14">H</text>
                                <rect x="90" y="10" width="30" height="30" fill="#28a745" /><text x="105" y="30" text-anchor="middle" fill="#fff" font-size="14">T</text>
                                <rect x="130" y="10" width="30" height="30" fill="#ffc107" /><text x="145" y="30" text-anchor="middle" font-size="14">U</text>
                            </svg>
                        </div>
                    </div>
                </div>` },
            { id: "red_2", title: "Rounding (10, 100, 1000)", conceptVisual: `
                <div class="concept-visual">
                    <div class="frayer-grid">
                        <div class="frayer-box"><div class="frayer-title">Definition</div>Making a number simpler but keeping its value close to what it was.</div>
                        <div class="frayer-box"><div class="frayer-title">Characteristics</div>Look at the digit to the right. 5 or more rounds up.</div>
                        <div class="frayer-box"><div class="frayer-title">Examples</div>73 rounds to 70. 76 rounds to 80.</div>
                        <div class="frayer-box"><div class="frayer-title">Visual</div>
                            <svg class="geometric-svg" viewBox="0 0 200 50">
                                <line x1="20" y1="25" x2="180" y2="25" stroke="#333" stroke-width="2"/>
                                <circle cx="20" cy="25" r="4" fill="#333"/><text x="20" y="45" text-anchor="middle" font-size="10">70</text>
                                <circle cx="100" cy="25" r="4" fill="#dc3545"/><text x="100" y="15" text-anchor="middle" font-size="10" fill="#dc3545">75 (up)</text>
                                <circle cx="180" cy="25" r="4" fill="#333"/><text x="180" y="45" text-anchor="middle" font-size="10">80</text>
                            </svg>
                        </div>
                    </div>
                </div>` },
            { id: "red_3", title: "Comparing Numbers", conceptVisual: `
                <div class="concept-visual">
                    <div class="frayer-grid">
                        <div class="frayer-box"><div class="frayer-title">Definition</div>Checking which number is larger, smaller, or equal.</div>
                        <div class="frayer-box"><div class="frayer-title">Characteristics</div>Start comparing from the largest place value (left to right).</div>
                        <div class="frayer-box"><div class="frayer-title">Examples</div>450 > 430, 120 < 150</div>
                        <div class="frayer-box"><div class="frayer-title">Visual</div>
                            <svg class="geometric-svg" viewBox="0 0 200 50">
                                <text x="100" y="30" text-anchor="middle" font-size="20">345 &nbsp; &lt; &nbsp; 354</text>
                            </svg>
                        </div>
                    </div>
                </div>` },
            { id: "red_4", title: "Multiples & Factors", conceptVisual: `
                <div class="concept-visual">
                    <div class="frayer-grid">
                        <div class="frayer-box"><div class="frayer-title">Definition</div>Factors divide exactly. Multiples are in the times table.</div>
                        <div class="frayer-box"><div class="frayer-title">Characteristics</div>Factors are limited. Multiples are infinite.</div>
                        <div class="frayer-box"><div class="frayer-title">Examples</div>Factors of 12: 1, 2, 3, 4, 6, 12<br>Multiples of 3: 3, 6, 9...</div>
                        <div class="frayer-box"><div class="frayer-title">Visual</div>
                            <svg class="geometric-svg" viewBox="0 0 200 50">
                                <text x="100" y="20" text-anchor="middle" font-size="12">12 = 3 × 4</text>
                                <text x="100" y="40" text-anchor="middle" font-size="10">(3 and 4 are factors of 12)</text>
                            </svg>
                        </div>
                    </div>
                </div>` },
            { id: "red_5", title: "Prime Numbers", conceptVisual: `
                <div class="concept-visual">
                    <div class="frayer-grid">
                        <div class="frayer-box"><div class="frayer-title">Definition</div>A number with exactly two factors: 1 and itself.</div>
                        <div class="frayer-box"><div class="frayer-title">Characteristics</div>Cannot be divided evenly by any other number.</div>
                        <div class="frayer-box"><div class="frayer-title">Examples</div>2, 3, 5, 7, 11</div>
                        <div class="frayer-box"><div class="frayer-title">Visual</div>
                            <svg class="geometric-svg" viewBox="0 0 200 50">
                                <circle cx="70" cy="25" r="15" fill="#dc3545" /><text x="70" y="30" text-anchor="middle" fill="white">7</text>
                                <circle cx="130" cy="25" r="15" fill="#007bff" /><text x="130" y="30" text-anchor="middle" fill="white">11</text>
                            </svg>
                        </div>
                    </div>
                </div>` }
        ]
    },
    blue: {
        name: "Operations",
        skills: [
            { id: "blue_1", title: "Column Addition", conceptVisual: `
                <div class="concept-visual">
                    <div class="frayer-grid">
                        <div class="frayer-box"><div class="frayer-title">Definition</div>Combining numbers to find a total.</div>
                        <div class="frayer-box"><div class="frayer-title">Characteristics</div>Align by place value. Start from units.</div>
                        <div class="frayer-box"><div class="frayer-title">Examples</div>12 + 34 = 46</div>
                        <div class="frayer-box"><div class="frayer-title">Visual</div>
                            <svg class="geometric-svg" viewBox="0 0 200 50">
                                <text x="100" y="20" text-anchor="middle" font-size="14" font-family="monospace">  12</text>
                                <text x="100" y="35" text-anchor="middle" font-size="14" font-family="monospace">+ 34</text>
                                <line x1="85" y1="40" x2="115" y2="40" stroke="#333" stroke-width="1"/>
                                <text x="100" y="50" text-anchor="middle" font-size="14" font-family="monospace">  46</text>
                            </svg>
                        </div>
                    </div>
                </div>` },
            { id: "blue_2", title: "Column Subtraction", conceptVisual: `
                <div class="concept-visual">
                    <div class="frayer-grid">
                        <div class="frayer-box"><div class="frayer-title">Definition</div>Finding the difference between numbers.</div>
                        <div class="frayer-box"><div class="frayer-title">Characteristics</div>Borrow from next column if top digit is smaller.</div>
                        <div class="frayer-box"><div class="frayer-title">Examples</div>42 - 15 = 27</div>
                        <div class="frayer-box"><div class="frayer-title">Visual</div>
                            <svg class="geometric-svg" viewBox="0 0 200 50">
                                <text x="100" y="20" text-anchor="middle" font-size="14" font-family="monospace">  42</text>
                                <text x="100" y="35" text-anchor="middle" font-size="14" font-family="monospace">- 15</text>
                                <line x1="85" y1="40" x2="115" y2="40" stroke="#333" stroke-width="1"/>
                            </svg>
                        </div>
                    </div>
                </div>` },
            { id: "blue_3", title: "Long Multiplication", conceptVisual: `
                <div class="concept-visual">
                    <div class="frayer-grid">
                        <div class="frayer-box"><div class="frayer-title">Definition</div>Multiplying large numbers.</div>
                        <div class="frayer-box"><div class="frayer-title">Characteristics</div>Multiply units, then tens (add zero), then sum.</div>
                        <div class="frayer-box"><div class="frayer-title">Examples</div>12 × 34</div>
                        <div class="frayer-box"><div class="frayer-title">Visual</div>
                            <svg class="geometric-svg" viewBox="0 0 200 50">
                                <text x="100" y="30" text-anchor="middle" font-size="12">Multiply by units, then tens</text>
                            </svg>
                        </div>
                    </div>
                </div>` },
            { id: "blue_4", title: "Short Division", conceptVisual: `
                <div class="concept-visual">
                    <div class="frayer-grid">
                        <div class="frayer-box"><div class="frayer-title">Definition</div>Dividing a number into equal parts.</div>
                        <div class="frayer-box"><div class="frayer-title">Characteristics</div>See how many times divisor fits into each digit.</div>
                        <div class="frayer-box"><div class="frayer-title">Examples</div>456 ÷ 2 = 228</div>
                        <div class="frayer-box"><div class="frayer-title">Visual</div>
                            <svg class="geometric-svg" viewBox="0 0 200 50">
                                <text x="90" y="30" text-anchor="end" font-size="14" font-family="monospace">2 )</text>
                                <line x1="95" y1="18" x2="135" y2="18" stroke="#333" stroke-width="1"/>
                                <text x="115" y="30" text-anchor="middle" font-size="14" font-family="monospace">456</text>
                            </svg>
                        </div>
                    </div>
                </div>` },
            { id: "blue_5", title: "Order of Operations", conceptVisual: `
                <div class="concept-visual">
                    <div class="frayer-grid">
                        <div class="frayer-box"><div class="frayer-title">Definition</div>The rules of what to calculate first.</div>
                        <div class="frayer-box"><div class="frayer-title">Characteristics</div>BODMAS: Brackets, Orders, Div/Mult, Add/Sub.</div>
                        <div class="frayer-box"><div class="frayer-title">Examples</div>2 + 3 × 4 = 14 (not 20)</div>
                        <div class="frayer-box"><div class="frayer-title">Visual</div>
                            <svg class="geometric-svg" viewBox="0 0 200 50">
                                <text x="100" y="30" text-anchor="middle" font-size="16" font-weight="bold">B O D M A S</text>
                            </svg>
                        </div>
                    </div>
                </div>` }
        ]
    },
    green: {
        name: "Fractions",
        skills: [
            { id: "green_1", title: "Identifying Fractions", conceptVisual: `
                <div class="concept-visual">
                    <div class="frayer-grid">
                        <div class="frayer-box"><div class="frayer-title">Definition</div>A part of a whole.</div>
                        <div class="frayer-box"><div class="frayer-title">Characteristics</div>Numerator (top) = parts we have. Denominator = total parts.</div>
                        <div class="frayer-box"><div class="frayer-title">Examples</div>1/2, 3/4, 5/8</div>
                        <div class="frayer-box"><div class="frayer-title">Visual</div>
                            <svg class="geometric-svg" viewBox="0 0 200 50">
                                <circle cx="100" cy="25" r="20" fill="none" stroke="#333" stroke-width="2"/>
                                <path d="M 100 5 A 20 20 0 0 1 100 45 Z" fill="#28a745" stroke="#333" stroke-width="1"/>
                                <text x="135" y="30" font-size="12">1/2</text>
                            </svg>
                        </div>
                    </div>
                </div>` },
            { id: "green_2", title: "Equivalent Fractions", conceptVisual: `
                <div class="concept-visual">
                    <div class="frayer-grid">
                        <div class="frayer-box"><div class="frayer-title">Definition</div>Fractions that have the same value but look different.</div>
                        <div class="frayer-box"><div class="frayer-title">Characteristics</div>Multiply top and bottom by the same number.</div>
                        <div class="frayer-box"><div class="frayer-title">Examples</div>1/2 = 2/4 = 4/8</div>
                        <div class="frayer-box"><div class="frayer-title">Visual</div>
                            <svg class="geometric-svg" viewBox="0 0 200 50">
                                <rect x="30" y="10" width="60" height="30" fill="none" stroke="#333"/>
                                <rect x="30" y="10" width="30" height="30" fill="#28a745"/>
                                <text x="60" y="25" text-anchor="middle" font-size="14" fill="white">1/2</text>

                                <rect x="110" y="10" width="60" height="30" fill="none" stroke="#333"/>
                                <rect x="110" y="10" width="30" height="30" fill="#28a745"/>
                                <line x1="110" y1="25" x2="170" y2="25" stroke="#333"/>
                            </svg>
                        </div>
                    </div>
                </div>` },
            { id: "green_3", title: "Simplify Fractions", conceptVisual: `
                <div class="concept-visual">
                    <div class="frayer-grid">
                        <div class="frayer-box"><div class="frayer-title">Definition</div>Making a fraction as simple as possible.</div>
                        <div class="frayer-box"><div class="frayer-title">Characteristics</div>Divide top and bottom by their highest common factor.</div>
                        <div class="frayer-box"><div class="frayer-title">Examples</div>4/8 simplifies to 1/2</div>
                        <div class="frayer-box"><div class="frayer-title">Visual</div>
                            <svg class="geometric-svg" viewBox="0 0 200 50">
                                <text x="100" y="30" text-anchor="middle" font-size="14">4/8 &rarr; &divide;4 &rarr; 1/2</text>
                            </svg>
                        </div>
                    </div>
                </div>` },
            { id: "green_4", title: "Add/Sub (Common Denominator)", conceptVisual: `
                <div class="concept-visual">
                    <div class="frayer-grid">
                        <div class="frayer-box"><div class="frayer-title">Definition</div>Combining or finding the difference between fractions.</div>
                        <div class="frayer-box"><div class="frayer-title">Characteristics</div>Only add/subtract numerators. Denominator stays the same.</div>
                        <div class="frayer-box"><div class="frayer-title">Examples</div>1/5 + 2/5 = 3/5</div>
                        <div class="frayer-box"><div class="frayer-title">Visual</div>
                            <svg class="geometric-svg" viewBox="0 0 200 50">
                                <text x="100" y="30" text-anchor="middle" font-size="14">1/5 + 2/5 = 3/5</text>
                            </svg>
                        </div>
                    </div>
                </div>` },
            { id: "green_5", title: "Fraction of a Whole Number", conceptVisual: `
                <div class="concept-visual">
                    <div class="frayer-grid">
                        <div class="frayer-box"><div class="frayer-title">Definition</div>Finding a part of a total quantity.</div>
                        <div class="frayer-box"><div class="frayer-title">Characteristics</div>Divide by denominator, multiply by numerator.</div>
                        <div class="frayer-box"><div class="frayer-title">Examples</div>1/4 of 20 = 5</div>
                        <div class="frayer-box"><div class="frayer-title">Visual</div>
                            <svg class="geometric-svg" viewBox="0 0 200 50">
                                <text x="100" y="30" text-anchor="middle" font-size="12">20 &divide; 4 = 5. Then 5 × 1 = 5</text>
                            </svg>
                        </div>
                    </div>
                </div>` }
        ]
    },
    yellow: {
        name: "Integers",
        skills: [
            { id: "yellow_1", title: "Identify Integers", conceptVisual: `
                <div class="concept-visual">
                    <div class="frayer-grid">
                        <div class="frayer-box"><div class="frayer-title">Definition</div>Whole numbers, including positive, negative, and zero.</div>
                        <div class="frayer-box"><div class="frayer-title">Characteristics</div>No fractions or decimals.</div>
                        <div class="frayer-box"><div class="frayer-title">Examples</div>-3, 0, 5, -100</div>
                        <div class="frayer-box"><div class="frayer-title">Visual</div>
                            <svg class="geometric-svg" viewBox="0 0 200 50">
                                <line x1="10" y1="25" x2="190" y2="25" stroke="#333" stroke-width="2"/>
                                <circle cx="50" cy="25" r="4" fill="#333"/><text x="50" y="45" text-anchor="middle" font-size="10">-5</text>
                                <circle cx="100" cy="25" r="4" fill="#333"/><text x="100" y="45" text-anchor="middle" font-size="10">0</text>
                                <circle cx="150" cy="25" r="4" fill="#333"/><text x="150" y="45" text-anchor="middle" font-size="10">5</text>
                            </svg>
                        </div>
                    </div>
                </div>` },
            { id: "yellow_2", title: "Compare Integers", conceptVisual: `
                <div class="concept-visual">
                    <div class="frayer-grid">
                        <div class="frayer-box"><div class="frayer-title">Definition</div>Finding which integer is larger or smaller.</div>
                        <div class="frayer-box"><div class="frayer-title">Characteristics</div>Further right on the number line is larger.</div>
                        <div class="frayer-box"><div class="frayer-title">Examples</div>-2 > -5, 0 > -10</div>
                        <div class="frayer-box"><div class="frayer-title">Visual</div>
                            <svg class="geometric-svg" viewBox="0 0 200 50">
                                <text x="100" y="30" text-anchor="middle" font-size="16">-5 &nbsp; &lt; &nbsp; -2</text>
                            </svg>
                        </div>
                    </div>
                </div>` },
            { id: "yellow_3", title: "Add Integers", conceptVisual: `
                <div class="concept-visual">
                    <div class="frayer-grid">
                        <div class="frayer-box"><div class="frayer-title">Definition</div>Combining positive and negative numbers.</div>
                        <div class="frayer-box"><div class="frayer-title">Characteristics</div>Adding a negative is the same as subtracting.</div>
                        <div class="frayer-box"><div class="frayer-title">Examples</div>5 + (-3) = 2</div>
                        <div class="frayer-box"><div class="frayer-title">Visual</div>
                            <svg class="geometric-svg" viewBox="0 0 200 50">
                                <text x="100" y="30" text-anchor="middle" font-size="14">5 + (-3) = 5 - 3 = 2</text>
                            </svg>
                        </div>
                    </div>
                </div>` },
            { id: "yellow_4", title: "Subtract Integers", conceptVisual: `
                <div class="concept-visual">
                    <div class="frayer-grid">
                        <div class="frayer-box"><div class="frayer-title">Definition</div>Taking away positive or negative numbers.</div>
                        <div class="frayer-box"><div class="frayer-title">Characteristics</div>Subtracting a negative is the same as adding.</div>
                        <div class="frayer-box"><div class="frayer-title">Examples</div>5 - (-3) = 8</div>
                        <div class="frayer-box"><div class="frayer-title">Visual</div>
                            <svg class="geometric-svg" viewBox="0 0 200 50">
                                <text x="100" y="30" text-anchor="middle" font-size="14">5 - (-3) = 5 + 3 = 8</text>
                            </svg>
                        </div>
                    </div>
                </div>` },
            { id: "yellow_5", title: "Multiply Integers (Basic)", conceptVisual: `
                <div class="concept-visual">
                    <div class="frayer-grid">
                        <div class="frayer-box"><div class="frayer-title">Definition</div>Multiplying numbers that can be positive or negative.</div>
                        <div class="frayer-box"><div class="frayer-title">Characteristics</div>Same signs = positive. Different signs = negative.</div>
                        <div class="frayer-box"><div class="frayer-title">Examples</div>-2 × -3 = 6, 2 × -3 = -6</div>
                        <div class="frayer-box"><div class="frayer-title">Visual</div>
                            <svg class="geometric-svg" viewBox="0 0 200 50">
                                <text x="100" y="20" text-anchor="middle" font-size="12">(+) × (+) = (+) &nbsp;&nbsp;&nbsp; (-) × (-) = (+)</text>
                                <text x="100" y="40" text-anchor="middle" font-size="12">(+) × (-) = (-) &nbsp;&nbsp;&nbsp; (-) × (+) = (-)</text>
                            </svg>
                        </div>
                    </div>
                </div>` }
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
                isFraction: false
            };
        }
        if (skillId === 'red_3') {
             const n1 = Math.floor(Math.random() * 900) + 100;
             let n2 = Math.floor(Math.random() * 900) + 100;
             while(n1 === n2) n2 = Math.floor(Math.random() * 900) + 100;
             return {
                 q: `Which is larger: ${n1} or ${n2}?`,
                 a: Math.max(n1, n2).toString(),
                 hint: `Compare the hundreds first, then tens, then units.`,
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
                return {
                    q: `What is the Highest Common Factor of ${n1} and ${n2}?`,
                    a: gcd(n1, n2).toString(),
                    hint: `Find the largest number that divides exactly into both.`,
                    isFraction: false
                };
            } else {
                return {
                    q: `What is the Lowest Common Multiple of ${n1} and ${n2}?`,
                    a: lcm(n1, n2).toString(),
                    hint: `Find the smallest number that is in both their times tables.`,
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
                isFraction: false
            };
        }

        // Blue Track
        if (skillId === 'blue_1') {
            const n1 = Math.floor(Math.random() * 900) + 100;
            const n2 = Math.floor(Math.random() * 900) + 100;
            return {
                q: `${n1} + ${n2} =`,
                a: (n1 + n2).toString(),
                hint: `Check your column alignment. Did you carry over correctly?`,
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

            return {
                q: `${n1} - ${n2} =`,
                a: (n1 - n2).toString(),
                hint: `Since ${u1} is less than ${u2}, you must borrow from the tens column.`,
                isFraction: false
            };
        }
        if (skillId === 'blue_3') {
            const n1 = Math.floor(Math.random() * 90) + 10;
            const n2 = Math.floor(Math.random() * 90) + 10;
            return {
                q: `${n1} × ${n2} =`,
                a: (n1 * n2).toString(),
                hint: `Multiply by the units, then by the tens (remember the zero placeholder). Add them together.`,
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

            return {
                q: `${op.q(a, b, c)} =`,
                a: op.a(a, b, c).toString(),
                hint: op.hint,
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
                    isFraction: true
                };
            } else {
                num1 = Math.floor(Math.random() * (den - 2)) + 2;
                num2 = Math.floor(Math.random() * (num1 - 1)) + 1;
                return {
                    q: `${num1}/${den} - ${num2}/${den} =`,
                    a: `${num1-num2}/${den}`,
                    hint: `Subtract the numerators. Keep the denominator the same.`,
                    isFraction: true
                };
            }
        }
        if (skillId === 'green_5') {
            const den = Math.floor(Math.random() * 6) + 2; // 2 to 7
            const num = Math.floor(Math.random() * (den - 1)) + 1;
            const wholeBase = Math.floor(Math.random() * 10) + 2;
            const wholeNumber = wholeBase * den;
            return {
                q: `What is ${num}/${den} of ${wholeNumber}?`,
                a: ((wholeNumber / den) * num).toString(),
                hint: `Divide the whole number by the denominator, then multiply by the numerator.`,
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
                 isFraction: false
             };
        }
        if (skillId === 'yellow_2') {
             const n1 = -(Math.floor(Math.random() * 10) + 1);
             const n2 = -(Math.floor(Math.random() * 10) + 11);
             return {
                 q: `Which is larger: ${n1} or ${n2}?`,
                 a: Math.max(n1, n2).toString(),
                 hint: `Think of a number line. The number closer to zero is larger.`,
                 isFraction: false
             };
        }
        if (skillId === 'yellow_3') {
             const n1 = Math.floor(Math.random() * 10) + 1;
             const n2 = Math.floor(Math.random() * 10) + 1;
             return {
                 q: `${n1} + (-${n2}) =`,
                 a: (n1 - n2).toString(),
                 hint: `Adding a negative number is the same as subtracting.`,
                 isFraction: false
             };
        }
        if (skillId === 'yellow_4') {
             const n1 = Math.floor(Math.random() * 10) + 1;
             const n2 = Math.floor(Math.random() * 10) + 1;
             return {
                 q: `${n1} - (-${n2}) =`,
                 a: (n1 + n2).toString(),
                 hint: `Subtracting a negative number is the same as adding.`,
                 isFraction: false
             };
        }
        if (skillId === 'yellow_5') {
            const signs = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
            const sign = signs[Math.floor(Math.random() * signs.length)];
            const n1 = (Math.floor(Math.random() * 9) + 1) * sign[0];
            const n2 = (Math.floor(Math.random() * 9) + 1) * sign[1];
            return {
                q: `${n1 < 0 ? `(${n1})` : n1} × ${n2 < 0 ? `(${n2})` : n2} =`,
                a: (n1 * n2).toString(),
                hint: `Multiply the numbers. Same signs give positive, different signs give negative.`,
                isFraction: false
            };
        }

        return { q: "Error generating question", a: "0", hint: "Error", isFraction: false };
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
            concept: skill.conceptVisual, // Use the conceptVisual as the anchor chart text
            questionsHtml: questions.join(''),
            answersHtml: answers.join('')
        };
    }
}
