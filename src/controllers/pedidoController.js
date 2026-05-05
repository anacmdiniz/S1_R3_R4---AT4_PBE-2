import { statusPedido } from "../enums/statusPedido.js";
import { ItensPedido } from "../models/ItensPedido.js";
import { Pedido } from "../models/Pedido.js";
import pedidoRepository from "../repositories/pedidoRepository.js";

const pedidoController = {

    // pedidos

    criar: async (req, res) => {
        try {
            const { clienteId, itens } = req.body;

            const itensPedido = itens.map(item =>
                ItensPedido.criar({
                    produtoId: item.produtoId,
                    quantidade: item.quantidade,
                    valorItem: item.valorItem
                })
            );

            const subTotal = ItensPedido.calcularSubTotalItens(itensPedido);

            const pedido = Pedido.criar({
                clienteId,
                subTotal,
                status: statusPedido.ABERTO
            });

            const result = await pedidoRepository.criar(pedido, itensPedido);
            return res.status(201).json(result);

        } catch (error) {
            console.log(error);
            return res.status(500).json({
                message: "Ocorreu um erro no servidor",
                errorMessage: error.message
            });
        }
    },

    //pedidos
    selecionar: async (req, res) => {
        try {
            const result = await pedidoRepository.selecionar();
            return res.status(200).json(result);
        } catch (error) {
            console.log(error);
            return res.status(500).json({
                message: "Ocorreu um erro no servidor",
                errorMessage: error.message
            });
        }
    },

    // atualizar status
    // - pega pedidoId da URL e status do body
    // - valida se o status é permitido
    // - atualiza no banco
    // - retorna sucesso ou erro

    atualizarStatus: async (req, res) => {
        try {
            const pedidoId = Number(req.params.pedidoId);
            const { status } = req.body;

            const statusValidos = Object.values(statusPedido);//pega todos os valores possíveis do status ("Aberto", "Pendente", "Finalizado"), transforma os valores de um objeto em um array para poder manipular ou checar facilmente
            if (!statusValidos.includes(status)) {
                return res.status(400).json({
                    message: `Status inválido. Valores aceitos: ${statusValidos.join(', ')}` //transforma todos os elementos do array em uma única string
                });
            }

            const result = await pedidoRepository.atualizarStatus(pedidoId, status);

            if (result.affectedRows === 0) {
                return res.status(404).json({ message: "Pedido não encontrado" });
            }

            return res.status(200).json({
                message: "Status do pedido atualizado com sucesso",
                novoStatus: status
            });

        } catch (error) {
            console.log(error);
            return res.status(500).json({
                message: "Ocorreu um erro no servidor",
                errorMessage: error.message
            });
        }
    },

    //  itens do pedido
    // - pega pedidoId da URL e dados do body
    // - valida/cria item via model
    // - insere no banco
    // - recalcula subtotal
    // - retorna novo subtotal

    adicionarItem: async (req, res) => {
        try {
            const pedidoId = Number(req.params.pedidoId);
            const { produtoId, quantidade, valorItem } = req.body;

            // valida via model
            const item = ItensPedido.criarComPedido(
                { produtoId, quantidade, valorItem, pedidoId },
                null
            );

            const result = await pedidoRepository.adicionarItem({
                pedidoId,
                produtoId: item.produtoId,
                quantidade: item.quantidade,
                valorItem: item.valorItem
            });

            return res.status(201).json({
                message: "Item adicionado ao pedido com sucesso",
                novoSubTotal: result.novoSubTotal,
                result: result.rowsItem
            });

        } catch (error) {
            console.log(error);
            return res.status(500).json({
                message: "Ocorreu um erro no servidor",
                errorMessage: error.message
            });
        }
    },

    //editar a quantidade de item que há no pedido
    // - pega pedidoId e itemId da URL
    // - valida quantidade
    // - atualiza no banco
    // - recalcula subtotal
    // - erro 404 se item não existir


    editarItem: async (req, res) => {
        try {
            const pedidoId = Number(req.params.pedidoId);
            const itemId = Number(req.params.itemId);
            const { quantidade } = req.body;

            if (!quantidade || quantidade <= 0) {
                return res.status(400).json({ message: "Informe uma quantidade válida (> 0)" });
            }

            const result = await pedidoRepository.editarItem(itemId, pedidoId, quantidade);

            return res.status(200).json({
                message: "Item atualizado com sucesso",
                novoSubTotal: result.novoSubTotal
            });

        } catch (error) {
            console.log(error);
            const status = error.message.includes('não encontrado') ? 404 : 500;
            return res.status(status).json({
                message: error.message.includes('não encontrado')
                    ? error.message
                    : "Ocorreu um erro no servidor",
                errorMessage: error.message
            });
        }
    },

    //excluir item no pedido
    // - pega pedidoId e itemId da URL
    // - remove item do banco
    // - recalcula subtotal
    // - erro 404 se não encontrar item
    excluirItem: async (req, res) => {
        try {
            const pedidoId = Number(req.params.pedidoId);
            const itemId = Number(req.params.itemId);

            const result = await pedidoRepository.excluirItem(itemId, pedidoId);

            return res.status(200).json({
                message: "Item excluído com sucesso",
                novoSubTotal: result.novoSubTotal
            });

        } catch (error) {
            console.log(error);
            const status = error.message.includes('não encontrado') ? 404 : 500; //verificar se um valor existe dentro do array
            return res.status(status).json({
                message: error.message.includes('não encontrado')
                    ? error.message
                    : "Ocorreu um erro no servidor",
                errorMessage: error.message
            });
        }
    }
};

export default pedidoController;