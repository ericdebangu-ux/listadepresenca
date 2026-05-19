const API = 'https://script.google.com/macros/s/AKfycbzhTV7TtMIPpoY_Nu5ocln48z-BsKhzwGnONUgwV5mdjpnIYRel2XICLV5qVGq20_U5/exec';

async function consultar() {

  const base = document.getElementById('base').value;
  const turno = document.getElementById('turno').value;

  const resposta = await fetch(
    `${API}?aba=colaboradores&base=${base}&turno=${turno}`
  );

  const dados = await resposta.json();

  const tabela = document.getElementById('tabela');

  tabela.innerHTML = '';

  dados.forEach(item => {

    tabela.innerHTML += `
      <tr>
        <td>${item.matricula}</td>
        <td>${item.nome}</td>
        <td>${item.base}</td>
        <td>${item.turno}</td>
        <td>${item.cargo}</td>
        <td>${item.status}</td>
      </tr>
    `;
  });

  atualizarDashboard(dados);
}
