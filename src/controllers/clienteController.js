import { Cliente } from "../models/Cliente.js";
import { Telefone } from "../models/Telefone.js";
import { Endereco } from "../models/Endereco.js";
import clienteRepository from "../repositories/clienteRepository.js";
import axios from "axios";
import { limparNumero } from "../utils/limparNumero.js";
import { validarCPF } from "../utils/validarCpf.js";

const clienteController = {

    criar: async (req, res) => {
        try {
            let { nome, numero, telefones, complemento, cpf, cep } = req.body;

            const cepRegex = /^[0-9]{8}$/;
            telefones = limparNumero(telefones);
            cep = limparNumero(cep);
            cpf = limparNumero(cpf);

            if (!validarCPF(cpf))
                return res.status(400).json({ message: "CPF inválido" });

            if (!cepRegex.test(cep)) {
                return res.status(400).json({
                    message: 'verifique o cep informado'
                });
            }

            const respApi = await axios.get(`https://viacep.com.br/ws/${cep}/json/`);

            if (respApi.data.erro) {
                throw new Error('erro ao consultar o cep na API');
            }


            const logradouro = respApi.data.logradouro;
            const bairro = respApi.data.bairro;
            const cidade = respApi.data.localidade;
            const uf = respApi.data.uf;

            const cliente = Cliente.criar({ nome, cpf });
            const endereco = Endereco.criar({ logradouro, numero, complemento, bairro, cidade, uf, cep });
            const telefone = Telefone.criar({ telefones });
            const result = await clienteRepository.criar(cliente, endereco, telefone);

            return res.status(201).json({
                message: 'cliente criado com sucesso',
                cliente: result
            });

        } catch (error) {
            console.log(error);
            return res.status(500).json({
                message: 'ocorreu um erro no servidor',
                errorMessage: error.message
            });
        }
    },

    alterar: async (req, res) => {
        try {
            let clienteId = Number(req.params.id)

            console.log(clienteId);

            let endId = Number(req.query.endId)
            let telId = Number(req.query.telId)
            let { nome, numero, telefones, complemento, cpf, cep } = req.body;

            const cepRegex = /^[0-9]{8}$/;
            telefones = limparNumero(telefones);
            cep = limparNumero(cep);
            cpf = limparNumero(cpf);

            if (!validarCPF(cpf))
                return res.status(400).json({ message: "CPF inválido" });

            if (!cepRegex.test(cep)) {
                return res.status(400).json({
                    message: 'verifique o cep informado'
                });
            }

            const respApi = await axios.get(`https://viacep.com.br/ws/${cep}/json/`);

            if (respApi.data.erro) {
                throw new Error('erro ao consultar o cep na API');
            }


            const logradouro = respApi.data.logradouro;
            const bairro = respApi.data.bairro;
            const cidade = respApi.data.localidade;
            const uf = respApi.data.uf;

            const cliente = Cliente.alterar({ nome, cpf, clienteId });
            const endereco = Endereco.alterar({ logradouro, numero, complemento, bairro, cidade, uf, cep, endId });
            const telefone = Telefone.alterar({ telefones, telId });
            const result = await clienteRepository.atualizar(cliente, endereco, telefone);

            return res.status(201).json({
                message: 'cliente alterado com sucesso',
                cliente: result
            });

        } catch (error) {
            console.log(error);
            return res.status(500).json({
                message: 'ocorreu um erro no servidor',
                errorMessage: error.message
            });
        }

    },

    selecionar: async (req, res) => {
        try {
            const result = await clienteRepository.selecionar();
            res.json(result)
        } catch (error) {
            res.status(500).json({ error: error.message });
        }

    },
    deletar: async (req, res) => {
        try {
            const id = req.params.id
            const result = await clienteRepository.deletar(id);
            res.json(result)
        } catch (error) {
            res.status(500).json({ error: error.message });
        }

    }

}
export default clienteController