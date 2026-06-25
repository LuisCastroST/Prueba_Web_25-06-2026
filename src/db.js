const mysql = require('mysql2');

const pool = mysql.createPool
({
    user: 'root',
    password: '',
    host: 'localhost',
    database: 'gestion_formulario'
})

module.exports = pool.promise();

