import { Router } from "express";
import pedidoController from "../controllers/pedidoController.js";

const pedidoRouter = Router();

// rotas de Pedidos 
pedidoRouter.get("/", pedidoController.selecionar);//listar os pedidos
pedidoRouter.post("/", pedidoController.criar);//criar pedido
pedidoRouter.put("/:pedidoId/status", pedidoController.atualizarStatus);//atualizar os status do pedido

// rotas de itens do pedido 
pedidoRouter.post("/:pedidoId/itens", pedidoController.adicionarItem);//adicionar um item
pedidoRouter.put("/:pedidoId/itens/:itemId", pedidoController.editarItem);//editar a quantidade de itens que há no pedido
pedidoRouter.delete("/:pedidoId/itens/:itemId", pedidoController.excluirItem);//excluir um item do pedido

export default pedidoRouter;