const botaoTema = document.getElementeById('dtnTema')
const corpoPagina = document.body

botaoTema.addEventListener('click', function(){
  corpoPagina.classList.toggle('dark-theme')

  const temaEscuroAtivo = corpoPagina.classList.contains
  ('dark-thema')
if (temaEscuroAtivo) {
  botaoTema.textContent = 'Ativar teme claro'
}else{
  botaoTema.textContent = 'Ativar tema escuro'
}
})