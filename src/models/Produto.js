export class Produto {
    #idProduto;
    #id; // representa o id da categoria
    #nome;
    #valor;
    #caminhoImagem;
    #dataCad;

    constructor(nome, valor, id, caminhoImagem, idProduto = null) {
        this.idProduto = idProduto;
        this.nome = nome;
        this.valor = valor;
        this.id = id; // fk da categoria
        this.caminhoImagem = caminhoImagem;
        this.#dataCad = new Date();
    }

    get idProduto() { return this.#idProduto; }
    set idProduto(value) { this.#idProduto = value; }

    get id() { return this.#id; }
    set id(value) {
        this.#validarId(value);
        this.#id = value;
    }

    get nome() { return this.#nome; }
    set nome(value) {
        this.#validarNome(value);
        this.#nome = value;
    }

    get valor() { return this.#valor; }
    set valor(value) {
        this.#validarValor(value);
        this.#valor = value;
    }

    get caminhoImagem() { return this.#caminhoImagem; }
    set caminhoImagem(value) {
        this.#validarPathImagem(value);
        this.#caminhoImagem = value;
    }

    get dataCad() { return this.#dataCad; }

    // VALIDAÇÕES
    #validarId(value) {
        if (!value || value <= 0) {
            throw new Error("id inválido");
        }
    }

    #validarNome(value) {
        if (!value || value.trim().length < 3) {
            throw new Error("Nome inválido");
        }
    }

    #validarValor(value) {
        if (!value || value <= 0) {
            throw new Error("valor inválido");
        }
    }

    #validarPathImagem(value) {
        if (!value) {
            throw new Error("imagem obrigatória");
        }
    }

    static criar(dados) {
        return new Produto(dados.nome, dados.valor, dados.id, dados.caminhoImagem
        );
    }

    static alterar(dados, idProduto) {
        return new Produto(dados.nome, dados.valor, dados.id, dados.caminhoImagem, idProduto
        );
    }
}