const campoAno = document.querySelector('#ano');
campoAno.textContent = new Date().getFullYear();

const botaoTopo = document.querySelector('#botao-topo');

window.addEventListener('scroll', function () {
  if (window.scrollY > 300) {
    botaoTopo.style.display = 'block';
  } else {
    botaoTopo.style.display = 'none';
  }
});

botaoTopo.addEventListener('click', function () {
  window.scrollTo({ top: 0 });
});
