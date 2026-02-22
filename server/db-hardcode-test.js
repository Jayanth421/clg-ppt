const { Client } = require('pg');
// HARDCODED URL
const url = "postgresql://postgres:jayanth2005%40K@db.mhrkejroymytplmppjep.supabase.co:6543/postgres?pgbouncer=true";

console.log('Testing hardcoded URL...');
const client = new Client({ connectionString: url });

client.connect()
    .then(() => {
        console.log('Hardcoded URL SUCCESS!');
        process.exit(0);
    })
    .catch(err => {
        console.error('Hardcoded URL FAILED!');
        console.error(err.message);
        process.exit(1);
    });
