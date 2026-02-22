const { Client } = require('pg');
const dotenv = require('dotenv');
dotenv.config();

const url = process.env.DATABASE_URL;
console.log('URL Length:', url.length);
for (let i = 0; i < url.length; i++) {
    console.log(`Char ${i}: ${url[i]} (${url.charCodeAt(i)})`);
}

const client = new Client({
    connectionString: url,
});

client.connect()
    .then(() => {
        console.log('Successfully connected!');
        process.exit(0);
    })
    .catch(err => {
        console.error('Connection failed:', err.message);
        process.exit(1);
    });
