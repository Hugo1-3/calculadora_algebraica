// ======================================
// Calculadora Algebraica y Científica JS
// Autor:ChatGPT + Paolo
// ======================================

// ================================================================================================================================
// ===========================================================CONFIGURACION========================================================
// ================================================================================================================================

// Historial en memoria
let historialOperaciones = [];

// Agrega al historial
function agregarAlHistorial(expresion, resultado) {
  const entrada = `• ${expresion} = ${resultado}`;
  historialOperaciones.push(entrada);
}

// Mostrar procedimiento actual
function mostrarProcedimiento() {
  const checkbox = document.getElementById("toggleProcedimiento");
  const textarea = document.getElementById("procedimiento");
  const ayudaBtn = document.getElementById("operaciones");
  const historialBtn = document.getElementById("historial");
  const btnEmergencia = document.getElementById("emergencia");
  const input = document.getElementById("expresion");

  if (!checkbox || !textarea || !ayudaBtn || !historialBtn || !btnEmergencia || !input) return;

  if (checkbox.checked) {
    textarea.style.display = "block";
    textarea.value = window.__procedimientoCompleto || "No hay procedimiento generado aún.";
    ayudaBtn.style.display = "block";
    historialBtn.style.display = "block";

    // ✅ Ahora que el textarea ya se muestra, verificamos desborde
    const seDesborda = input.scrollWidth > input.clientWidth;
    const textareaVisible = window.getComputedStyle(textarea).display !== "none";

    if (seDesborda && textareaVisible) {
      btnEmergencia.style.display = "inline-block";
    } else {
      btnEmergencia.style.display = "none";
    }

  } else {
    // Ocultar todo si se apaga el switch
    textarea.style.display = "none";
    ayudaBtn.style.display = "none";
    historialBtn.style.display = "none";
    btnEmergencia.style.display = "none";
  }
}

// Mostrar historial dentro del textarea
function mostrarHistorial() {
  const textarea = document.getElementById("procedimiento");
  const checkbox = document.getElementById("toggleProcedimiento");
  checkbox.checked = true;
  textarea.style.display = "block";

  if (!historialActivo) {
    if (!window.__procedimientoCompleto) {
      window.__procedimientoCompleto = textarea.value;
    }

    if (historialOperaciones.length === 0) {
      textarea.value = "📜 No hay historial aún.";
    } else {
      textarea.value = "📜 HISTORIAL DE OPERACIONES:\n\n" + historialOperaciones.join("\n");
    }
    historialActivo = true;
    operacionesActivas = false;
  } else {
    // Restaurar procedimiento
    textarea.value = window.__procedimientoCompleto || "No hay procedimiento generado aún.";
    historialActivo = false;
  }
}

function calcularLongitudVisual(texto) {
  let longitud = 0;
  for (let char of texto) {
    if (/[a-zA-Z0-9]/.test(char)) longitud += 1.0;
    else if (/[\*\+\-\/=^√]/.test(char)) longitud += 0.7;
    else longitud += 1.2;
  }
  return longitud;
}

function detectarDesborde() {
  const input  = document.getElementById("expresion");
  const slider = document.querySelector(".switch .slider");
  
  if (!input || !slider) return;

  const seDesborda = input.scrollWidth > input.clientWidth;

  if (seDesborda) {
    slider.classList.add("slider-alerta");
    slider.classList.add()
  } else {
    slider.classList.remove("slider-alerta");
  }
}
document.getElementById("expresion").addEventListener("input", detectarDesborde);

// estado de alternancia
let alertaActiva = false;
let historialActivo = false;
let operacionesActivas = false;

// Mostrar operaciones compatibles
function mostrarOperaciones() {
  const ayuda = `📘 OPERACIONES DISPONIBLES:

• Teclas personalizadas: 
  A,B,X,Y,√,≠

OPERACIONES ARITMÉTICAS BÁSICAS
• Suma:           4 + 3
• Resta:          9 - 2
• Multiplicación: 5 * 6
• División:       8 / 2
• Potencias:      2^3, 2**3

COMPARACIONES DE SIGNOS
• reconocimiento

RAIZ CUADRADA
  √(a ± b)±c
  √(a^2 ± b^2)
  
EXPRESIONES ALGEBRAICAS

• Binomio Conjugados:                  
  (a ± b)(c ± d)    
  F=a² - b²

• Binomio al Cuadrado:                
  (a ± b)^2         
  F=a² ± 2ab + b²

• Trinomio al Cuadrado:              
  (a + b + c)^2
  F=a² + b² + c² + 2ab + 2ac + 2bc

• Binomio al Cubo:                  
  (a ± b)^3
  F=a³ ± 3a²b + 3ab² ± b³

• Trinomio al Cubo:                  
  (a + b + c)^3
  F=a³ + b³ + c³ + 3a²b + 3ab² + 3a²c + 3ac² + 3b²c + 3bc² + 6abc

• Diferencia de Cuadrados:           
  a^2 - b^2
  F=(x + 4)(x - 4)

• Suma de Cuadrados:                  
  a^2 + b^2
  F= "No factorizable en ℝ"

• Suma de Cubos:                      
  a^3 + b^3
  F=a³ + b³ = (a + b)(a² - ab + b²)

• Diferencia de Cubos:               
  a^3 - b^3
  F=a³ - b³ = (a - b)(a² + ab + b²)

• Paréntesis:                      
  (2 + 3) * 4

• Variables: (solo para mostrar) 
  a, b, x, y

• Prioridad:                     
  ( ) → ^ → * / → + -
`;

  const textarea = document.getElementById("procedimiento");
  const checkbox = document.getElementById("toggleProcedimiento");
  checkbox.checked = true;
  textarea.style.display = "block";

  if (!operacionesActivas) {
    // Guarda el procedimiento actual antes de mostrar operaciones
    if (!window.__procedimientoCompleto) {
      window.__procedimientoCompleto = textarea.value;
    }
    textarea.value = ayuda;
    operacionesActivas = true;
    historialActivo = false;
  } else {
    // Restaura el procedimiento
    textarea.value = window.__procedimientoCompleto || "No hay procedimiento generado aún.";
    operacionesActivas = false;
  }
}

function mostrarAlerta() {
  const input = document.getElementById("expresion");
  const textarea = document.getElementById("procedimiento");

  if (!input || !textarea) return;

  if (!alertaActiva) {
    // 👉 Mostrar la respuesta larga
    textarea.value = `📍 Respuesta larga:\n${input.value}`;
    alertaActiva = true;
  } else {
    // 🔁 Restaurar el procedimiento original
    textarea.value = window.__procedimientoCompleto || "No hay procedimiento generado aún.";
    alertaActiva = false;
  }
}

