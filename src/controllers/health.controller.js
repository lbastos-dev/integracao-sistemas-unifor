const { buscarCidadesPorUf } = require('../services/brasilApi.service');

const check = async (req, res, next) => {
  try {
    // Ping em serviço externo para validar dependência
    await buscarCidadesPorUf('CE');
    
    res.status(200).json({
      status: "healthy",
      versao: "1.0.0",
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(200).json({
      status: "degraded",
      versao: "1.0.0",
      timestamp: new Date().toISOString(),
      motivo: "Serviço externo indisponível"
    });
  }
};

module.exports = { check };