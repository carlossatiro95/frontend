import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [produto, setProduto] = useState({
    nome: "",
    preço: "",
  });

  const [listaProdutos, setListaProdutos] = useState([]);

  const [mensagem, setMensagem] = useState({
    erro: "",
    sucesso: "",
  });

  async function carregarLista() {
    try {
      const resultado = await fetch("http://localhost:3000/produtos", {
        method: "GET",
      });

      const listaCarregada = await resultado.json();

      setListaProdutos(listaCarregada);
    } catch (error) {}
  }

  useEffect(() => {
    carregarLista();
  }, []);

  async function cadastrarProduto(e) {
    e.preventDefault();

    if (!produto.nome || !produto.preço) {
      setMensagem({
        erro: "Preencha todos os campos!",
        sucesso: "",
      });
      return;
    }

    try {
      const resultado = await fetch("http://localhost:3000/produtos", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(produto),
      });

      const produtoCadastrado = await resultado.json();

      setListaProdutos([...listaProdutos, produtoCadastrado]);

      setProduto({
        nome: "",
        preço: "",
      });
      setMensagem({
        erro: "",
        sucesso: "Cadastro feito com sucesso!",
      });
    } catch (error) {}
  }

  return (
    <div className="container">
      <div className="box-form">
        <form onSubmit={cadastrarProduto}>
          <h1>Cadastro de produtos</h1>
          <input
            type="text"
            value={produto.nome}
            onChange={(e) => {
              (setProduto({ ...produto, nome: e.target.value }),
                setMensagem({
                  erro: "",
                  sucesso: "",
                }));
            }}
          />
          <input
            type="number"
            value={produto.preço}
            onChange={(e) => {
              (setProduto({ ...produto, preço: e.target.value }),
                setMensagem({
                  erro: "",
                  sucesso: "",
                }));
            }}
          />
          <button className="button-submit">Cadastrar</button>
          {mensagem.erro && <p className="mensagem-erro">{mensagem.erro}</p>}
          {mensagem.sucesso && (
            <p className="mensagem-sucesso">{mensagem.sucesso}</p>
          )}
        </form>
      </div>
      <div className="box-produtos">
        {listaProdutos.map((produtoMap) => (
          <div className="produto">
            <div className="info-produto">
              <p>
                Nome: <span>{produtoMap.nome}</span>
              </p>
              <p>
                Preço: <span>{produtoMap.preço}</span>
              </p>
            </div>
            <div className="buttons-action">
              <button>Editar</button>
              <button>Excluir</button>
            </div>
          </div>
        ))}
      </div>
      {listaProdutos.length > 0 && (
        <button className="delete-all">Excluir Tudo</button>
      )}
    </div>
  );
}

export default App;
