function doGet(e) {

  const aba = e.parameter.aba;
  const base = e.parameter.base;
  const turno = e.parameter.turno;

  const ss = SpreadsheetApp.getActiveSpreadsheet();

  if (aba == 'colaboradores') {

    const sheet = ss.getSheetByName('COLABORADORES');
    const dados = sheet.getDataRange().getValues();

    let resultado = [];

    for (let i = 1; i < dados.length; i++) {

      if (
        dados[i][2] == base &&
        dados[i][3] == turno
      ) {

        resultado.push({
          matricula: dados[i][0],
          nome: dados[i][1],
          base: dados[i][2],
          turno: dados[i][3],
          cargo: dados[i][4],
          lider: dados[i][5],
          status: dados[i][6]
        });
      }
    }

    return ContentService
      .createTextOutput(JSON.stringify(resultado))
      .setMimeType(ContentService.MimeType.JSON);
  }

  if (aba == 'presenca') {

    const sheet = ss.getSheetByName('PRESENCA');
    const dados = sheet.getDataRange().getValues();

    let resultado = [];

    for (let i = 1; i < dados.length; i++) {

      resultado.push({
        data: dados[i][0],
        matricula: dados[i][1],
        nome: dados[i][2],
        base: dados[i][3],
        turno: dados[i][4],
        status: dados[i][5],
        observacao: dados[i][6]
      });

    }

    return ContentService
      .createTextOutput(JSON.stringify(resultado))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doPost(e) {

  const dados = JSON.parse(e.postData.contents);

  const sheet = SpreadsheetApp
    .getActiveSpreadsheet()
    .getSheetByName('PRESENCA');

  sheet.appendRow([
    new Date(),
    dados.matricula,
    dados.nome,
    dados.base,
    dados.turno,
    dados.status,
    dados.observacao
  ]);

  return ContentService
    .createTextOutput('OK');
}
