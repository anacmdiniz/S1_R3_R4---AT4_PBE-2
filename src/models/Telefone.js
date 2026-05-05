export class Telefone {
    #id
    #clienteId
    #telefone

    constructor( telefone,id, clienteId) {
        this.id = id;
        this.clienteId = clienteId;
        this.telefone = telefone;
    }

    // GETTERS E SETTERS
    get id() {
        return this.#id;
    }
    set id(value) {
        this.#validarId(value);
        this.#id = value;
    }

    get clienteId() {
        return this.#clienteId;
    }
    set clienteId(value) {
        
        this.#clienteId = value;
    }

    get telefone() {
        return this.#telefone;
    }
    set telefone(value) {
        this.#validarTelefone(value);
        this.#telefone = value;
    }

    // VALIDAÇÕES
    #validarId(value) {
        if (value != null && value <= 0) {
            throw new Error('ID inválido');
        }
    }

    #validarClienteId(value) {
        if (value || value <= 0) {
            throw new Error('id do cliente é obrigatório');
        }
    }

    #validarTelefone(value) {
        if (!value) {
            throw new Error('telefone é obrigatório');
        }

        const tel = value.replace(/\D/g, '');

        if (tel.length < 10 || tel.length > 11) {
            throw new Error('telefone deve ter 10 ou 11 dígitos');
        }
    }

    // FACTORY METHODS
    static criar(dados) {
        return new Telefone(
             dados.telefones,null
        );
    }

    static alterar(dados, id) {
        return new Telefone(
            dados.telefones, dados.telId
        );
    }
}