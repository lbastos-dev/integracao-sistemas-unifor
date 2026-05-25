const AppError = require('../utils/AppError');
const brasilApiService = require('../services/brasilApi.service');
const mapearCondicao = require('../utils/climaMapper');

const getClima = async (req, res, next) => {
  try {
    const { nome_cidade } = req.params;

    if (nome_cidade.length < 2) {
      throw new AppError(
        'O nome da cidade deve conter pelo menos 2 caracteres',
        400,
        'NOME_INVALIDO',
        { chave: 'nome_informado', valor: nome_cidade }
      );
    }

    // 1. Busca a cidade para obter o ID no CPTEC
    const cidades = await brasilApiService.buscarIdCidade(nome_cidade);
    
    if (!cidades || cidades.length === 0) {
      throw new AppError(
        'Nenhuma cidade encontrada com o nome informado',
        404,
        'CIDADE_NAO_ENCONTRADA',
        { chave: 'nome_informado', valor: nome_cidade }
      );
    }

    // Assumimos a primeira cidade encontrada como a correspondência exata
    const cidadeEncontrada = cidades[0];

    // 2. Busca a previsão do clima usando o ID
    const dadosClima = await brasilApiService.buscarClimaPorIdCidade(cidadeEncontrada.id);
    const previsaoHoje = dadosClima.clima[0]; // Pega a previsão do dia atual

    // 3. Formata a resposta
    const resposta = {
      nome: cidadeEncontrada.nome,
      estado: cidadeEncontrada.estado,
      clima: {
        temperatura_min: previsaoHoje.min,
        temperatura_max: previsaoHoje.max,
        condicao: mapearCondicao(previsaoHoje.condicao),
        unidades: {
          temperatura: "°C"
        }
      },
      consultado_em: new Date().toISOString()
    };

    res.status(200).json(resposta);
  } catch (error) {
    if (error.response && error.response.status === 404) {
       next(new AppError(
        'Nenhuma cidade encontrada com o nome informado',
        404,
        'CIDADE_NAO_ENCONTRADA',
        { chave: 'nome_informado', valor: req.params.nome_cidade }
      ));
    } else {
       next(error);
    }
  }
};

module.exports = { getClima };