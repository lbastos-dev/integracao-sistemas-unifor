const axios = require('axios');
require('dotenv').config();

const timeout = process.env.TIMEOUT_APIS || 5000;

const apiClient = axios.create({
  baseURL: 'https://brasilapi.com.br/api',
  timeout: parseInt(timeout)
});

const buscarCidadesPorUf = async (uf) => {
  const response = await apiClient.get(`/ibge/municipios/v1/${uf}?providers=dados-abertos-br,gov,wikipedia`);
  return response.data;
};

const buscarIdCidade = async (nomeCidade) => {
  const response = await apiClient.get(`/cptec/v1/cidade/${encodeURI(nomeCidade)}`);
  return response.data;
};

const buscarClimaPorIdCidade = async (idCidade) => {
  const response = await apiClient.get(`/cptec/v1/clima/previsao/${idCidade}`);
  return response.data;
};

module.exports = {
  buscarCidadesPorUf,
  buscarIdCidade,
  buscarClimaPorIdCidade
};