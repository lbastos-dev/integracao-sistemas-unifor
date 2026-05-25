module.exports = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  
  const errorResponse = {
    erro: true,
    codigo: err.codigo || 'ERRO_INTERNO_SERVIDOR',
    mensagem: err.message || 'Ocorreu um erro inesperado no servidor.'
  };

  if (err.campo_extra) {
    errorResponse[err.campo_extra.chave] = err.campo_extra.valor;
  }

  // Tratamento específico para erros do Axios (APIs externas)
  if (err.isAxiosError) {
    errorResponse.codigo = 'SERVICO_EXTERNO_INDISPONIVEL';
    errorResponse.mensagem = 'Não foi possível obter dados do serviço externo. Tente novamente em alguns instantes';
    errorResponse.servico = err.config?.url?.includes('ibge') ? 'IBGE' : 'CPTEC';
    return res.status(503).json(errorResponse);
  }

  res.status(statusCode).json(errorResponse);
};