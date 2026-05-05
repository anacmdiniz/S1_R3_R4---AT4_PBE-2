import mysql from 'mysql2/promise';
import 'dotenv/config';

// Design Pattern: Singleton => permite a criação de apenas uma instância da classe
class Database {
    // a classe ja verifica se tem uma instância criada, se ja existe ela retorna o que existe
    //privado, para nao ter acesso indevido. só vai ser visivel dentro da chave/ encapsulamento
    static #instance = null;
    #pool = null;

    #createPool() {
        this.#pool = mysql.createPool({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_DATABASE,
            port: process.env.DB_PORT,
            waitForConnections: true,
            connectionLimit: 100,
            queueLimit: 0
        })
    }

    static getInstance(){//metodo que permite que apenas uma instancia seja criada. se nao existir ele cria, se ja existir ele só retorna o que existe
        if(!Database.#instance){//crio a instancia e atraves dela consigo ter acesso aos métodos da classe
            Database.#instance = new Database();
            Database.#instance.#createPool();
        }
        return Database.#instance;
    }

    getPool(){//só vai retornar o pool de conexoes
        return this.#pool;
    }
}
export const connection = Database.getInstance().getPool();