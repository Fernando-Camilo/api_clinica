import { conectarBanco } from "./bd/conexao.js";
import { Usuario } from "./modelos/usuario.js";
import { Cliente } from "./modelos/cliente.js";

async function testar() {
    await conectarBanco();

    const novoUsuario = new Usuario({
        funcao: "recepcionista",
        username: "Camila",
        email: "camila@me.com",
        senha: "1234",
        nome: "Camila joana da Cruz"
    });

    const usuario = await novoUsuario.save();

    const novoCliente = new Cliente({
        funcionario: usuario,
        nome: "Fernando Reis!",
        email: "reis@gamil",
        telefone: "14999999999",
        endreco: "Rua Tapajós, 300"
    });

    const cliente = await novoCliente.save();

    const usuarios = await Usuario.find();
    console.log(usuarios);

    const clientes = await Cliente.find();
    console.log(clientes);
}

testar();