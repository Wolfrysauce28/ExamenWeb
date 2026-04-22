function resolverCuadratica() {
    // 1. Obtener los textos que el usuario escribió en los inputs
    let textoA = document.getElementById('valA').value;
    let textoB = document.getElementById('valB').value;
    let textoC = document.getElementById('valC').value;

    // 2. Convertir esos textos a números reales (parseFloat)
    let a = parseFloat(textoA);
    let b = parseFloat(textoB);
    let c = parseFloat(textoC);

    // 3. Crear una variable para modificar el texto del resultado en el HTML
    let pantallaResultado = document.getElementById('resCuadratica');

    // 4. Validar que los campos no estén vacíos
    // isNaN significa "Is Not a Number" (No es un número)
    if (isNaN(a) || isNaN(b) || isNaN(c)) {
        pantallaResultado.innerHTML = "Error: Por favor, llena todos los campos con números.";
        return; // El 'return' detiene la ejecución de la función aquí mismo
    }

    // 5. Validar la regla de la fórmula: 'a' no puede ser cero
    if (a === 0) {
        pantallaResultado.innerHTML = "Error: El valor de 'a' no puede ser 0. (No sería una ecuación cuadrática).";
        return;
    }

    // 6. Calcular el discriminante (la operación dentro de la raíz cuadrada: b² - 4ac)
    // En lugar de Math.pow, podemos simplemente multiplicar b * b
    let discriminante = (b * b) - (4 * a * c);

    // 7. Evaluar el discriminante con lógica simple
    if (discriminante < 0) {

        // Caso A: El discriminante es negativo (Números imaginarios)
        pantallaResultado.innerHTML = "No tiene solución en los números reales (raíz negativa).";

    } else if (discriminante === 0) {

        // Caso B: El discriminante es exactamente 0 (Una sola solución)
        let x = -b / (2 * a);
        pantallaResultado.innerHTML = "La ecuación tiene una sola solución: X = " + x;

    } else if (discriminante > 0) {

        // Caso C: El discriminante es positivo (Dos soluciones distintas)
        // Usamos Math.sqrt() para sacar la raíz cuadrada
        let raiz = Math.sqrt(discriminante);

        let x1 = (-b + raiz) / (2 * a);
        let x2 = (-b - raiz) / (2 * a);

        pantallaResultado.innerHTML = "La ecuación tiene dos soluciones: <br> X1 = " + x1 + "<br> X2 = " + x2;
    }
}
// Lógica para el Factorial
function resolverFactorial() {
    const n = parseInt(document.getElementById('valN').value);
    const display = document.getElementById('resFactorial');

    // Validación de entrada
    if (isNaN(n)) {
        display.innerHTML = "Ingresa un número válido.";
        return;
    }

    // Validación de números negativos
    if (n < 0) {
        display.innerHTML = "Error: El factorial no está definido para números negativos.";
        return;
    }

    let resultado = 1;
    let proceso = "";

    // Caso especial: 0! es igual a 1
    if (n === 0) {
        display.innerHTML = "0! = 1";
        return;
    }

    // Bucle para calcular el factorial
    for (let i = 1; i <= n; i++) {
        resultado *= i;
        proceso += (i === n) ? i : i + " × ";
    }

    display.innerHTML = `Procedimiento: ${proceso} <br> Resultado: ${resultado}`;
}