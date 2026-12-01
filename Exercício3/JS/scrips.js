const botaoVerificar = document.getElementById('btnVerificar')
const mensagem = document.getElementById('mensagem')
const campoIdade = document.getElementById('idade')

botaoVerificar.addEventListener('click', function () {
  const valorIdade = campoIdade.value

  mensagem.className = 'mensagem'

  // Verifica se o campo está vazio
  if (valorIdade === '') {
    mensagem.textContent =
      'Por favor, informe sua idade antes de realizar a verificação.'

    mensagem.classList.add('warning')
    return
  }

  const idade = Number(valorIdade)

  // Verifica se a idade é válida
  if (!Number.isInteger(idade) || idade < 0) {
    mensagem.textContent = 'Por favor, informe uma idade válida.'

    mensagem.classList.add('warning')
    return
  }

  // Verifica se o usuário é maior de idade
  if (idade >= 18) {
    mensagem.textContent = 'Acesso permitido. Você é maior de idade.'

    mensagem.classList.add('allowed')
  } else {
    mensagem.textContent = 'Acesso negado. Você é menor de idade.'

    mensagem.classList.add('denied')
  }
})
