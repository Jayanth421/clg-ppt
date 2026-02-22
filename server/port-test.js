const net = require('net');

const host = 'mhrkejroymytplmppjep.supabase.co';
const port = 6543;

console.log(`Checking if ${host}:${port} is reachable...`);

const socket = new net.Socket();
socket.setTimeout(5000);

socket.on('connect', () => {
    console.log('SUCCESS: Port 6543 is open on ' + host);
    socket.destroy();
    process.exit(0);
});

socket.on('timeout', () => {
    console.log('FAILURE: Connection timed out.');
    socket.destroy();
    process.exit(1);
});

socket.on('error', (err) => {
    console.log('FAILURE: ' + err.message);
    process.exit(1);
});

socket.connect(port, host);
