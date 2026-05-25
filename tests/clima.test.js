const request = require('supertest');
const app = require('../src/app');

describe('Endpoint Clima', () => {
  it('Deve retornar dados climáticos com sucesso para cidade válida', async () => {
    const res = await request(app).get('/api/v1/clima/Fortaleza');
    
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('nome');
    expect(res.body).toHaveProperty('estado');
    expect(res.body).toHaveProperty('clima');
    expect(res.body.clima).toHaveProperty('temperatura_min');
    expect(res.body.clima).toHaveProperty('condicao');
  });

  it('Deve retornar erro 404 para cidade inexistente', async () => {
    const res = await request(app).get('/api/v1/clima/CidadeInexistenteXYZ');
    
    expect(res.statusCode).toEqual(404);
    expect(res.body.erro).toBe(true);
    expect(res.body.codigo).toEqual('CIDADE_NAO_ENCONTRADA');
    expect(res.body.nome_informado).toEqual('CidadeInexistenteXYZ');
  });

  it('Deve retornar erro 400 para nome com menos de 2 caracteres', async () => {
    const res = await request(app).get('/api/v1/clima/X');
    
    expect(res.statusCode).toEqual(400);
    expect(res.body.erro).toBe(true);
    expect(res.body.codigo).toEqual('NOME_INVALIDO');
  });
});