const API = 'https://script.google.com/macros/s/AKfycbzhTV7TtMIPpoY_Nu5ocln48z-BsKhzwGnONUgwV5mdjpnIYRel2XICLV5qVGq20_U5/exec';

async function carregarRelatorio() {

  const resposta = await fetch(
    API + '?aba=presenca'
  );

  const dados = await resposta.json();

  const tabela =
    document.getElementById(
      'dadosRelatorio'
    );

  tabela.innerHTML = '';

  let faltas = 0;

  dados.forEach(item => {

    if(item.status == 'Falta') {
      faltas++;
    }

    tabela.innerHTML += `
      <tr>
        <td>${item.nome}</td>
        <td>${item.base}</td>
        <td>${item.turno}</td>
        <td>${item.status}</td>
        <td>${item.data}</td>
      </tr>
    `;

  });

  document.getElementById(
    'totalColab'
  ).innerText = dados.length;

  document.getElementById(
    'totalFaltas'
  ).innerText = faltas;

  document.getElementById(
    'percentual'
  ).innerText =
    ((faltas / dados.length) * 100)
    .toFixed(2) + '%';

}

carregarRelatorio();
