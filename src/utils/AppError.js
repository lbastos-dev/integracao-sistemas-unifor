class AppError extends Error {
  constructor(message, statusCode, codigo, campo_extra = null) {
    super(message);
    this.statusCode = statusCode;
    this.codigo = codigo;
    this.campo_extra = campo_extra;
  }
}

module.exports = AppError;