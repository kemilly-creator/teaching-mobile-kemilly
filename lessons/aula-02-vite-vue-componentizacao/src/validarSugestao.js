export function validarSugestao(titulo, descricao) {
  const dados = { titulo: titulo.trim(), descricao: descricao.trim() }
  const erros = {
    titulo: !dados.titulo ? 'Informe o título.' : dados.titulo.length < 5 || dados.titulo.length > 60 ? 'O título deve ter de 5 a 60 caracteres.' : '',
    descricao: !dados.descricao ? 'Informe a descrição.' : dados.descricao.length < 15 || dados.descricao.length > 300 ? 'A descrição deve ter de 15 a 300 caracteres.' : ''
  }
  return { dados, erros, valido: !erros.titulo && !erros.descricao }
}
