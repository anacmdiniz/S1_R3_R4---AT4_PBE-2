export class Cliente {
    #id
    #nome
    #cpf
    #dataCad

    constructor(nome, cpf, id) {
        this.id = id;       // usa o setter, que chama a validação
        this.nome = nome;
        this.cpf = cpf;
    }

    // GETTERS E SETTERS
    get id() {
        return this.#id;
    }
    set id(value) {
        this.#validarId(value);
        this.#id = value;
    }

    get nome() {
        return this.#nome;
    }
    set nome(value) {
        this.#validarNome(value);
        this.#nome = value;
    }

    get cpf() {
        return this.#cpf;
    }
    set cpf(value) {
        this.#validarCpf(value);
        this.#cpf = value;
    }


    // MÉTODOS PRIVADOS DE VALIDAÇÃO
    #validarId(value) {
        if (value != null && value <= 0) {
            throw new Error('Verifique o id informado');
        }
    }

    #validarNome(value) {
        if (!value || value.trim().length < 3 || value.trim().length > 45) {
            throw new Error('O campo nome é obrigatório e deve ter entre 3 e 45 caracteres');
        }
    }

    #validarCpf(value) {
        if (!value) {
            throw new Error('CPF é obrigatório');
        }
    }
    

    // FACTORY METHODS
    static criar(dados) {
        return new Cliente(dados.nome, dados.cpf, null);
    }

    static alterar(dados) {
        return new Cliente(dados.nome, dados.cpf, dados.clienteId);
    }
}