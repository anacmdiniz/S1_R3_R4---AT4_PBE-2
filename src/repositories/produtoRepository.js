import { connection } from "../configs/Database.js";

const produtoRepository = {
    criar: async (produto) => {
        const sql = `
            INSERT INTO produtos
            (Nome, Valor, Id, CaminhoImagem)
            VALUES (?, ?, ?, ?);
        `;

        const values = [
            produto.nome,
            produto.valor,
            produto.id, // Id da categoria
            produto.caminhoImagem
        ];

        const [rows] = await connection.execute(sql, values);
        return rows;
    },

    selecionar: async () => {
        const sql = 'SELECT * FROM produtos;';
        const [rows] = await connection.execute(sql);
        return rows;
    },

    editar: async (produto) => {
        const sql = `
            UPDATE produtos
            SET Nome = ?, Valor = ?, Id = ?, CaminhoImagem = ?
            WHERE IdProduto = ?;
        `;
        const values = [
            produto.nome,
            produto.valor,
            produto.id,
            produto.caminhoImagem,
            produto.idProduto
        ];

        const [rows] = await connection.execute(sql, values);
        return rows;
    },

    deletar: async (idProduto) => {
        const sql = 'DELETE FROM produtos WHERE IdProduto = ?;';
        const [rows] = await connection.execute(sql, [idProduto]);
        return rows;
    }
};

export default produtoRepository;