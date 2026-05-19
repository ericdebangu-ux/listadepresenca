function atualizarDashboard(dados) {

  let totalColab = dados.length;
  let totalPresentes = 0;
  let totalFaltas = 0;

  dados.forEach(item => {

    if(item.status == 'Ativo') {
      totalPresentes++;
    }

    if(item.status == 'Falta') {
      totalFaltas++;
    }

  });

  document.getElementById('total').innerText = totalColab;
  document.getElementById('presentes').innerText = totalPresentes;
  document.getElementById('faltas').innerText = totalFaltas;

  const percentual =
    totalColab > 0
      ? ((totalFaltas / totalColab) * 100).toFixed(2)
      : 0;

  document.getElementById('absenteismo').innerText =
    percentual + '%';
}
