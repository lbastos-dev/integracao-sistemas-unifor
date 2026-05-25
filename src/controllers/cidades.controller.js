const AppError = require('../utils/AppError');
const brasilApiService = require('../services/brasilApi.service');

const getCidadesPorUf = async (req, res, next) => {
  try {
    const { sigla_uf } = req.params;
    const limite = parseInt(req.query.limite) || 10;

    if (sigla_uf.length !== 2 || !/^[a-zA-Z]+$/.test(sigla_uf)) {
      throw new AppError(
        'A sigla do estado deve conter exatamente 2 letras',
        400,
        'SIGLA_UF_INVALIDA',
        { chave: 'sigla_uf_informada', valor: sigla_uf }
      );
    }

    if (limite < 1 || limite > 100) {
      throw new AppError(
        'O limite deve estar entre 1 e 100',
        400,
        'LIMITE_INVALIDO',
        { chave: 'limite_informado', valor: limite }
      );
    }

    const ufUpper = sigla_uf.toUpperCase();

    const municipios = await brasilApiService.buscarCidadesPorUf(ufUpper);

    const cidadesMapeadas = municipios
        .slice(0, limite)
        .map(mun => ({ nome: mun.nome }));

    res.status(200).json({
      uf: ufUpper,
      quantidade_retornada: cidadesMapeadas.length,
      cidades: cidadesMapeadas,
      consultado_em: new Date().toISOString()
    });

  } catch (error) {
    if (error.response && error.response.status === 404) {
      next(new AppError(
        'Estado com a sigla informada não foi encontrado',
        404,
        'UF_NAO_ENCONTRADA',
        { chave: 'sigla_uf_informada', valor: req.params.sigla_uf }
      ));
    } else {
      next(error);
    }
  }
};

module.exports = { getCidadesPorUf };