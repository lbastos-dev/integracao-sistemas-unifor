module.exports = (req, res, next) => {
  res.status(404).json({
    erro: true,
    codigo: 'ROTA_NAO_ENCONTRADA',
    mensagem: 'A rota solicitada não existe nesta API'
  });
};