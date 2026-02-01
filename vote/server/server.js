import http from 'http';
import RequestController from './controllers/requestController.js';
import IOController from './controllers/ioController.js';

const server = http.createServer((req, res) => new RequestController(req,res).handleRequest());

const ioController = new IOController(server);

const PORT = 8080;
server.listen(PORT, () => {
    console.log(`Serveur en écoute sur http://localhost:${PORT}`);
});