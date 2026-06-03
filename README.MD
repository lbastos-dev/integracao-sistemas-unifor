# API de Agregação de Dados Climáticos e Geográficos

Esta API REST foi desenvolvida como projeto acadêmico para realizar a integração dinâmica de serviços públicos (Brasil API). Ela fornece informações consolidadas sobre cidades brasileiras, agregando dados geográficos e meteorológicos de forma rápida, estruturada e resiliente.

## 🚀 Tecnologias Utilizadas

- **Node.js** com **Express.js** (Servidor Web)
- **Axios** (Integração com APIs externas - IBGE e CPTEC)
- **Jest** e **Supertest** (Testes automatizados)
- **Swagger UI** (Documentação interativa)
- **Docker** e **Docker Compose** (Conteinerização)
- **CORS** e **Dotenv** (Segurança e variáveis de ambiente)

##  Pré-requisitos

Para rodar o projeto, você precisará ter instalado na sua máquina:
- [Node.js](https://nodejs.org/en/) (Versão 18+ recomendada)
- [Docker](https://www.docker.com/) e Docker Compose (Opcional, para execução conteinerizada)

## ⚙️ Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto contendo as seguintes configurações:
```env
PORT=3000
TIMEOUT_APIS=5000
```

##  Instalação e Execução (Local)

1. Clone o repositório:
   ```bash
   git clone [https://github.com/lbastos-dev/integracao-sistemas-unifor.git](https://github.com/lbastos-dev/integracao-sistemas-unifor.git)
   cd integracao-sistemas-unifor
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Inicie o servidor em modo de desenvolvimento:
   ```bash
   npm run dev
   ```
   A API estará rodando em `http://localhost:3000`.

##  Execução via Docker

Para rodar a aplicação de forma isolada utilizando contêineres:

```bash
docker-compose up --build -d
```
A API ficará disponível automaticamente na porta mapeada (3000).

##  Testes Automatizados

O projeto conta com uma suíte de testes unitários e de integração utilizando Jest. Para executá-los, rode:
```bash
npm run test
```

##  Documentação Interativa (Swagger)

A documentação completa e testável de todos os endpoints está disponível via Swagger. Com o servidor rodando (local ou Docker), acesse no seu navegador:

 **`http://localhost:3000/api-docs`**

---

##  Exemplos de Endpoints

### 1. Health Check
`GET /api/v1/health`
Retorna a saúde da aplicação e valida a comunicação com os serviços externos.
```json
{
  "status": "healthy",
  "versao": "1.0.0",
  "timestamp": "2026-05-25T10:00:00.000Z"
}
```

### 2. Clima por Cidade
`GET /api/v1/clima/Fortaleza`
```json
{
  "nome": "Fortaleza",
  "estado": "CE",
  "clima": {
    "temperatura_min": 24,
    "temperatura_max": 32,
    "condicao": "Chuvas Isoladas",
    "unidades": {
      "temperatura": "°C"
    }
  },
  "consultado_em": "2026-05-25T10:00:00.000Z"
}
```

### 3. Cidades por Estado
`GET /api/v1/cidades/CE?limite=5`
Retorna uma lista de municípios de um determinado estado com suporte a limitação de resultados.
```json
{
  "uf": "CE",
  "quantidade_retornada": 5,
  "cidades": [
    { "nome": "Abaiara" },
    { "nome": "Acarape" },
    { "nome": "Acaraú" },
    { "nome": "Acopiara" },
    { "nome": "Aiuaba" }
  ],
  "consultado_em": "2026-05-25T10:00:00.000Z"
}
```