import mongoose, { Schema } from "mongoose";
import { usuarioSchema } from "./usuario.js";

// Definição do schema de Cliente
export const clienteSchema = new Schema({
    funcionario: usuarioSchema,
    nome: String,
    email: String,
    telefone: String,
    endereco: {
        rua: String,
        numero: String,
        bairro: String,
        cidade: String,
        estado: String,
        cep: String
    },
    dataCadastro: {
        type: Date,
        default: Date.now
    }
});

// Criação do modelo Cliente
export const Cliente = mongoose.model("Cliente", clienteSchema, "clientes");
