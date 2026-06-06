// 1. Elementos y como seleccionarlos
const nombre_completo = document.getElementById("nombre_completo");
const fecha_nacimiento = document.getElementById("fecha_nacimiento");
const altura = document.getElementById("altura");
const peso = document.getElementById("peso");
const genero = document.getElementById("genero");
const email = document.getElementById("email");

const envio_datos = document.getElementById("envio_datos");
const imc = document.getElementById("imc");
const nombre = document.getElementById("nombre");
const cal_fecha_nac = document.getElementById("cal_fecha_nac");
const dieta = document.getElementById("dieta");

const gridDatos = document.querySelector('.promedio_grid');

// 2. Estado de la aplicación
let valor_imc = 0;

// 3. Funciones
function calculo_imc() {
  const altura_imc = altura.value;
  const peso_imc = peso.value;

  valor_imc = peso_imc / (altura_imc * altura_imc);
  return valor_imc;
}

function dieta_imc(imc_valor) {
  // 1. Si es mayor o igual a 40 (Obesidad Clase III)
  if (imc_valor >= 40) {
    return "Clasificación: Obesidad Clase III. Se recomienda consultar con un especialista en nutrición y salud médica para un plan personalizado.";
  }
  // 2. Si está entre 35 y 39.99 (Obesidad Clase II)
  else if (imc_valor >= 35 && imc_valor < 40) {
    return "Clasificación: Obesidad Clase II. Se sugiere un plan enfocado en la reducción gradual de calorías y ejercicio moderado.";
  }
  // 3. Puedes seguir agregando los demás rangos hacia abajo si lo deseas...
  else if (imc_valor >= 30 && imc_valor < 35) {
    return "Clasificación: Obesidad Clase I.";
  } else {
    return "Clasificación: Peso normal o rango fuera de alerta.";
  }
}

function calcular_edad() {
  try {
    const cal_fecha = fecha_nacimiento.value;

    // 1. Validar si el input está vacío
    if (!cal_fecha) {
      cal_fecha_nac.textContent = "Edad: Selecciona una fecha";
      return;
    }

    // 2. Crear y validar el objeto Date
    const cumpleanos = new Date(cal_fecha + "T00:00:00");

    if (isNaN(cumpleanos.getTime())) {
      cal_fecha_nac.textContent = "Edad: Fecha inválida";
      return;
    }

    const hoy = new Date();

    // 3. Calcular la edad
    let edad = hoy.getFullYear() - cumpleanos.getFullYear();
    const diferenciaMeses = hoy.getMonth() - cumpleanos.getMonth();

    if (
      diferenciaMeses < 0 ||
      (diferenciaMeses === 0 && hoy.getDate() < cumpleanos.getDate())
    ) {
      edad--;
    }
    return edad;
  } catch (error) {
    // Si la función truena por alguna razón, esto pintará el error en tu pantalla

    return null;
  }
}

function mostrar_nombre() {
  const nombre_usuario = nombre_completo.value.trim();
  return nombre_usuario;
}

function imprimir_datos(imc_valor, nombre_valor, edad_valor, dieta_valor) {
  imc.textContent = `Tu IMC es: ${imc_valor.toFixed(2)}`;
  nombre.textContent = `Tu  nombre completo es: ${nombre_valor} `;

  if (edad_valor != null) {
    cal_fecha_nac.textContent = `Tienes ${edad_valor} años de edad`;
  }

  dieta.textContent = `${dieta_valor}`;
}

// 4. Eventos
envio_datos.addEventListener("submit", (event) => {
  event.preventDefault();
  const resultado_edad = calcular_edad();
  const resultado_imc = calculo_imc();
  const resultado_nombre = mostrar_nombre();
  const resultado_dieta = dieta_imc(resultado_imc); 
  // 3. Le mandamos todo a tu función de impresión (puedes agregar un cuarto parámetro)
  imprimir_datos(resultado_imc, resultado_nombre, resultado_edad, resultado_dieta);
gridDatos.classList.toggle('grid-activo');
});
