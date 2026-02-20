const http = require('http');
const userRoutes = require('./routes/userRoute');
const walletRoutes = require('./routes/walletRoute'); // ajouter la gestion des portefeuilles

const server = http.createServer((req, res) => {
    // Route pour les utilisateurs
    if (userRoutes(req, res) !== null) return;

    // Route pour les portefeuilles
    if (walletRoutes(req, res) !== null) return;

    // 404 si aucune route ne correspond
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Route not found" }));
});

server.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
