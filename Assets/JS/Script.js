class Calculadora {
    constructor(previaOperacionElement, actualOperacionElement) {
        this.previaOperacionElement = previaOperacionElement;
        this.actualOperacionElement = actualOperacionElement;
        this.limpiar();
    }

    limpiar() {
        this.actualOperacion = '0';
        this.previaOperacion = '';
        this.operacion = undefined;
        this.shouldResetScreen = false;
    }

    borrar() {
        if (this.actualOperacion === '0') return;
        if (this.actualOperacion.length === 1) {
            this.actualOperacion = '0';
        } else {
            this.actualOperacion = this.actualOperacion.slice(0, -1);
        }
    }

    agregarNumero(numero) {
        if (this.shouldResetScreen) {
            this.actualOperacion = '';
            this.shouldResetScreen = false;
        }

        if (numero === '.' && this.actualOperacion.includes('.')) return;
        if (this.actualOperacion === '0' && numero !== '.') {
            this.actualOperacion = numero;
        } else {
            this.actualOperacion += numero;
        }
    }

    elegirOperacion(operacion) {
        if (this.actualOperacion === '') return;
        if (this.previaOperacion !== '') {
            this.calcular();
        }
        this.operacion = operacion;
        this.previaOperacion = `${this.actualOperacion} ${operacion}`;
        this.actualOperacion = '';
        this.shouldResetScreen = true;
    }

    calcular() {
        let calculo;
        const prev = parseFloat(this.previaOperacion);
        const actual = parseFloat(this.actualOperacion);
        if (isNaN(prev) || isNaN(actual)) return;

        switch (this.operacion) {
            case '+':
                calculo = prev + actual;
                break;
            case '-':
                calculo = prev - actual;
                break;
            case 'x':
                calculo = prev * actual;
                break;
            case '÷':
                if (actual === 0) {
                    alert("Error: División por cero");
                    return;
                }
                calculo = prev / actual;
                break;
            default:
                return;
        }

        this.actualOperacion = calculo.toString();
        this.operacion = undefined;
        this.previaOperacion = '';
        this.shouldResetScreen = true;
    }

    actualizarDisplay() {
        this.actualOperacionElement.innerText = this.actualOperacion;
        this.previaOperacionElement.innerText = this.previaOperacion;
    }
}

// Inicializar calculadora
const previaOperacionElement = document.querySelector('[data-previaopracion]');
const actualOperacionElement = document.querySelector('[data-actualopracion]');
const calculadora = new Calculadora(previaOperacionElement, actualOperacionElement);

// Event listeners para números
document.querySelectorAll('[data-number]').forEach(button => {
    button.addEventListener('click', () => {
        calculadora.agregarNumero(button.innerText);
        calculadora.actualizarDisplay();
    });
});

// Event listeners para operaciones
document.querySelectorAll('[data-operation]').forEach(button => {
    button.addEventListener('click', () => {
        calculadora.elegirOperacion(button.getAttribute('data-operation'));
        calculadora.actualizarDisplay();
    });
});

// Event listeners para acciones
document.querySelector('[data-action="calculate"]').addEventListener('click', () => {
    calculadora.calcular();
    calculadora.actualizarDisplay();
});

document.querySelector('[data-action="clear"]').addEventListener('click', () => {
    calculadora.limpiar();
    calculadora.actualizarDisplay();
});

document.querySelector('[data-action="delete"]').addEventListener('click', () => {
    calculadora.borrar();
    calculadora.actualizarDisplay();
});