// Agrega el valor presionado al input de expresiones
function agregar(valor) {
  const input = document.getElementById("expresion");
  input.value += valor; // concatena el valor al contenido actual
}

//selector de teclas(A-Z)
const asignaciones = {
  b: 'b',
  a: 'a',
  x: 'x',
  y: 'y',
  '√': '√',
  '≠': '≠'
};

// Lista de teclas que se pueden asignar
const teclasDisponibles = 'a b c d e f g h i j k l m n o p q r s t u v w x y z'.split('');
const signosDisponibles = ['√', '=', '≠', '<', '>', '≤', '≥', ','];

function activarTeclaPersonalizable(idBoton, original) {
  const boton = document.getElementById(idBoton);
  let presionado = false;
  let timer;

  function iniciarPresion() {
    presionado = true;
    timer = setTimeout(() => {
      if (presionado) {
        mostrarSelector(boton, original);
      }
    }, 600);
  }

  function cancelarPresion() {
    clearTimeout(timer);
    const selector = document.getElementById('selector-teclas');
    if (presionado && selector.style.display === 'none') {
      agregar(asignaciones[original]);
    }
    presionado = false;
  }

  // Eventos para PC
  boton.addEventListener('mousedown', iniciarPresion);
  boton.addEventListener('mouseup', cancelarPresion);
  boton.addEventListener('mouseleave', cancelarPresion);

  // Eventos para móviles
  boton.addEventListener('touchstart', (e) => {
    e.preventDefault(); // Evita que el navegador dispare eventos duplicados
    iniciarPresion();
  });
  boton.addEventListener('touchend', (e) => {
    e.preventDefault();
    cancelarPresion();
  });
}

function activarTeclaSignoPersonalizable(idBoton, original) {
  const boton = document.getElementById(idBoton);
  let presionado = false;
  let timer;

  // Función para iniciar temporizador
  function iniciarPresion() {
    presionado = true;
    timer = setTimeout(() => {
      if (presionado) {
        mostrarSelectorSignos(boton, original);
      }
    }, 600); // 600ms = pulsación larga
  }

  // Función para cancelar temporizador y escribir directamente
  function cancelarPresion() {
    clearTimeout(timer);
    const selector = document.getElementById('selector-signos');
    if (presionado && selector.style.display === 'none') {
      agregar(asignaciones[original]); // Insertar valor actual si no se mostró selector
    }
    presionado = false;
  }

  // Eventos para PC
  boton.addEventListener('mousedown', iniciarPresion);
  boton.addEventListener('mouseup', cancelarPresion);
  boton.addEventListener('mouseleave', cancelarPresion);

  // Eventos para móviles
  boton.addEventListener('touchstart', (e) => {
    e.preventDefault(); // evita conflicto con scroll táctil
    iniciarPresion();
  });

  boton.addEventListener('touchend', (e) => {
    e.preventDefault();
    cancelarPresion();
  });
}

function mostrarSelector(boton, original) {
  const selector = document.getElementById('selector-teclas');
  selector.innerHTML = '';

  teclasDisponibles.forEach(tecla => {
    const btn = document.createElement('button');
    btn.textContent = tecla;
    btn.className = 'btn-tecla-opcion';
    btn.onclick = () => {
      asignaciones[original] = tecla;
      selector.style.display = 'none';
      document.getElementById("btn-" + original).textContent = tecla;
    };
    selector.appendChild(btn);
  });

  const rect = boton.getBoundingClientRect();
  selector.style.top = `${rect.bottom + window.scrollY}px`;
  selector.style.left = `${Math.max(rect.left, 10)}px`; // evita que se salga por la izquierda
  selector.style.display = 'flex';
}

function mostrarSelectorSignos(boton, original) {
  const selector = document.getElementById('selector-signos');
  selector.innerHTML = '';
  
  signosDisponibles.forEach(signo => {
    const btn = document.createElement('button');
    btn.textContent = signo;
    btn.onclick = () => {
      asignaciones[original] = signo;
      selector.style.display = 'none';
      document.getElementById("bto-" + original).textContent = signo;
    };
    selector.appendChild(btn);
  });

  const rect = boton.getBoundingClientRect();
  selector.style.top = `${rect.bottom + window.scrollY}px`;
  selector.style.left = `${rect.left}px`;
  selector.style.display = 'flex';
  selector.style.zIndex = '9999';
}

// Activar las teclas c y d como personalizables
activarTeclaSignoPersonalizable("bto-√", "√");
activarTeclaSignoPersonalizable("bto-≠", "≠");
activarTeclaPersonalizable("btn-b", "b");
activarTeclaPersonalizable("btn-a", "a");
activarTeclaPersonalizable("btn-x", "x");
activarTeclaPersonalizable("btn-y", "y");

// Borra el último carácter ingresado en el input
function borrar() {
  const input = document.getElementById("expresion");
  input.value = input.value.slice(0, -1); // elimina el último caracter
}

// Limpia el input, el tipo de binomio y el textarea de procedimiento
function limpiar() {
  const input = document.getElementById("expresion");
  input.value = "";
  document.getElementById("tipoBinomio").textContent = "Esperando expresión...";

  // === PORTAFOLIO: Limpia procedimiento ===
  window.__procedimientoCompleto = ""; // reinicia variable global del procedimiento

  // Apaga el switch y oculta el área de procedimiento si estaba visible
  const checkbox = document.getElementById("toggleProcedimiento");
  const textarea = document.getElementById("procedimiento");
  const alertaInput = document.getElementById("inputAlerta");
  const emergenciaBtn = document.getElementById("emergencia");
  const slider = document.querySelector(".switch .slider");
  
  if (checkbox) checkbox.checked = false;
  if (textarea) textarea.style.display = "none";
  if (alertaInput) {alertaInput.style.display = "none",alertaInput.value = ""}
  if (emergenciaBtn) {emergenciaBtn.style.display = "none"}
  if (slider) {slider.classList.remove("slider-alerta")} // 🔴 Apaga la luz
  
  // Oculta también los botones de ayuda e historial
  document.getElementById("operaciones").style.display = "none";
  document.getElementById("historial").style.display = "none";
  
}

// ================================================================================================================================
// ============================================FUNCIONES DE CALCULADORA BASICA=====================================================
// ================================================================================================================================

