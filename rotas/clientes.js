//Rota/endpint / api/clientes

import { criarCliente, listarClientes, alterarCliente, excluirCliente, obterClientePorId } from "../servicos/clientes.js";

export function rotasClientes(app) {
    //Get
    app.get("/api/clientes", async (req, res) => {
        return res.json(await listarClientes());
    });

    //Get por Id
    app.get("/api/clientes/:id", async (req, res) => {
        return res.json(await obterClientePorId(req.params.id));
    });

    // POST
    app.post("/api/clientes", async (req, res) => {
        const clienteIncluido = await criarCliente(req.body);
        return res.status(201).json(clienteIncluido);
    });

    // PATCH
    app.patch("/api/clientes/:id", async (req, res) => {
        const clienteAlterado = await alterarCliente(req.params.id, req.body );
        if (clienteAlterado) {
            return res.json(clienteAlterado);
        } else {
            return res.status(500).json({ "erro" : "falha na alteração" });
        }
    });

    // DELETE
    app.delete("/api/clientes/:id", async (req, res) => {
        await excluirCliente(req.params.id);
        return res.json({ "excluido" : true });
    });
}
