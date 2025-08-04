// Conversion functions
function decToBin(dec) {
    if (isNaN(dec)) return '';
    return Number(dec).toString(2);
}

function binToDec(binStr) {
    if (!/^[01]+$/.test(binStr)) return NaN;
    return parseInt(binStr, 2);
}

// Conversion Button Handlers
document.getElementById('to-binary').addEventListener('click', () => {
    const input = document.getElementById('number-input').value.trim();
    if (input === '') {
        document.getElementById('conversion-result').innerText = 'Please enter a number.';
        return;
    }
    if (!isNaN(input)) {
        // assume decimal input
        const bin = decToBin(input);
        document.getElementById('conversion-result').innerText = `Decimal ${input} → Binary ${bin}`;
    } else if (/^[01]+$/.test(input)) {
        // binary input
        const dec = binToDec(input);
        document.getElementById('conversion-result').innerText = `Binary ${input} → Decimal ${dec}`;
    } else {
        document.getElementById('conversion-result').innerText = 'Invalid input!';
    }
});

document.getElementById('to-decimal').addEventListener('click', () => {
    const input = document.getElementById('number-input').value.trim();
    if (/^[01]+$/.test(input)) {
        const dec = binToDec(input);
        document.getElementById('conversion-result').innerText = `Binary ${input} → Decimal ${dec}`;
    } else if (!isNaN(input)) {
        document.getElementById('conversion-result').innerText = `Already a decimal: ${input}`;
    } else {
        document.getElementById('conversion-result').innerText = 'Invalid input!';
    }
});

// Helper: Insert operator into expression
function insertOperator(op) {
    const exprField = document.getElementById('binary-expression');
    const current = exprField.value.trim();
    if (current && !/[+\-*/()]$/.test(current)) {
        exprField.value = current + ' ' + op + ' ';
    } else {
        exprField.value = current + op + ' ';
    }
}

// Operator buttons
document.getElementById('add-btn').addEventListener('click', () => insertOperator('+'));
document.getElementById('subtract-btn').addEventListener('click', () => insertOperator('-'));
document.getElementById('multiply-btn').addEventListener('click', () => insertOperator('*'));

// Calculate Binary Expression
document.getElementById('calculate-btn').addEventListener('click', () => {
    const expr = document.getElementById('binary-expression').value.trim();
    if (expr === '') {
        document.getElementById('calc-result').innerText = 'Please enter an expression.';
        return;
    }
    try {
        // Convert binary to decimal in expression
        const decimalExpr = expr.replace(/\b[01]+\b/g, (match) => binToDec(match));
        // Evaluate with BODMAS
        const resultDec = eval(decimalExpr);
        if (isNaN(resultDec)) {
            document.getElementById('calc-result').innerText = 'Invalid expression.';
            return;
        }
        const resultBin = decToBin(resultDec);
        document.getElementById('calc-result').innerText = `Result: ${resultBin} (Binary)`;
    } catch (e) {
        document.getElementById('calc-result').innerText = 'Error in expression.';
    }
});