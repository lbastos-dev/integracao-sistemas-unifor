const request = require('supertest');
const app = require('../src/app');

describe('Endpoint Cidades por UF', () => {
  it('Deve retornar lista de cidades com sucesso para UF válida', async () => {
    // Passando o limite=3 para o teste rodar ainda mais rápido
    const res = await request(app).get('/api/v1/cidades/CE?limite=3');
    
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('uf', 'CE');
    expect(res.body).toHaveProperty('cidades');
    expect(Array.isArray(res.body.cidades)).toBe(true);
    expect(res.body.cidades.length).toBeLessThanOrEqual(3);
  });

  it('Deve retornar erro 400 para sigla de UF com tamanho inválido', async () => {
    const res = await request(app).get('/api/v1/cidades/C');
    
    expect(res.statusCode).toEqual(400);
    expect(res.body.erro).toBe(true);
    expect(res.body.codigo).toEqual('SIGLA_UF_INVALIDA');
  });

  it('Deve retornar erro 404 para estado (UF) inexistente', async () => {
    const res = await request(app).get('/api/v1/cidades/XX');
    
    expect(res.statusCode).toEqual(404);
    expect(res.body.erro).toBe(true);
    expect(res.body.codigo).toEqual('UF_NAO_ENCONTRADA');
  });
});