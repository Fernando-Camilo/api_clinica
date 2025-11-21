// CRUD para as postagens em MongoDB
import { Cliente } from "../modelos/cliente.js";

// C:  Create (Inclusão)
export async function criarCliente({funcionario, nome, email, telefone, endereco}) {
    const cliente = new Cliente({funcionario, nome, email, telefone, endereco});
    return cliente.save();
}

//R: Read (Consulta)
export async function listarClientes() {
    return await Cliente.find({});
}

// R: Read (Consulta Cliente pelo seu id)
export async function obterClientePorId(id) {
    return await Cliente.findById(id);    
}

//U: Update (Alteração)
export async function alterarCliente(clienteId, {nome, email, telefone, endereco }) {
    return await Cliente.findByIdAndUpdate({ _id : clienteId },
        { $set : { nome, email, telefone, endereco } },
        { new : true}
    );
}

// D: Delete (Exclusão)
export async function excluirCliente(clienteid) {
    return await Cliente.findByIdAndDelete({ _id : clienteid });
}
