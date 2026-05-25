const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const fs = require('fs');
const path = require('path');

const routes = require('./routes');
const errorHandler = require('./middlewares/errorHandler');
const notFound = require('./middlewares/notFound');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Configuração do Swagger
const swaggerDocumentPath = path.join(__dirname, '../docs/swagger.json');
if (fs.existsSync(swaggerDocumentPath)) {
  const swaggerDocument = JSON.parse(fs.readFileSync(swaggerDocumentPath, 'utf8'));
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
} else {
  console.warn('Aviso: Arquivo swagger.json não encontrado em docs/. Documentação desativada.');
}

// Rotas da API
app.use('/api/v1', routes);

// Tratamento de rotas inexistentes (404)
app.use(notFound);

// Middleware global de tratamento de erros
app.use(errorHandler);

module.exports = app;