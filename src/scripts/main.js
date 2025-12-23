document.getElementById("vermelho").onclick = function() {
    document.body.style.backgroundColor = "red";
}
document.getElementById("laranja").onclick = function() {
    document.body.style.backgroundColor = "orange";
}
document.getElementById("amarelo").onclick = function() {
    document.body.style.backgroundColor = "yellow";
}
document.getElementById("verde").onclick = function() {
    document.body.style.backgroundColor = "green";
}
document.getElementById("azul").onclick = function() {
    document.body.style.backgroundColor = "blue";
}
document.getElementById("roxo").onclick = function() {
    document.body.style.backgroundColor = "purple";
}

document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('button');
  const colorMap = {
    vermelho: 'red',
    laranja: 'orange',
    amarelo: 'yellow',
    verde: 'green',
    azul: 'blue',
    roxo: 'purple'
  };

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.body.style.backgroundColor = colorMap[btn.id] || '';
    });
  });
});
