const pantalla = document.getElementById('resultado');
let temporizadorBorrar = null;

function agregarNumero(valor) {
  if (valor === '.' && pantalla.value.includes('.')) {
    const ultimoNumero = pantalla.value.split(/[^0-9.]/).pop();
    if (ultimoNumero.includes('.')) return;
  }
  pantalla.value += valor;
}

function suma() {
  agregarOperador('+');
}

function resta() {
  agregarOperador('−');
}

function multiplicacion() {
  agregarOperador('×');
}

function division() {
  agregarOperador('÷');
}

function porcentaje() {
  aplicarPorcentaje();
}

function agregarOperador(operador) {
  const ultimoCaracter = pantalla.value.slice(-1);

  if (!pantalla.value) {
    if (operador === '-') {
      pantalla.value = operador;
    }
    return;
  }

  if ('+-×÷−'.includes(ultimoCaracter)) {
    pantalla.value = pantalla.value.slice(0, -1) + operador;
  } else {
    pantalla.value += operador;
  }
}

function limpiarPantalla() {
  pantalla.value = '';
  if (temporizadorBorrar) {
    clearTimeout(temporizadorBorrar);
    temporizadorBorrar = null;
  }
}

function borrarUltimo() {
  pantalla.value = pantalla.value.slice(0, -1);
}

function aplicarPorcentaje() {
  if (!pantalla.value) return;
  const ultimo = pantalla.value.match(/(\d+(?:\.\d*)?)$/);
  if (!ultimo) return;

  const ultimoNumero = parseFloat(ultimo[0]);
  const valorPorcentaje = ultimoNumero / 100;
  pantalla.value = pantalla.value.slice(0, -ultimo[0].length) + valorPorcentaje;
}

function calcularResultado() {
  if (!pantalla.value) return;

  const expresion = pantalla.value
    .replace(/×/g, '*')
    .replace(/[÷]/g, '/')
    .replace(/−/g, '-');

  try {
    const resultado = Function(`return ${expresion}`)();
    pantalla.value = Number.isFinite(resultado) ? resultado : 'Error';
  } catch (error) {
    pantalla.value = 'Error';
  }

  if (temporizadorBorrar) {
    clearTimeout(temporizadorBorrar);
  }

  temporizadorBorrar = setTimeout(() => {
    pantalla.value = '';
    temporizadorBorrar = null;
  }, 2000);
}
