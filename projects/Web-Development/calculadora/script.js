const display = document.getElementById('pantalla');
const keypad = document.querySelector('.botones');
let expression = '';
let completed = false;

function evaluateExpression(input) {
    const tokens = input.match(/(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?|[()+*/-]/g) ?? [];
    if (tokens.join('') !== input) throw new Error('Expresión inválida');

    let position = 0;

    function number() {
        const token = tokens[position++];
        if (token === '+') return number();
        if (token === '-') return -number();
        if (token === '(') {
            const value = operation(0);
            if (tokens[position++] !== ')') throw new Error('Falta cerrar un paréntesis');
            return value;
        }
        if (!token || !/^[\d.]/.test(token)) throw new Error('Falta un número');
        return Number(token);
    }

    function operation(minimum) {
        let value = number();
        while (position < tokens.length) {
            const operator = tokens[position];
            const precedence = operator === '*' || operator === '/' ? 2 :
                operator === '+' || operator === '-' ? 1 : 0;
            if (precedence <= minimum) break;
            position++;
            const right = operation(precedence);
            switch (operator) {
                case '+': value += right; break;
                case '-': value -= right; break;
                case '*': value *= right; break;
                case '/': value /= right; break;
            }
        }
        return value;
    }

    const value = operation(0);
    if (position !== tokens.length || !Number.isFinite(value)) throw new Error('Resultado inválido');
    return String(Number(value.toPrecision(12)));
}

function press(key) {
    if (key === 'Escape') {
        expression = '';
        completed = false;
    } else if (key === 'Backspace') {
        expression = expression.slice(0, -1);
        completed = false;
    } else if (key === 'Enter') {
        if (!expression) return;
        try {
            expression = evaluateExpression(expression);
            completed = true;
        } catch {
            expression = '';
            completed = false;
            display.textContent = 'Error';
            return;
        }
    } else {
        if (completed && !/^[+*/-]$/.test(key)) expression = '';
        completed = false;
        if (expression.length < 80) expression += key;
    }

    display.textContent = expression.replaceAll('*', '×').replaceAll('/', '÷') || '0';
}

keypad.addEventListener('click', event => {
    const { key } = event.target.closest('[data-key]')?.dataset ?? {};
    if (key) press(key);
});

document.addEventListener('keydown', event => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === 'Enter' && event.target.closest('button')) return;

    if (/^[\d+*/().-]$/.test(event.key) || ['Enter', 'Backspace', 'Escape'].includes(event.key)) {
        event.preventDefault();
        press(event.key);
    }
});
