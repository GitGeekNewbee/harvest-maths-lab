const CURRICULUM = {
    red: {
        name: "Number Sense",
        skills: [
            { id: "red_1", title: "Place Value to 1000s", conceptAudio: "Place value helps us understand the value of each digit in a number based on its position." },
            { id: "red_2", title: "Rounding to nearest 10", conceptAudio: "When rounding to the nearest ten, look at the units digit. If it is 5 or more, round up." },
            { id: "red_3", title: "Comparing Numbers", conceptAudio: "To compare numbers, look at the largest place value first." }
        ]
    },
    blue: {
        name: "Operations",
        skills: [
            { id: "blue_1", title: "Column Addition", conceptAudio: "Align the numbers by their place value columns. Start adding from the right." },
            { id: "blue_2", title: "Column Subtraction", conceptAudio: "Align columns. Start from the right. If the top digit is smaller, borrow from the next column to the left." },
            { id: "blue_3", title: "Times Tables (6, 7, 8, 9)", conceptAudio: "Memorise your times tables. Practice them often." }
        ]
    },
    green: {
        name: "Fractions",
        skills: [
            { id: "green_1", title: "Identifying Fractions", conceptAudio: "The denominator shows total equal parts. The numerator shows the parts we are counting." },
            { id: "green_2", title: "Equivalent Fractions", conceptAudio: "Multiply or divide the top and bottom by the same number to find an equivalent fraction." },
            { id: "green_3", title: "Adding with Common Denominators", conceptAudio: "When denominators are the same, just add the numerators. Keep the denominator the same." }
        ]
    },
    yellow: {
        name: "Integers",
        skills: [
            { id: "yellow_1", title: "Identifying Integers", conceptAudio: "Integers include positive whole numbers, negative whole numbers, and zero." },
            { id: "yellow_2", title: "Comparing Integers", conceptAudio: "On a number line, numbers to the right are larger. Negative numbers get smaller as they move left." },
            { id: "yellow_3", title: "Adding Integers", conceptAudio: "When adding a negative number, it is like subtracting." }
        ]
    }
};

class ContentGenerator {
    static generateQuestion(skillId) {
        // Red Track
        if (skillId === 'red_1') {
            const num = Math.floor(Math.random() * 9000) + 1000;
            const places = [
                { name: 'thousands', val: Math.floor(num / 1000) * 1000 },
                { name: 'hundreds', val: Math.floor((num % 1000) / 100) * 100 },
                { name: 'tens', val: Math.floor((num % 100) / 10) * 10 },
                { name: 'units', val: num % 10 }
            ].filter(p => p.val > 0);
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
            const num = Math.floor(Math.random() * 90) + 10;
            const ans = Math.round(num / 10) * 10;
            return {
                q: `Round ${num} to the nearest 10.`,
                a: ans.toString(),
                hint: `Look at the units digit. If it is 5 or more, round up.`,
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
            let n1 = Math.floor(Math.random() * 900) + 100;
            let n2 = Math.floor(Math.random() * n1) + 1; // Ensure n2 < n1
            return {
                q: `${n1} - ${n2} =`,
                a: (n1 - n2).toString(),
                hint: `Check your column alignment for borrowing.`,
                isFraction: false
            };
        }
        if (skillId === 'blue_3') {
            const factors = [6, 7, 8, 9];
            const f1 = factors[Math.floor(Math.random() * factors.length)];
            const f2 = Math.floor(Math.random() * 12) + 1;
            return {
                q: `${f1} &times; ${f2} =`,
                a: (f1 * f2).toString(),
                hint: `Think of groups. If stuck, write out the multiples of ${f1}.`,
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
            const den = Math.floor(Math.random() * 6) + 4;
            const num1 = Math.floor(Math.random() * (den/2)) + 1;
            const num2 = Math.floor(Math.random() * (den/2)) + 1;
            return {
                q: `${num1}/${den} + ${num2}/${den} =`,
                a: `${num1+num2}/${den}`,
                hint: `When denominators are the same, just add the numerators. Keep the denominator the same.`,
                isFraction: true
            };
        }

        // Yellow Track
        if (skillId === 'yellow_1') {
             const n = Math.floor(Math.random() * 20) + 1;
             return {
                 q: `Write the opposite of ${n}.`,
                 a: `-${n}`,
                 hint: `The opposite number has a negative sign.`,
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
            concept: skill.conceptAudio, // Use the audio script as the anchor chart text
            questionsHtml: questions.join(''),
            answersHtml: answers.join('')
        };
    }
}
