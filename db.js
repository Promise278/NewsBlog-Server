const mysql = require('mysql2')


const pool = mysql.createPool({
    host: "localhost",
    user: "promise",
    password: "promotex",
    database: "Newsblog_db",
    connectionLimit: 10,
    connectTimeout: 5000,
})

module.exports = pool;