// Evalúa la expresión numéricamente si no es algebraicay guarda historial
function calcular() {
  const input = document.getElementById("expresion");
  const tipo = document.getElementById("tipoBinomio");

  try {
    const original = input.value;                             // 🧾 Guarda lo que escribió el usuario
    const expresionSinEspacios = original.replace(/\s+/g, ''); // 🔎 Para comparar sin espacios
    let resultado;                                            // 🧮 Variable resultado

    // 🎯 Casos personalizados
    if (expresionSinEspacios === 'c/2003-2025*') {
      resultado = 
      "C=2025−2003=22                15/07/2003 ";
      tipo.textContent = "Rpta personalizada";
    } else if (expresionSinEspacios === 'h/2003-2025+') {
      resultado = "Creado por Paolo Benique ©";
      tipo.textContent = "Rpta personalizada";
    } else if (expresionSinEspacios === 'h/2008/12/08-') {
      resultado = "Cumpleaños de Jeaneth Gisela ©";
      tipo.textContent = "Rpta personalizada";
    } else {
      // 🔐 Evalúa normalmente (reemplaza ^ por **)
      const expresionSegura = original.replace(/\^/g, '**');
      resultado = eval(expresionSegura);
      tipo.textContent = "Resultado numérico";
    }

    // 🖋️ Muestra resultado en input
    input.value = resultado;

    // 🧾 Guarda el procedimiento completo
    window.__procedimientoCompleto =
      `📘 Procedimiento:\n${original} = ${resultado}`;

    // 🧠 Guarda en historial
    agregarAlHistorial(original, resultado);

    // 📋 Actualiza el textarea si está visible
    const textarea = document.getElementById("procedimiento");
    if (textarea && window.getComputedStyle(textarea).display !== "none") {
      textarea.value = window.__procedimientoCompleto;
    }

  } catch (e) {
    input.value = "Error";
    tipo.textContent = "Error al calcular";

    // ❌ Guarda procedimiento de error
    window.__procedimientoCompleto =
      `📘 Procedimiento:\n${input.value} = ❌ Error`;

    // ❌ Muestra el error si textarea está visible
    const textarea = document.getElementById("procedimiento");
    if (textarea && window.getComputedStyle(textarea).display !== "none") {
      textarea.value = window.__procedimientoCompleto;
    }
  }
}

// ================================================================================================================================
// ============================================DETECCIÓN DE TIPOS DE EXPRESIONES ALGEBRAICAS=======================================
// ================================================================================================================================

// Determina qué tipo de expresión algebraica es y llama a la función correspondiente
function resolver() {
  const input = document.getElementById("expresion");      // Toma el input del usuario
  const expr = input.value.replace(/\s+/g, "");            // Elimina todos los espacios
  // Detectar si es solo un símbolo de comparación
if (/^[=≠<>≤≥^√]$/.test(expr)) {
  detectarSignoComparacion(expr);
  return;
}
  if (!/^[a-zA-Z0-9+\-*/^().√=≠<>≤≥,\s]+$/.test(input.value)){    //Validación: caracteres permitidos solamente
    input.value = "Caracteres no válidos";
    document.getElementById("tipoBinomio").textContent = "Error de caracteres";
    window.__procedimientoCompleto = "Solo se permiten letras, números y operadores matemáticos como +, -, *, /, ^, paréntesis.";
    return;
  }
  const tipo = document.getElementById("tipoBinomio");     // Donde se mostrará el tipo de expresión detectada

  // === 1. PRODUCTO DE BINOMIOS NO ESPECIALES ===
  // Detecta expresiones como (a+b)(c+d)
  if (/^\(.+[\+\-].+\)\(.+[\+\-].+\)$/.test(expr)) {
    tipo.textContent = " Binomios Conjugados";
    resolverProductoBinomios(expr);

  // === 2. BINOMIOS O TRINOMIOS ELEVADOS AL CUADRADO ===
  // Detecta expresiones como (a+b)^2 o (a+b+c)^2
  } else if (/^\(([^()]+)\)\^2$/.test(expr)) {
    const contenido = expr.match(/^\(([^()]+)\)\^2$/)[1];
    const terminos = contenido.match(/[+-]?[^+-]+/g);
    if (terminos && terminos.length === 3) {
      tipo.textContent = "Trinomio al Cuadrado";
      resolverTrinomioCuadrado(expr);
    } else {
      tipo.textContent = "Binomio al Cuadrado";
      resolverCuadrado(expr);
    }

  // === 3. BINOMIOS O TRINOMIOS ELEVADOS AL CUBO ===
  // Detecta expresiones como (a+b)^3 o (a+b+c)^3
  } else if (/^\(([^()]+)\)\^3$/.test(expr)) {
    const contenido = expr.match(/^\(([^()]+)\)\^3$/)[1];
    const terminos = contenido.match(/[+-]?[^+-]+/g);
    if (terminos && terminos.length === 2) {
      tipo.textContent = "Binomio al Cubo";
      resolverCubo(expr);
    } else if (terminos && terminos.length === 3) {
      tipo.textContent = "Trinomio al Cubo";
      resolverTrinomioCubo(expr);
    }

  // === 4. SUMA DE CUADRADOS (no factorizable en ℝ) ===
  } else if (/^.+\^2\+.+\^2$/.test(expr)) {
    tipo.textContent = "Suma de Cuadrados";
    input.value = "No factorizable en ℝ";
    window.__procedimientoCompleto = "Suma de cuadrados no es factorizable en los reales.";

  // === 5. DIFERENCIA DE CUADRADOS ===
  // a² - b² = (a + b)(a - b)
  } else if (/^.+\^2\-.+\^2$/.test(expr)) {
    tipo.textContent = "Diferencia de Cuadrados";
    resolverDiferenciaCuadrados(expr);

  // === 6. SUMA DE CUBOS ===
  // a³ + b³ = (a + b)(a² - ab + b²)
  } else if (/^.+\^3\+.+\^3$/.test(expr)) {
    tipo.textContent = "Suma de Cubos";
    resolverSumaCubos(expr);

  // === 7. DIFERENCIA DE CUBOS ===
  // a³ - b³ = (a - b)(a² + ab + b²)
  } else if (/^.+\^3\-.+\^3$/.test(expr)) {
    tipo.textContent = "Diferencia de Cubos";
    resolverDiferenciaCubos(expr);

    // === 8. RAÍZ CUADRADA O RAÍZ N-ÉSIMA ===raíz (√),
    // como √9, √(a^2+b^2), √x, etc.
  } else if (/√/.test(expr)) { 
    tipo.textContent = "Raíz cuadrada";
    resolverRaiz(expr);

      // === 9. COMPARACIONES CON =, ≠, <, >, ≤, ≥ ===
  } else if (/[=≠<>≤≥]/.test(expr)) {
    tipo.textContent = "Comparación lógica";
    resolverComparacion(expr);

  // === 10. CASO GENERAL ===
  // Si no se detecta ningún patrón especial, evalúa la expresión con eval()
  } else {
    tipo.textContent = "Expresión matemática";
    calcular();
  }
     // ⏱️ Espera a que todo el DOM se actualice
     
setTimeout(() => {
  const seDesborda = input.scrollWidth > input.clientWidth;
  if (seDesborda) {
    // Activar alerta visual
    detectarDesborde();  // 🔴 activa la animación pulsoRojo en el slider
  }
  // ✅ Ahora actualiza el textarea si está visible
    const textarea = document.getElementById("procedimiento");
    if (textarea && window.getComputedStyle(textarea).display !== "none") {
      textarea.value = window.__procedimientoCompleto;
    }
}, 50);
}

