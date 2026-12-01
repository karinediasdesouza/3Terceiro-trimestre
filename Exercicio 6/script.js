
const botaoConverter = document.getElementById('btnConverter')
const resultado = document.getElementById('resultado')

function converterTemperatura(celsius) {
  const fahrenheit = (celsius * 9) / 5 + 32
  return fahrenheit
}

botaoConverter.addEventListener('click', function () {

  const campoCelsius = document.getElementById('celsius').value

  resultado.className = 'result'

  // Verifica se o campo está vazio
  if (campoCelsius === '') {
    resultado.textContent =
      'Digite uma temperatura antes de converter.'

    resultado.classList.add('error')
    return
  }

  const celsius = Number(campoCelsius)

  // Verifica se o valor informado é válido
  if (!Number.isFinite(celsius)) {
    resultado.textContent =
      'Digite uma temperatura válida.'

    resultado.classList.add('error')
    return
  }

  // Realiza a conversão
  const fahrenheit = converterTemperatura(celsius)

  resultado.textContent =
    `${celsius} ºC equivalem a ${fahrenheit.toFixed(1)} ºF`

  resultado.classList.add('success')

})