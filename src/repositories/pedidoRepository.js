import { connection } from "../configs/Database.js";

const pedidoRepository = {

    // pedidos

    criar: async (pedido, itens) => {
        const conn = await connection.getConnection();
        try {
            await conn.beginTransaction();

            const sqlPedido = 'INSERT INTO pedidos (ClienteId, SubTotal, Status) VALUES (?, ?, ?);';
            const valuesPedido = [pedido.clienteId, pedido.subTotal, pedido.status];
            const [rowsPedido] = await conn.execute(sqlPedido, valuesPedido);

            for (const item of itens) {
                const sqlItens = 'INSERT INTO itens_pedidos (PedidoId, ProdutoId, Quantidade, ValorItem) VALUES (?, ?, ?, ?);';
                const valuesItens = [rowsPedido.insertId, item.produtoId, item.quantidade, item.valorItem];
                await conn.execute(sqlItens, valuesItens);
            }

            await conn.commit();
            return { rowsPedido };
        } catch (error) {
            await conn.rollback();
            throw error;
        } finally {
            conn.release();
        }
    },

    //atualiza apenas o status do pedido.
    atualizarStatus: async (pedidoId, novoStatus) => {
        const sql = 'UPDATE pedidos SET Status = ? WHERE Id = ?;';
        const [rows] = await connection.execute(sql, [novoStatus, pedidoId]);
        return rows;
    },

    selecionar: async () => {
        const sql = `
            SELECT 
                p.Id  AS pedidoId, p.ClienteId, p.SubTotal, p.Status,ip.Id   AS itemId, ip.ProdutoId, ip.Quantidade, ip.ValorItem
            FROM pedidos p
            LEFT JOIN itens_pedidos ip ON p.Id = ip.PedidoId
            ORDER BY p.Id;
        `;
        const [rows] = await connection.execute(sql);
        return rows;
    },

    //  itens do pedido

    /*adiciona um novo item a um pedido existente e
     recalcula o subtotal utilizando sum
     */
    adicionarItem: async (item) => {
        const conn = await connection.getConnection();
        try {
            await conn.beginTransaction();

            // coloca o novo item
            const sqlInsert = `
                INSERT INTO itens_pedidos (PedidoId, ProdutoId, Quantidade, ValorItem)
                VALUES (?, ?, ?, ?);
            `;
            const [rowsItem] = await conn.execute(sqlInsert, [
                item.pedidoId,
                item.produtoId,
                item.quantidade,
                item.valorItem
            ]);

            // recalcula o subtotal somando todos os itens do pedido
            // o sum soma valores de várias linhas.


            const [rowsSubTotal] = await conn.execute(
                'SELECT SUM(Quantidade * ValorItem) AS total FROM itens_pedidos WHERE PedidoId = ?;', [item.pedidoId]// no caso, ele soma (Quantidade * ValorItem) de todos os itens do pedido,
                // retornando o total do pedido.
            );
            const novoSubTotal = rowsSubTotal[0].total || 0;// ex: (2 * 10) + (1 * 20) = 40
            // se não houver itens, o resultado é null, por isso usar || 0 no js.

            // atualiza o subtotal no pedido
            await conn.execute(
                'UPDATE pedidos SET SubTotal = ? WHERE Id = ?;',
                [novoSubTotal, item.pedidoId]
            );

            await conn.commit();
            return { rowsItem, novoSubTotal };
        } catch (error) {
            await conn.rollback();
            throw error;
        } finally {
            conn.release();
        }
    },


    // atualiza a quantidade de um item específico de um pedido
    // depois recalcula o subtotal do pedido somando todos os itens

    editarItem: async (itemId, pedidoId, quantidade) => {
        const conn = await connection.getConnection();
        try {
            await conn.beginTransaction();

            // atualiza a quantidade do item no banco
            const [rowsUpdate] = await conn.execute(
                'UPDATE itens_pedidos SET Quantidade = ? WHERE Id = ? AND PedidoId = ?;',
                [quantidade, itemId, pedidoId]
            );

            // se nenhum registro foi alterado, o item não existe nesse pedido
            if (rowsUpdate.affectedRows === 0) {
                throw new Error('Item não encontrado para este pedido');
            }

            // recalcula o subtotal do pedido somando todos os itens
            const [rowsSubTotal] = await conn.execute(
                'SELECT SUM(Quantidade * ValorItem) AS total FROM itens_pedidos WHERE PedidoId = ?;',
                [pedidoId]
            );

            // se não houver itens, o resultado do su  é null, então usa 0
            const novoSubTotal = rowsSubTotal[0].total || 0;

            // atualiza o subtotal na tabela pedios
            await conn.execute(
                'UPDATE pedidos SET SubTotal = ? WHERE Id = ?;',
                [novoSubTotal, pedidoId]
            );

            await conn.commit();
            return { rowsUpdate, novoSubTotal };

        } catch (error) {
            await conn.rollback();
            throw error;
        } finally {
            conn.release();
        }
    },

    
    // remove um item de um pedido
    // depois recalcula o subtotal do pedido somando os itens restantes

    excluirItem: async (itemId, pedidoId) => {
        const conn = await connection.getConnection();
        try {
            await conn.beginTransaction();

            // remove o item do pedido
            const [rowsDelete] = await conn.execute(
                'DELETE FROM itens_pedidos WHERE Id = ? AND PedidoId = ?;',
                [itemId, pedidoId]
            );

            // se não encontrou o item, lança erro
            if (rowsDelete.affectedRows === 0) {
                throw new Error('Item não encontrado para este pedido');
            }

            // rcalcula o subtotal do pedido
            const [rowsSubTotal] = await conn.execute(
                'SELECT SUM(Quantidade * ValorItem) AS total FROM itens_pedidos WHERE PedidoId = ?;',
                [pedidoId]
            );

            // se não houver itens, sum retorna null, então vira 0
            const novoSubTotal = rowsSubTotal[0].total || 0;

            // atualiza o subtotal do pedido
            await conn.execute(
                'UPDATE pedidos SET SubTotal = ? WHERE Id = ?;',
                [novoSubTotal, pedidoId]
            );

            await conn.commit();
            return { rowsDelete, novoSubTotal };

        } catch (error) {
            await conn.rollback();
            throw error;
        } finally {
            conn.release();
        }
    }
};

export default pedidoRepository;