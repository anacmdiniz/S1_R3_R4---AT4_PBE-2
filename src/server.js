import 'dotenv/config';
import express from "express";
import routes from './routes/routes.js';

const app = express();

// json
app.use(express.json());

// rotas
app.use('/', routes);

// inicializa servidor
app.listen(process.env.SERVER_PORT, () => {
    console.log(`Servidor rodando em http://localhost:${process.env.SERVER_PORT}`);
});