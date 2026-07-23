function normalizarIdLugar(idLugar) {
  if (idLugar === null || idLugar === undefined || idLugar === '') {
    return null;
  }

  if (typeof idLugar === 'number') {
    return idLugar;
  }

  const texto = String(idLugar).trim();
  const coincidencia = texto.match(/^GFA-DEST-(\d+)$/i);

  if (coincidencia) {
    return Number(coincidencia[1]);
  }

  const numero = Number(texto);
  return Number.isNaN(numero) ? texto : numero;
}

module.exports = { normalizarIdLugar };
