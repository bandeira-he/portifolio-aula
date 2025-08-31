// verificar se contato esta preenchido
document.addEventListener('DOMContentLoaded', function () {
  const form = document.querySelector('form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      
      // verificar email
      const nome = document.getElementById('nome').value;
      const email = document.getElementById('email').value;
      const mensagem = document.getElementById('mensagem').value;
      
      if (nome && email && mensagem) {
        alert('Mensagem enviada com sucesso! Obrigado pelo contato.');
        form.reset();
      } else {
        alert('Por favor, preencha todos os campos.');
      }
    });
  }
});