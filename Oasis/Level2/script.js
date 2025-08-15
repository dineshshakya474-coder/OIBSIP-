const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');
const clear = document.getElementById('clear');
const equals = document.getElementById('equals');

let currentInput = '';

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.getAttribute('data-value');
        
        if (value) { // Only add if it's a number, dot, or operator
            currentInput += value;
            display.value = currentInput;
        }
    });
});

equals.addEventListener('click', () => {
    try {
        display.value = eval(currentInput);
        currentInput = display.value; // store result
    } catch {
        display.value = 'Error';
        currentInput = '';
    }
});

clear.addEventListener('click', () => {
    currentInput = '';
    display.value = '';
});
