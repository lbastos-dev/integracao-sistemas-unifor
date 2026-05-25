const express = require('express');
const { check } = require('../controllers/health.controller');
const { getClima } = require('../controllers/clima.controller');
const { getCidadesPorUf } = require('../controllers/cidades.controller');

const router = express.Router();

router.get('/health', check);
router.get('/clima/:nome_cidade', getClima);
router.get('/cidades/:sigla_uf', getCidadesPorUf);

module.exports = router;