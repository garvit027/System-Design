const http = require('http');

const server = http.createServer((req, res) => {
    const url = req.url;

    if (url === '/') {
        res.end('Welcome to the Home Page ');
    } 
    else if (url === '/about') {
        res.end('This is the About Page ');
    } 
});

server.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});
