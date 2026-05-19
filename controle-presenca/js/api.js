const API = 'https://script.google.com/macros/s/AKfycbzhTV7TtMIPpoY_Nu5ocln48z-BsKhzwGnONUgwV5mdjpnIYRel2XICLV5qVGq20_U5/exec';

async function registrar() {

  const dados = {

    matricula:
      document.getElementById('matricula').value,

    nome:
      document.getElementById('nome').value,

    base:
      document.getElementById('base').value,

    turno:
      document.getElementById('turno').value,

    status:
      document.getElementById('status').value,

    observacao:
      document.getElementById('observacao').value

  };

  const resposta = await fetch(API, {

    method: 'POST',

    body: JSON.stringify(dados)

  });

  const resultado = await resposta.text();

  if(resultado == 'OK') {

    alert('Registro salvo com sucesso');

  }

}
