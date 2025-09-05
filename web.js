// Referencias a los elementos del formulario de saludo
const greetingLabel = document.getElementById('greetingLabel');
const nameInput = document.getElementById('nameInput');
const greetButton = document.getElementById('greetButton');
const clearButton = document.getElementById('clearButton');

// Referencias a los elementos del contador
const counterLabel = document.getElementById('counterLabel');
const decrementButton = document.getElementById('decrementButton');
const incrementButton = document.getElementById('incrementButton');

let counter = 0; // Variable para almacenar el valor del contador

// Lógica del formulario de saludo
greetButton.addEventListener('click', () => {
    const name = nameInput.value.trim();
    if (name !== '') {
        greetingLabel.textContent = `Hola, ${name}`;
    }
});

nameInput.addEventListener('input', () => {
    const name = nameInput.value.trim();
    greetButton.disabled = name === '';
});

// Lógica del botón de limpiar
clearButton.addEventListener('click', () => {
    nameInput.value = '';
    greetingLabel.textContent = 'Ingrese su nombre';
    greetButton.disabled = true;
});

// Lógica del contador
incrementButton.addEventListener('click', () => {
    counter++;
    counterLabel.textContent = counter;
});

decrementButton.addEventListener('click', () => {
    counter--;
    counterLabel.textContent = counter;
});

// Deshabilitar el botón de saludo al cargar la página si el campo está vacío
if (nameInput.value.trim() === '') {
    greetButton.disabled = true;
}