import { Router } from "express";
import categoriaRoutes from "./categoria.routes.js";
import produtoRoutes from "./produto.routes.js";
import clienteRoutes from "./cliente.routes.js";
import pedidoRoutes from "./pedido.routes.js";

const routes = Router();

routes.use('/categorias', categoriaRoutes);
routes.use('/produtos', produtoRoutes);
routes.use('/clientes', clienteRoutes);
routes.use('/pedidos', pedidoRoutes);

export default routes;