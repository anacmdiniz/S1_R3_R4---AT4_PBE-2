import { Produto } from "../models/Produto.js";
import produtoRepository from "../repositories/produtoRepository.js";

const produtoController = {
    inserir: async (req, res) => {
        try {
            const { nome, valor, id } = req.body;

            if (!req.file) {
                return res.status(400).json({ message: "É necessário enviar a imagem do produto." });
            }

            const produto = {
                nome,
                valor,
                id, // id da categoria
                caminhoImagem: req.file.path
            };

            const result = await produtoRepository.criar(produto);
            res.status(201).json({ message: "Produto criado com sucesso", result });

        } catch (error) {
            console.log(error);
            res.status(500).json({ message: "Ocorreu um erro no servidor", errorMessage: error.message });
        }
    },

    atualizar: async (req, res) => {
        try {
            const idProduto = req.params.id;
            const { nome, valor, id } = req.body;
            const caminhoImagem = req.file ? req.file.path : undefined;

            const produto = Produto.alterar({
                id,
                nome,
                valor,
                caminhoImagem
            }, idProduto);

            const result = await produtoRepository.editar(produto);

            res.status(200).json({ message: "Produto atualizado com sucesso", result });
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: "Ocorreu um erro no servidor", errorMessage: error.message });
        }
    },

    excluir: async (req, res) => {
        try {
            const idProduto = req.params.idProduto;
            const result = await produtoRepository.deletar(idProduto);
            res.status(200).json({ message: "Produto deletado com sucesso", result });
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: "Ocorreu um erro no servidor", errorMessage: error.message });
        }
    },

    selecionar: async (req, res) => {
        try {
            const result = await produtoRepository.selecionar();
            res.status(200).json(result);
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: "Ocorreu um erro no servidor", errorMessage: error.message });
        }
    },
    
};

export default produtoController;