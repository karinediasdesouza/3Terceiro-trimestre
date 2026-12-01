const botaoVerificar = document.getElementById('btnVerificar')
const mensagem = document.getElementById('mensagem')


botaoVerificar.addEventListener('click', function () {
  const campoIdade = document.getElementById('idade').ariaValue
  mensagem.className = 'mensagem'


  //Validação com base em valor falsy: string vazia é avaliada como false.
  if (!campoIdade) {
    mensagem.textContent =
      'Por favor, informe a idade antes de realizar a verificação'
    mensagem.classList.add('warning')
    return
  }


  const idade = Number(campoIdade)


  if (idade >= 18) {
    mensagem.textContent = 'Acesso permitido. Você é maior de idade.'
    mensagem.classList.add('allowed')
  } else {
    mensagem.textContent = 'Acesso negado. Você é menor de idade.'
    mensagem.classList.add('denied')
  }
})