// ================================================================================================================================
// ==================================================FUNCIONES AUXILIARES ALGEBRAICAS==============================================
// ================================================================================================================================

// =====================================
// Función: detectar simbolos de comparacion Ej: {>, =, ≠, ≤, ≥
// Descripción: Verifica que tipo de signo es  (visual).
// =====================================
function detectarSignoComparacion(expr) {
  const input = document.getElementById("expresion");
  const tipo = document.getElementById("tipoBinomio");

  const mapaSignos = {
    "=": "igualdad",
    "≠": "desiguladad",
    "<": "menor que",
    ">": "mayor que",
    "≤": "menor o igual que",
    "≥": "mayor o igual que",
    "^": "Potencia",
    "√": "Raiz Cuadrada"
  };

  const simbolo = expr.trim();

  if (mapaSignos[simbolo]) {
    input.value = `ℹ️ ${mapaSignos[simbolo]}`;
    tipo.textContent = ` ${mapaSignos[simbolo]}`;
    window.__procedimientoCompleto = `🔎 El símbolo "${simbolo}" significa: ${mapaSignos[simbolo]}`;
  } else {
    input.value = "Símbolo no reconocido";
    tipo.textContent = "Error";
    window.__procedimientoCompleto = "⚠️ No se reconoció el símbolo ingresado.";
  }
}

// =====================================
// Función: construirPotencia Ej: { x: 2, y: 1 } => "x²y"
// Descripción: Convierte variables con exponentes en formato con superíndices (visual).
// =====================================
function construirPotencia(variables) {
  let result = '';
  const potencias = {
    '0': '⁰', '1': '¹', '2': '²', '3': '³',
    '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷',
    '8': '⁸', '9': '⁹'
  };
  for (const v in variables) {
    const exponente = variables[v];
    if (exponente === 1) {
      result += v;
    } else {
      result += v + exponente.toString().split('').map(d => potencias[d] || d).join('');
    }
  }
  return result;
}

// =====================================
// Función: dobleProducto
// Descripción: Calcula el término cruzado 2ab con signo.
// =====================================
function dobleProducto(a, b, signo) {
  const ab = multiplicarTerminos(a, b);
  const coef = parseFloat(ab.match(/^-?\d+/)[0]);
  const vars = ab.replace(/^[-]?\d+/, '');
  const doble = 2 * Math.abs(coef);
  return signo === '+' ? `+ ${doble}${vars}` : `- ${doble}${vars}`;
}

// =====================================
// Función: descomponerTermino
// Descripción: Convierte string "3x^2" a objeto { coeficiente, variable, exponente }
// =====================================
function descomponerTermino(termino) {
  const regex = /^([+-]?)(\d*\.?\d*)?([a-zA-Z][a-zA-Z0-9^\d]*)?$/;
  const match = termino.match(regex);
  if (!match) return null;

  const signo = match[1] === '-' ? -1 : 1;
  const coefStr = match[2];
  const varStr = match[3] || '';

  let coef = coefStr ? parseFloat(coefStr) : 1;
  if (!varStr && coefStr === '') coef = 0; // caso solo "+" o "-"

  const variables = {};
  const varRegex = /([a-zA-Z])(?:\^(\d+))?/g;
  let m;
  while ((m = varRegex.exec(varStr)) !== null) {
    const letra = m[1];
    const exp = m[2] ? parseInt(m[2]) : 1;
    variables[letra] = (variables[letra] || 0) + exp;
  }

  return {
    coeficiente: signo * coef,
    variables: variables
  };
}

// =====================================
// Función: elevarTermino
// Descripción: Eleva un término al cuadrado o cubo. Devuelve string.
// =====================================
function elevarTermino(t, potencia, conservarSigno = false) {
  if (!t || typeof t.coeficiente !== "number" || isNaN(t.coeficiente)) return "NaN";

  let coef = Math.pow(t.coeficiente, potencia);
  if (conservarSigno && t.coeficiente < 0 && potencia % 2 === 0) {
    coef = Math.abs(coef);
  }

  // Soporte para múltiples variables
  let variables = t.variables || { [t.variable]: t.exponente };

  // Elevar cada exponente de variable
  const variablesElevadas = {};
  for (const v in variables) {
    variablesElevadas[v] = variables[v] * potencia;
  }

  // Armar string ordenado de variables
  const variableStr = Object.keys(variablesElevadas)
    .map(v => {
      const exp = variablesElevadas[v];
      return exp === 1 ? v : `${v}^${exp}`;
    })
    .join('');

  // Mostrar correctamente coeficiente
  if (coef === 1 && variableStr) return variableStr;
  if (coef === -1 && variableStr) return `-${variableStr}`;
  if (coef === 1 && !variableStr) return `1`;
  if (coef === -1 && !variableStr) return `-1`;

  return `${coef}${variableStr}`;
}

// =====================================
// Función: multiplicarTerminos Descompone términos como "3a^2b" o "-2ab^3"
// Descripción: Multiplica dos términos algebraicos. Devuelve string.
// =====================================

function multiplicarTerminos(t1, t2) {
  if (!t1 || !t2 || t1.coeficiente == null || t2.coeficiente == null) return "NaN";

  const coef1 = Number(t1.coeficiente);
  const coef2 = Number(t2.coeficiente);
  if (isNaN(coef1) || isNaN(coef2)) return "NaN";

  const coef = coef1 * coef2;
  const mapa = {};

  // Combinar variables de ambos términos
  for (let v in t1.variables) {
    mapa[v] = (mapa[v] || 0) + t1.variables[v];
  }
  for (let v in t2.variables) {
    mapa[v] = (mapa[v] || 0) + t2.variables[v];
  }

  const variables = Object.keys(mapa)
    .map(v => {
      const exp = mapa[v];
      return exp === 1 ? v : `${v}^${exp}`;
    })
    .join('');

  return `${coef}${variables}`;
}

// =====================================
// Función: multiplicarTerminosNormal
// Descripción: Multiplica Multiples términos algebraicos. Devuelve string.
// =====================================
function multiplicarTerminosNormal(...terminos) {
  const result = {
    coeficiente: 1,
    variables: {}
  };

  for (const t of terminos) {
    result.coeficiente *= t.coeficiente ?? 1;

    // Usamos el formato más general: variables agrupadas
    if (t.variables) {
      for (const [v, e] of Object.entries(t.variables)) {
        result.variables[v] = (result.variables[v] || 0) + e;
      }
    } else if (t.variable) {
      const v = t.variable;
      const e = t.exponente ?? 1;
      result.variables[v] = (result.variables[v] || 0) + e;
    }
  }

  return result;
}

