const botaoAtualizar = document.getElementById('btnAtualizar')
const apresentacao = document.getElementById('apresentacao')


botaoAtualizar.addEventListener('click', function () {
  const nome = 'João da Silva'
  const idade = 17
  const curso = 'Técnico em Informática'
  const cidade = 'Santana do Campestre'


  const textoApresentacao =
    'Olá, meu nome é ${nome}, tenho ${idade} anos, estudo no ${curso} e mopro em ${cidade}.'


  apresentacao.textContent = textoApresentacao
})
