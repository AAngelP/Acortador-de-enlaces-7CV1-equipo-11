'use strict';

const mysql = require('mysql2/promise');
const { env, envInt, envBool } = require('./config');

// Cada servicio se conecta con SU usuario y SU base de datos
// (database-per-service + menor privilegio).
function createPool() {
  return mysql.createPool({
    host: env('DB_HOST', 'localhost'),
    port: envInt('DB_PORT', 3306),
    database: env('DB_NAME'),
    user: env('DB_USER'),
    password: env('DB_PASSWORD'),
    waitForConnections: true,
    connectionLimit: envInt('DB_POOL_SIZE', 10),
    enableKeepAlive: true,
    timezone: 'Z', // todas las fechas se guardan y leen en UTC
    dateStrings: false,
    // Solo se activa si usan una base administrada (p. ej. Azure Database for MySQL)
    ssl: envBool('DB_SSL', false) ? { rejectUnauthorized: true } : undefined,
  });
}

async function pingDb(pool) {
  await pool.query('SELECT 1');
}

module.exports = { createPool, pingDb };