// =====================================
// Función: simplificarTerminos
// Descripción: Agrupa términos semejantes y suma coeficientes.
// =====================================
function simplificarTerminos(lista) {
  const mapa = {};

  for (let termino of lista) {
    const match = termino.match(/^([+-]?\d*\.?\d*)([a-zA-Z][a-zA-Z0-9\^]*)?$/);
    if (!match) continue;

    let [, coef, vars] = match;
    coef = coef === '' || coef === '+' ? 1 : coef === '-' ? -1 : parseFloat(coef);
    vars = vars || '';

    // 🔧 Ordenar letras de la parte literal respetando exponentes
    const partes = [...vars.matchAll(/([a-zA-Z])(\^(\d+))?/g)];

    // Crear lista ordenada de variables con sus exponentes
    const variablesOrdenadas = partes
      .map(p => [p[1], p[3] ? parseInt(p[3]) : 1]) // [letra, exponente]
      .sort((a, b) => a[0].localeCompare(b[0]));   // ordenar por letra

    // Reconstruir la clave normalizada
    const clave = variablesOrdenadas
      .map(([letra, exp]) => exp === 1 ? letra : `${letra}^${exp}`)
      .join('');

    // Agrupar coeficientes
    mapa[clave] = (mapa[clave] || 0) + coef;
  }

  const resultado = [];

  for (const [vars, coef] of Object.entries(mapa)) {
    if (coef === 0) continue;
    const strCoef = coef === 1 && vars !== '' ? '' : coef === -1 && vars !== '' ? '-' : coef;
    resultado.push(`${strCoef}${vars}`);
  }

  return resultado;
}

// =====================================
// Función: ajustarDoble
// Descripción: Multiplica por 2 un término algebraico (para trinomio cuadrado).
// =====================================
function ajustarDoble(termino) {
  const match = termino.match(/^(-?\d+(?:\.\d+)?)([a-zA-Z][a-zA-Z0-9\^]*)$/);
  if (!match) return termino;
  const coef = parseFloat(match[1]) * 2;
  const vars = match[2];
  return `${coef >= 0 ? '+ ' : '- '}${Math.abs(coef)}${vars}`;
}

// =====================================
// Función: ajustarTriple
// Descripción: Multiplica por 3 un término algebraico (para trinomio cúbico).
// =====================================
function ajustarTriple(termino) {
  const match = termino.match(/^(-?\d+(?:\.\d+)?)([a-zA-Z][a-zA-Z0-9\^]*)$/);
  if (!match) return termino;
  const coef = parseFloat(match[1]) * 3;
  const vars = match[2];
  return `${coef >= 0 ? '+ ' : '- '}${Math.abs(coef)}${vars}`;
}

// =====================================
// Función: ajustarSeis
// Descripción: Multiplica por 6 un término (para abc en trinomio cúbico).
// =====================================
function ajustarSeis(termino, mostrarSigno = true) {
  const regex = /^([+-]?)(\d*\.?\d*)?([a-zA-Z][a-zA-Z0-9^\d]*)?$/;
  const match = termino.match(regex);
  if (!match) return termino;

  const signo = match[1] === '-' ? -1 : 1;
  const coefStr = match[2];
  const varStr = match[3] || '';

  let coef = coefStr ? parseFloat(coefStr) : 1;
  coef *= signo * 6;

  const absCoef = Math.abs(coef);
  const signoFinal = coef < 0 ? '- ' : (mostrarSigno ? '+ ' : '');

  // Si coeficiente es 1 o -1, no lo mostramos, excepto si no hay variables
  const coefDisplay = (absCoef === 1 && varStr) ? '' : absCoef;

  return `${signoFinal}${coefDisplay}${varStr}`;
}

// =====================================
// Función: elevarTerminoRaw
// Descripción: Eleva término pero devuelve objeto (para seguir procesando).
// =====================================
function elevarTerminoRaw(termino, potencia) {
  if (!termino || typeof potencia !== 'number') return null;

  // Elevar el coeficiente
  const nuevoCoef = termino.coeficiente ** potencia;

  // Elevar cada variable individualmente
  const nuevasVariables = {};
  for (const v in termino.variables) {
    nuevasVariables[v] = termino.variables[v] * potencia;
  }

  return {
    coeficiente: nuevoCoef,
    variables: nuevasVariables
  };
}

// =====================================
// Función: multiplicarTriple
// Descripción: Multiplica 3 términos algebraicos como a·b·c.
// =====================================
function multiplicarTriple(t1, t2, t3) {
  if (!t1 || !t2 || !t3) return "NaN";

  const term12 = multiplicarTerminos(t1, t2);
  const regex = /^(-?\d+(?:\.\d+)?)([a-zA-Z0-9\^\+]*)$/;
  const m1 = term12.match(regex);
  if (!m1) return "NaN";

  const coef12 = parseFloat(m1[1]);
  const vars12 = m1[2];

  const term123 = multiplicarTerminos({ coeficiente: coef12, variable: '', exponente: 0 }, t3);
  const m2 = term123.match(regex);
  if (!m2) return "NaN";

  const coefFinal = m2[1];
  const varsFinal = m2[2];

  return `${coefFinal}${vars12}${varsFinal}`;
}

