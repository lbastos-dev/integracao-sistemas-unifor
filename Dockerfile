# 1. Usa uma imagem oficial do Node.js (Alpine é muito mais leve e focada em segurança)
FROM node:20-alpine

# 2. Define o diretório de trabalho dentro do container
WORKDIR /usr/src/app

# 3. Copia apenas os arquivos de dependências primeiro (isso otimiza o cache do Docker)
COPY package*.json ./

# 4. Instala apenas as dependências de produção (ignora o Jest/Nodemon aqui)
RUN npm install --omit=dev

# 5. Copia o restante do código da aplicação (src, docs, etc)
COPY . .

# 6. Informa qual porta o container vai expor
EXPOSE 3000

# 7. Comando padrão para iniciar a aplicação quando o container subir
CMD ["npm", "start"]