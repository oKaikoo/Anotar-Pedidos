import express from "express";
import cors from "cors";
import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const db = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
});

app.post("/pedidos", async (req, res) => {
    const { cliente, telefone, pedido, data_entrega, horario, status } = req.body;

    try {
        const [result] = await db.query("INSERT INTO pedidos (cliente, telefone, pedido, data_entrega, horario, status) VALUES (?, ?, ?, ?, ?, ?)", [cliente, telefone, pedido, data_entrega, horario, status]);

        res.status(201).json({
            msg: "Pedido criado com sucesso",
            id: result.insertId
        });
    } catch(error) {
        console.error(error);
        res.status(500).json({ erro: "Erro ao criar pedido" });
    }
});

app.get("/pedidos", async (req, res) => {
    const [pedidos] = await db.query("SELECT * FROM pedidos");

    res.json(pedidos);
});

app.put("/pedidos/:id", async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    try {
    await db.query("UPDATE pedidos SET status = ? WHERE id = ?", [status, id]);

    res.json({
        msg: "Status atualizado"
    });
} catch(error) {
    console.error(error);
    res.status(500).json({ erro: "Erro ao atualizar pedido" });
}
});

app.delete("/pedidos/:id", async (req, res) => {
    const { id } = req.params;

    try {
    await db.query("DELETE FROM pedidos WHERE id = ?", [id]);

    res.json({
        msg: "Pedido deletado"
    });
} catch(error) {
    console.error(error);
    res.status(500).json({ erro: "Erro ao deletar pedido" });
}
});

app.get("/", (req, res) => {
    res.send("API funcionando");
});

app.listen(3001, () => {
    console.log("Servidor rodando na porta 3001");
});