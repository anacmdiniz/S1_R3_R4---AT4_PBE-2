import { Router } from "express";
import produtoController from "../controllers/produtoController.js";
import uploadImage from "../middlewares/uploadImage.middleware.js";

const produtoRoutes = Router();


produtoRoutes.post('/', uploadImage, produtoController.inserir);
produtoRoutes.put('/:idProduto', uploadImage, produtoController.atualizar);
produtoRoutes.delete('/:idProduto', produtoController.excluir);
produtoRoutes.get('/', produtoController.selecionar);

export default produtoRoutes;