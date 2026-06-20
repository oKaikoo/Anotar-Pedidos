import { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [pedidos, setPedidos] = useState([]);

  const [cliente, setCliente] = useState("");
  const [pedido, setPedido] = useState("");
  const [telefone, setTelefone] = useState("");
  const [data_entrega, setData_entrega] = useState("");
  const [horario, setHorario] = useState("");

  async function carregarPedidos() {
      const response = await axios.get("http://localhost:3001/pedidos");

      setPedidos(response.data);
    }
  
  useEffect(() => { 
    carregarPedidos();
  }, []);

  async function criarPedido(e) {
    e.preventDefault();

    await axios.post("http://localhost:3001/pedidos", {
        cliente,
        telefone,
        pedido,
        data_entrega,
        horario,
        status: "Pendente"
    });

      setCliente("");
      setTelefone("");
      setPedido("");
      setData_entrega("");
      setHorario("");

    carregarPedidos();
}

  async function deletarPedido(id) {
    await axios.delete(`http://localhost:3001/pedidos/${id}`);

    carregarPedidos();
  }

  async function concluirPedido(id) {
    await axios.put(`http://localhost:3001/pedidos/${id}`, { status: "Entregue" });

    carregarPedidos();
  }

  return (
    <div className="container">
      
      <h1>Pedidos</h1>

      <form className="form" onSubmit={criarPedido}>

        <input className="input" type="text" placeholder="Cliente" value={cliente} onChange={(e) => setCliente(e.target.value)} />

        <input className="input" type="text" placeholder="Pedido" value={pedido} onChange={(e) => setPedido(e.target.value)} />

        <input className="input" type="text" placeholder="Telefone" value={telefone} onChange={(e) => setTelefone(e.target.value)} />

        <input className="input" type="date" value={data_entrega} onChange={(e) => setData_entrega(e.target.value)} />

        <input className="input" type="time" value={horario} onChange={(e) => setHorario(e.target.value)} />

        <button className="btn-add" type="submit">
          Adicionar
        </button>

      </form>

      {pedidos.map((pedido) => (
        <div className="pedido-card" key={pedido.id}>
          <h3>{pedido.cliente}</h3>
          <p>{pedido.pedido}</p>
          <p>{pedido.telefone}</p>
          <p>{new Date(pedido.data_entrega).toLocaleDateString("pt-BR")}</p>
          <p>{pedido.horario.slice(0, 5)}</p>
          <div className="buttons">
          <span className={pedido.status === "Entregue" ? "status entregue" : "status pendente"}>
            {pedido.status}
          </span>
          <button disabled={pedido.status === "Entregue"} className="btn-update" onClick={() => concluirPedido(pedido.id)}>Entregue</button>
          <button className="btn-delete" onClick={() => deletarPedido(pedido.id)}>Excluir</button>
        </div>
        </div>
      ))}

    </div>
  );
}

export default App;
