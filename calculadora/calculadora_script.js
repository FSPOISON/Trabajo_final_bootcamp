
const FACTORES = {
  "plastico-botella": { nombre: "Botella de plástico", factor: 0.083, tipo: "plástico", altKey: "vidrio-botella" },
  "plastico-bolsa":   { nombre: "Bolsa de plástico (HDPE)", factor: 0.010, tipo: "plástico", altKey: "papel-bolsa" },
  "plastico-pitillo": { nombre: "Pitillo de plástico", factor: 0.336, tipo: "plástico", altKey: "papel-pitillo" },

  "vidrio-botella":   { nombre: "Botella de vidrio", factor: 1.05, tipo: "vidrio", altKey: "plastico-botella" },
  "papel-bolsa":      { nombre: "Bolsa de papel mediana", factor: 0.077, tipo: "papel", altKey: "plastico-bolsa" },
  "papel-pitillo":    { nombre: "Pitillo de papel", factor: 0.350, tipo: "papel", altKey: "plastico-pitillo" }
};


const TIPS = {
  plastico: [
    "Reduce el uso de plásticos de un solo uso y sustituye por reutilizables (botellas, bolsas).",
    "Prefiere productos hechos de plástico reciclado o con programas de retorno."
  ],
  papel: [
    "Reutiliza y recicla papel siempre que sea posible; evita productos de un solo uso.",
    "Elige papel con contenido reciclado y certificaciones sostenibles."
  ],
  vidrio: [
    "Reutiliza botellas de vidrio y participa en programas de retorno o reciclaje.",
    "Aunque reciclable, el vidrio consume más energía en fabricación; reutilizar reduce su impacto."
  ],
  neutral: [
    "Reduce la cantidad de unidades y opta por reutilizar para disminuir la huella por unidad.",
    "Prioriza productos duraderos y recargables."
  ]
};

let chartInstance = null;


const selectPlastic = document.getElementById('selectPlastic');
const selectOther = document.getElementById('selectOther');
const cantidadInput = document.getElementById('cantidad');
const btnCalcular = document.getElementById('btnCalcular');

const resultNumbers = document.getElementById('resultNumbers');
const chartWrapper = document.getElementById('chartWrapper');
const canvas = document.getElementById('chartComparativa').getContext('2d');


function obtenerTipPorTipo(tipo) {
  const arr = TIPS[tipo] || TIPS.neutral;
  return arr[Math.floor(Math.random() * arr.length)];
}


function leerCantidad() {
  const v = parseInt(cantidadInput.value, 10);
  if (isNaN(v) || v <= 0) return null;
  return v;
}


btnCalcular.addEventListener('click', (ev) => {
  ev.preventDefault();

  const key1 = selectPlastic.value;
  const key2 = selectOther.value;
  const qty = leerCantidad();
  if (!qty) {
    alert('Ingresa una cantidad válida (entero mayor que 0).');
    cantidadInput.focus();
    return;
  }

  const item1 = FACTORES[key1];
  const item2 = FACTORES[key2];


  const impacto1 = item1.factor * qty;
  const impacto2 = item2.factor * qty;

 
  const diferencia = Math.abs(impacto1 - impacto2);
  let comparacionText = '';
  let tip = '';

  if (impacto1 > impacto2) {
    comparacionText = `${item1.nombre} produce más CO₂ que ${item2.nombre} por la misma cantidad. Diferencia: ${diferencia.toFixed(3)} kg CO₂.`;
    tip = obtenerTipPorTipo(item1.tipo);
  } else if (impacto2 > impacto1) {
    comparacionText = `${item2.nombre} produce más CO₂ que ${item1.nombre} por la misma cantidad. Diferencia: ${diferencia.toFixed(3)} kg CO₂.`;
    tip = obtenerTipPorTipo(item2.tipo);
  } else {
    comparacionText = `Ambas opciones producen la misma huella (${impacto1.toFixed(3)} kg CO₂).`;
    tip = obtenerTipPorTipo('neutral');
  }

 
  resultNumbers.innerHTML = `
    <p><strong>${item1.nombre}:</strong> ${impacto1.toFixed(3)} kg CO₂ (${qty} unidad/es)</p>
    <p><strong>${item2.nombre}:</strong> ${impacto2.toFixed(3)} kg CO₂ (${qty} unidad/es)</p>
    <p class="compare"><em>${comparacionText}</em></p>
    <div class="tip"><strong>Tip:</strong> ${tip}</div>
  `;


  generarGraficaComparativa(item1.nombre, impacto1, item2.nombre, impacto2);
});


function generarGraficaComparativa(labelA, valueA, labelB, valueB) {

  if (chartInstance) {
    chartInstance.destroy();
    chartInstance = null;
  }

  chartInstance = new Chart(canvas, {
    type: 'bar',
    data: {
      labels: [labelA, labelB],
      datasets: [{
        label: 'kg CO₂',
        data: [Number(valueA.toFixed(3)), Number(valueB.toFixed(3))],
        backgroundColor: [ 'rgba(33,122,61,0.92)', 'rgba(165,214,167,0.95)' ],
        borderRadius: 8,
        barPercentage: 0.6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: {
        duration: 900,
        easing: 'easeOutQuint'
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: function(context){
              return `${context.dataset.label}: ${context.parsed.y} kg CO₂`;
            }
          }
        }
      },
      scales: {
        x: {
          ticks: { color: '#174927', font: { weight: 600 } }
        },
        y: {
          beginAtZero: true,
          ticks: { color: '#174927' }
        }
      }
    }
  });

  
  chartWrapper.setAttribute('aria-hidden', 'false');
 
  const cw = document.getElementById('chartWrapper');
  cw.style.opacity = 0;
  cw.style.transform = 'translateY(12px)';
  cw.style.transition = 'opacity .55s ease, transform .55s ease';
  requestAnimationFrame(() => {
    cw.style.opacity = 1;
    cw.style.transform = 'translateY(0)';
  });
}
