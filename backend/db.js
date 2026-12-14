postgres = require('postgres').default;
require('dotenv').config();
console.log(postgres);

const sql = postgres({
        host: process.env.DB_HOST,            // Postgres ip address[s] or domain name[s]
        port: Number(process.env.DB_PORT),          // Postgres server port[s]
        database: process.env.DB_NAME,            // Name of database to connect to
        username:  process.env.DB_USER,            // Username of database user
        password: process.env.DB_PASSWORD,            // Password of database user
});
module.exports = sql ;