// =====================================
// Función: transformarRaiz
// Descripción: Convierte raíces (√x y n√x) √9→ Math.sqrt(9).
// =====================================
function transformarExpresionRaiz(texto) {
  // Detectar si es del tipo: (expresión, x = valor)
  const match = texto.match(/^\(?(.+?),\s*([a-zA-Z])\s*=\s*(-?\d+(\.\d+)?)\)?$/);
  let exprBase = texto;
  let variables = {};

  if (match) {
    exprBase = match[1];
    variables[match[2]] = parseFloat(match[3]);
  }

  let nuevaExpr = exprBase;

  // 1. Reemplaza variables por sus valores
  for (const [varName, value] of Object.entries(variables)) {
    const regex = new RegExp(`\\b${varName}\\b`, 'g');
    nuevaExpr = nuevaExpr.replace(regex, `(${value})`);
  }

  // 2. Insertar * entre número y letra o paréntesis (3x → 3*x, 2(x+1) → 2*(x+1))
  nuevaExpr = nuevaExpr.replace(/(\d)([a-zA-Z(])/g, '$1*$2');

  // 3. Potencias tipo x^2 → Math.pow(x,2)
  nuevaExpr = nuevaExpr.replace(/(\d+|\([^()]+\)|[a-zA-Z]+)\s*\^\s*(\d+)/g, (match, base, exp) => {
    return `Math.pow(${base},${exp})`;
  });

  // 4. Raíces enésimas como 3√27 → Math.pow(27, 1/3)
  nuevaExpr = nuevaExpr.replace(/(\d+)\s*√\s*\(?([^\(\)√]+)\)?/g, (match, grado, radicando) => {
    return `Math.pow(${radicando.trim()},1/${grado})`;
  });

  // 5. Raíz cuadrada con √9 o √(expresión) → Math.sqrt(...)
  nuevaExpr = nuevaExpr.replace(/√\s*\(?([^\(\)√]+)\)?/g, (match, radicando) => {
    return `Math.sqrt(${radicando.trim()})`;
  });

  return nuevaExpr;
}

// =====================================
// Función: generarPortafolioRaiz
// Descripción: Construye el procedimiento paso a paso para raíces."3√(8) + √25"
// =====================================
function generarPortafolioRaiz(exprOriginal, exprJS, resultado) {
  let procedimiento = `🧮 Expresión original: ${exprOriginal}\n`;
  let paso = 1;

  // Manejo de raíces n-ésimas con multiplicador opcional (ej: 2·3√(8))
  exprOriginal.replace(/(\d+)?\s*(\d+)\s*√\s*\(?([^()]+?)\)?/g, (_, coef, indice, radicando) => {
    const multiplicador = coef ? `${coef}·` : '';
    procedimiento += `\n${paso++}) ${multiplicador}${indice}√(${radicando}) = ${multiplicador}(${radicando})^(1/${indice})`;
    return '';
  });

  // Manejo de raíces cuadradas con multiplicador (ej: 2√(16))
  exprOriginal.replace(/(\d+)?\s*√\s*\(?([^()]+?)\)?/g, (_, coef, contenido) => {
    const multiplicador = coef ? `${coef}·` : '';
    procedimiento += `\n${paso++}) ${multiplicador}√(${contenido}) = ${multiplicador}(${contenido})^(1/2)`;
    return '';
  });

  procedimiento += `\n\n🧠 Transformada JS: ${exprJS}`;
  procedimiento += `\n✅ Resultado: ${resultado}`;
  return procedimiento;
}

// =====================================
// Función: Resuelve signos
// Descripción: + + → +    + - → -    - + → -   - - → +
// =====================================
function resolverSigno(signo1, signo2, operacion = "producto") {
  const s1 = signo1.trim();
  const s2 = signo2.trim();

  if (operacion === "producto") {
    if ((s1 === '+' && s2 === '+') || (s1 === '-' && s2 === '-')) return '+';
    if ((s1 === '+' && s2 === '-') || (s1 === '-' && s2 === '+')) return '-';
  }

  if (operacion === "suma") {
    if (s1 === '+' && s2 === '+') return '+';
    if (s1 === '-' && s2 === '-') return '-';
    if ((s1 === '+' && s2 === '-') || (s1 === '-' && s2 === '+')) return '±'; // Indeterminado
  }

  return ''; // Por defecto si hay error
}  
// ================================================================================================================================
// =====================================FUNCIONES RESOLVEDORAS DE CASOS ALGEBRAICOS================================================
// ===============================================================================================================================

// =====================================
// Función que resuelve el producto de binomios Conjugados: (a ± b)(c ± d)
// =====================================
function resolverProductoBinomios(expr) {
  // Elimina espacios en blanco de la expresión ingresada
  expr = expr.replace(/\s+/g, '');

  // Usa una expresión regular para dividir en componentes los términos de los binomios
  const match = expr.match(/^\((.+?)([+-])(.+?)\)\((.+?)([+-])(.+?)\)$/);
  if (!match) return; // Si no hay coincidencia, se termina

  // Se extraen los términos y signos de los binomios
  let [_, a1, signo1, b1, a2, signo2, b2] = match;

  // Se descomponen los términos en objetos con coeficiente, variable y exponente
  const a = descomponerTermino(a1);
  const b = descomponerTermino(b1);
  const c = descomponerTermino(a2);
  const d = descomponerTermino(b2);

  // Si alguno no es válido, se cancela
  if (!a || !b || !c || !d) return;

  // Se traducen los signos a valores numéricos
  const s1 = signo1 === '+' ? 1 : -1;
  const s2 = signo2 === '+' ? 1 : -1;

  // Se realizan los 4 productos entre los términos de los binomios
  const t1 = multiplicarTerminos(a, c);                                   // a*c
  const t2 = multiplicarTerminos(a, { ...d, coeficiente: d.coeficiente * s2 }); // a*(±d)
  const t3 = multiplicarTerminos(b, { ...c, coeficiente: c.coeficiente * s1 }); // b*(±c)
  const t4 = multiplicarTerminos(b, { ...d, coeficiente: b.coeficiente * s1 * s2 }); // b*(±d)

  const resultadoRaw = [t1, t2, t3, t4];            // Agrupa todos los términos
  const resultado = simplificarTerminos(resultadoRaw); // Simplifica términos semejantes

  // Muestra el resultado en el input, reemplazando signos dobles
  document.getElementById("expresion").value = resultado.join(" + ").replace(/\+ -/g, "- ");

  // === PORTAFOLIO: Guardar procedimiento de producto de binomios ===
  window.__procedimientoCompleto =
`${match[1]}² - ${match[3]}² =
= (${match[1]})² - (${match[3]})²
= (${match[1]} + ${match[3]})(${match[1]} - ${match[3]})`;
}

// =====================================
// Función que resuelve (a ± b)^2 = a² ± 2ab + b²
// =====================================
function splitBinomio(expr) {
  // Quita paréntesis y ^2
  let contenido = expr.replace(/^\(|\)\^2$/g, "").trim();

  // Busca el primer + o - que no sea el primer caracter
  let idx = contenido.slice(1).search(/[+-]/) + 1;
  if (idx <= 0) return null;
  return [contenido.slice(0, idx), contenido[idx], contenido.slice(idx + 1)];
}

// =====================================
// Binomio al Cuadrado: (a ± b)^2
// =====================================
function resolverCuadrado(expr) {
  const input = document.getElementById("expresion");

  // Extraer los términos (a ± b)^2
  const match = expr.match(/^\((.+)([\+\-])(.+)\)\^2$/);
  if (!match) return;

  let [_, t1, signo, t2] = match;

  // Eliminar espacios
  t1 = t1.trim();
  t2 = t2.trim();

  // Reordenar si t1 comienza con negativo (como -3ab)
  if (/^[-]/.test(t1)) {
    // Intercambiar los términos y cambiar el signo
    [t1, t2] = [t2, t1];
    signo = signo === '+' ? '-' : '+';
  }

  const a = descomponerTermino(t1);
  const b = descomponerTermino(t2);
  if (!a || !b) {
    input.value = "⚠ Error: términos inválidos";
    return;
  }

  const a2 = elevarTermino(a, 2);
  const b2 = elevarTermino(b, 2);
  const cruzado = dobleProducto(a, b, signo);

  // Unir resultado
  const resultado = `${a2} ${cruzado} + ${b2}`
    .replace(/\+\s-/g, "- ")
    .replace(/\s+/g, " ")
    .trim();

  // Mostrar
  input.value = resultado;

  // Procedimiento explicativo
  window.__procedimientoCompleto =
    `(${t1} ${signo} ${t2})² = (${t1}${signo}${t2})(${t1}${signo}${t2})

= ${t1}² ${signo === '+' ? '+' : '-'} 2·${t1}·${t2} + ${t2}²
= ${a2} ${cruzado} + ${b2}`;        
}

// =====================================
// Trinomio al cubo: (a + b + c)^3
// ===================================== 
function resolverTrinomioCubo(expr) {
  const input = document.getElementById("expresion");
  const match = expr.match(/^\(([^()]+)\)\^3$/);
  if (!match) {
    input.value = "⚠ Error: Sintaxis inválida. Usa formato (a + b + c)^3";
    return;
  }

  const contenido = match[1].replace(/\s+/g, '');
  const contenidoConSigno = /^[+-]/.test(contenido) ? contenido : '+' + contenido;
  const terminos = contenidoConSigno.match(/[+-]?[^+-]+(?:\^\d+)?/g);

  if (!terminos || terminos.length !== 3) {
    input.value = "⚠ Error: Debe haber exactamente 3 términos. Ej: (2x^2 + 3y + z)^3";
    return;
  }

  const objetos = terminos.map(t => descomponerTermino(t));
  if (objetos.some(o => o == null)) {
    input.value = "⚠ Error: Algún término no está bien formado.";
    return;
  }

  const [ta, tb, tc] = terminos;
  const [a, b, c] = objetos;

  const a3 = elevarTermino(a, 3);
  const b3 = elevarTermino(b, 3);
  const c3 = elevarTermino(c, 3);

  const a2b = ajustarTriple(multiplicarTerminos(elevarTerminoRaw(a, 2), b));
  const ab2 = ajustarTriple(multiplicarTerminos(a, elevarTerminoRaw(b, 2)));

  const a2c = ajustarTriple(multiplicarTerminos(elevarTerminoRaw(a, 2), c));
  const ac2 = ajustarTriple(multiplicarTerminos(a, elevarTerminoRaw(c, 2)));

  const b2c = ajustarTriple(multiplicarTerminos(elevarTerminoRaw(b, 2), c));
  const bc2 = ajustarTriple(multiplicarTerminos(b, elevarTerminoRaw(c, 2)));



  const abc = ajustarSeis(multiplicarTriple(a, b, c));

const resultado = `${a3} + ${b3} + ${c3} ${a2b} ${ab2} ${a2c} ${ac2} ${b2c} ${bc2} ${abc}`
  .replace(/\+\s-/g, "- ")
  .replace(/\s+/g, " ")
  .trim();

input.value = resultado;

// 🔧 Función para limpiar signos y coeficientes innecesarios
const limpio = s => s.replace(/^\+/, '').replace(/^1(?=[a-zA-Z])/, '');

window.__procedimientoCompleto = 
`(${limpio(ta)} + ${limpio(tb)} + ${limpio(tc)})³ =
= (${limpio(ta)} + ${limpio(tb)} + ${limpio(tc)})(${limpio(ta)} + ${limpio(tb)} + ${limpio(tc)})(${limpio(ta)} + ${limpio(tb)} + ${limpio(tc)})
= ${limpio(ta)}³ + ${limpio(tb)}³ + ${limpio(tc)}³
+ 3·${limpio(ta)}²·${limpio(tb)} + 3·${limpio(ta)}·${limpio(tb)}²
+ 3·${limpio(ta)}²·${limpio(tc)} + 3·${limpio(ta)}·${limpio(tc)}²
+ 3·${limpio(tb)}²·${limpio(tc)} + 3·${limpio(tb)}·${limpio(tc)}²
+ 6·${limpio(ta)}·${limpio(tb)}·${limpio(tc)}
= ${a3} + ${b3} + ${c3} ${a2b} ${ab2} ${a2c} ${ac2} ${b2c} ${bc2} ${abc}`;
}

// =====================================
// Binomio al cubo: (a ± b)^3
// =====================================
function resolverCubo(expr) {
  const match = expr.match(/^\((.+)([\+\-])(.+)\)\^3$/);
  if (!match) return;

  const a = descomponerTermino(match[1]);
  const signo = match[2];
  const b = descomponerTermino(match[3]);

  // Cubos de los términos
  const a3 = elevarTermino(a, 3);
  const b3 = elevarTermino(b, 3);

  // Términos cruzados multiplicados y ajustados con 3
  const ab1 = ajustarDoble(multiplicarTerminos({ ...a, coeficiente: a.coeficiente ** 2 }, b));
  const ab2 = ajustarDoble(multiplicarTerminos(a, { ...b, coeficiente: b.coeficiente ** 2 }));

  // Ensamblar resultado final
  const resultado = signo === '+'
    ? `${a3} ${ab1} ${ab2} + ${b3}`
    : `${a3} ${ajustarDoble('-' + ab1)} ${ajustarDoble(ab2)} - ${b3}`;

  document.getElementById("expresion").value = resultado.replace(/\s+/g, ' ').trim();
  const A = a.texto || match[1].trim();
  const B = b.texto || match[3].trim();

  // === PORTAFOLIO: Guardar procedimiento completo === 
  window.__procedimientoCompleto = 
  `(${A}${signo}${B})³ = (${A}${signo}${B})(${A}${signo}${B})(${A}${signo}${B})
= (${A}² ${signo === '+' ? '+' : '-'} 2·${A}·${B} + ${B}²)(${A}${signo}${B})
= ${A}³ + ${A}²${B} ${signo === '+' ? '+' : '-'} 2${A}²${B} ${signo === '+' ? '+' : '-'} 2${A}${B}² + ${A}${B}² + ${B}³
= ${A}³ ${signo === '+' ? '+' : '-'} 3${A}²${B} ${signo === '+' ? '+' : '-'} 3${A}${B}² + ${B}³`;
}

// =====================================
// Trinomio al cuadrado: (a + b + c)^2
// =====================================
function resolverTrinomioCuadrado(expr) {
  const input = document.getElementById("expresion");
  const match = expr.match(/^\(([^()]+)\)\^2$/);
  if (!match) {
    input.value = "⚠ Error: Sintaxis inválida. Usa formato (a + b + c)^2";
    return;
  }

  const contenido = match[1].replace(/\s+/g, '');
  const contenidoConSigno = /^[+-]/.test(contenido) ? contenido : '+' + contenido;
  const terminos = contenidoConSigno.match(/[+-][^+-]+/g);

  if (!terminos || terminos.length !== 3) {
    input.value = "⚠ Error: Debe haber exactamente 3 términos. Ej: (2x^2 + 3y + z)^2";
    return;
  }

  const objetos = terminos.map(t => descomponerTermino(t));
  if (objetos.some(o => o == null)) {
    input.value = "⚠ Error: Algún término no está bien formado.";
    return;
  }

  const [ta, tb, tc] = terminos;
  const [a, b, c] = objetos;

  const a2 = elevarTermino(a, 2);
  const b2 = elevarTermino(b, 2);
  const c2 = elevarTermino(c, 2);

  const ab = ajustarDoble(multiplicarTerminos(a, b));
  const ac = ajustarDoble(multiplicarTerminos(a, c));
  const bc = ajustarDoble(multiplicarTerminos(b, c));

  const resultado = `${a2} + ${b2} + ${c2} ${ab} ${ac} ${bc}`
    .replace(/\+\s-/g, "- ")
    .replace(/\s+/g, " ")
    .trim();

  input.value = resultado;
  const limpio = s => s.replace(/^\+/, ''); // elimina + al inicio
 window.__procedimientoCompleto = 
`(${limpio(ta)} + ${limpio(tb)} + ${limpio(tc)})² =
= (${limpio(ta)} + ${limpio(tb)} + ${limpio(tc)})(${limpio(ta)} + ${limpio(tb)} + ${limpio(tc)})
= ${a2} + ${b2} + ${c2} ${ab} ${ac} ${bc}`;
}


// =====================================
// Diferencia de cuadrados: a² - b² = (a + b)(a - b)
// =====================================
function resolverDiferenciaCuadrados(expr) {
  const match = expr.match(/^(.+)\^2\-(.+)\^2$/);
  if (!match) return;
  const a = match[1];
  const b = match[2];
  const factorizado = `(${a} + ${b})(${a} - ${b})`;
  document.getElementById("expresion").value = factorizado;

  // === PORTAFOLIO: Procedimiento ===
  window.__procedimientoCompleto = `${a}² - ${b}² =
= (${a})² - (${b})²
= (${a} - ${b})(${a} + ${b})`;
}

// =====================================
// Suma de cubos: a³ + b³ = (a + b)(a² - ab + b²)
// =====================================
function resolverSumaCubos(expr) {
  const match = expr.match(/^(.+)\^3\+(.+)\^3$/);
  if (!match) return;
  const a = match[1];
  const b = match[2];
  const fact = `(${a} + ${b})(${a})^2 - (${a})(${b}) + (${b})^2`;
  document.getElementById("expresion").value = fact;

  // === PORTAFOLIO: Procedimiento ===
  window.__procedimientoCompleto =`${a}³ + ${b}³ =
= (${a})³ + (${b})³
= (${a} + ${b})(${a}² - ${a}${b} + ${b}²)`;
}

// =====================================
// Diferencia de cubos: a³ - b³ = (a - b)(a² + ab + b²)
// =====================================
function resolverDiferenciaCubos(expr) {
  const match = expr.match(/^(.+)\^3\-(.+)\^3$/);
  if (!match) return;
  const a = match[1];
  const b = match[2];
  const fact = `(${a} - ${b})(${a})^2 + (${a})(${b}) + (${b})^2`;
  document.getElementById("expresion").value = fact;

  // === PORTAFOLIO: Procedimiento ===
  window.__procedimientoCompleto =`${a}³ - ${b}³ =
  = (${a})³ - (${b})³
  = (${a} - ${b})(${a}² + ${a}${b} + ${b}²)`;
}

// =====================================
// Resolver Raiz:  √9 → 3, √(x^2) → x, 3√8 → 2, n√x
// =====================================
function resolverRaiz(texto) {
  const input = document.getElementById("expresion");
  const textoOriginal = texto.trim();

  try {
    if (texto.endsWith("=")) texto = texto.slice(0, -1);

    // Transformar la expresión
    const nuevaExpr = transformarExpresionRaiz(texto);

    // Validar antes de evaluar
    if (!/^[\d\s+\-*/().,^a-zA-Z]+$/.test(nuevaExpr)) {
      input.value = "Expresión inválida";
      window.__procedimientoCompleto = "❌ Caracteres no permitidos en la transformación.";
      return;
    }

    const resultado = eval(nuevaExpr);
    input.value = resultado;

    // Guardar procedimiento
    window.__procedimientoCompleto =
      `🧮 Expresión original: ${textoOriginal}\n` +
      `🧠 Transformada JS: ${nuevaExpr}\n` +
      `✅ Resultado: ${resultado}`;

  } catch (e) {
    input.value = "Error";
    window.__procedimientoCompleto = "⚠️ Error al procesar la expresión.";
  }
}

// RAÍCES
// • Raíz cuadrada: √9 → 3
// • Raíz de variables: √(x^2) → x
// • Raíz cúbica: 3√8 → 2
// • n-ésima raíz: n√x
function resolverComparacion(expr) {
  const input = document.getElementById("expresion");
  const original = expr.trim();

  // Paso 1: Reemplazar símbolos matemáticos por operadores válidos de JS
  let traducida = expr
    .replace(/≠/g, '!=') 
    .replace(/≤/g, '<=') 
    .replace(/≥/g, '>=') 
    .replace(/=/g, '==')  // ojo: = → == solo para comparación
    .replace(/,/g, '.');  // coma decimal a punto

  // Paso 2: Reemplazar potencias tipo 4^2 por Math.pow(4,2)
  traducida = traducida.replace(/(\d+|\([^()]+\)|[a-zA-Z]+)\^(\d+)/g, (match, base, exp) => {
    return `Math.pow(${base},${exp})`;
  });

  // Paso 3: Reemplazar raíces cuadradas √x por Math.sqrt(x)
  traducida = traducida.replace(/√\s*\(?([^)√]+)\)?/g, (match, radicando) => {
    return `Math.sqrt(${radicando.trim()})`;
  });

  // Paso 4: Validación de seguridad
  if (!/^[\d+\-*/().<>=!^a-zA-Z\s]+$/.test(traducida)) {
    input.value = "Expresión inválida";
    window.__procedimientoCompleto = "❌ La expresión contiene caracteres no válidos.";
    return;
  }

  // Paso 5: Evaluación final
  try {
    const resultado = eval(traducida);
    input.value = resultado ? "✅ Verdadero" : "❌ Falso";

    window.__procedimientoCompleto =
      `🧮 Comparación original: ${original}\n` +
      `🔁 Transformada JS: ${traducida}\n` +
      `✅ Resultado: ${resultado}`;
  } catch (e) {
    input.value = "Error";
    window.__procedimientoCompleto = "⚠️ Error al evaluar la comparación.";
  }
}
