const sql = require('./db.js');

async function testConnection() {
        try {
                const result = await sql`SELECT NOW()`;

                console.log('Database connected successfully!');
                console.log(result);

        } catch (error) {
                console.error('Database connection failed:', error);
        } finally {
                await sql.end();
        }
}

testConnection();