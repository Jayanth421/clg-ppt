const { Client } = require('pg');
const dotenv = require('dotenv');
dotenv.config();

let url = process.env.DATABASE_URL;
if (url) {
    url = url.trim();
    // Remove quotes if they exist
    if (url.startsWith('"') && url.endsWith('"')) {
        url = url.substring(1, url.length - 1);
    }
}

console.log('Testing connection to:', url.replace(/:[^:]+@/, ':****@'));

const client = new Client({
    connectionString: url,
    connectionTimeoutMillis: 5000,
});

client.connect()
    .then(() => {
        console.log('SUCCESS: Connection established!');
        process.exit(0);
    })
    .catch(err => {
        console.error('FAILURE: Connection failed!');
        console.error('Error:', err.message);
        if (err.message.includes('ENOTFOUND')) {
            console.log('TIP: The hostname could not be resolved. This is likely an IPv6/IPv4 network issue.');
        }
        process.exit(1);
    });
