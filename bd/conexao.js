import mongoose from "mongoose";

export function conectarBanco() {
    const URI_BANCO = "mongodb://localhost:27017/clinica";

    mongoose.connection.on("open", () => {
        console.log("conetado com sucesso ao MongoDB.");
    });

    const conexao = mongoose.connect(URI_BANCO);

    return conexao;
}

