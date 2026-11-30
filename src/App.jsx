import { useEffect, useState } from "react";
import "./App.css";
import CardProduto from "./componentes/CardProduto";

function App() {
  const [darkMode, setDarkMode] = useState(() =>
    JSON.parse(localStorage.getItem("keyDarkMode")),
  );

  useEffect(() => {
    localStorage.setItem("keyDarkMode", JSON.stringify(darkMode));
  }, [darkMode]);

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

  async function editarProduto(idProdutoEditado, produtoEditado) {
    try {
      const resultado = await fetch(
        `http://localhost:3000/produtos/${idProdutoEditado}`,
        {
          method: "PATCH",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(produtoEditado),
        },
      );

      const produtoAtualizado = await resultado.json();

      setListaProdutos(
        listaProdutos.map((produtoMap) =>
          produtoMap.id === produtoAtualizado.id
            ? produtoAtualizado
            : produtoMap,
        ),
      );
    } catch (error) {}
  }

  async function excluirProduto(idProdutoExcluido) {
    try {
      const resultado = await fetch(
        `http://localhost:3000/produtos/${idProdutoExcluido}`,
        {
          method: "DELETE",
        },
      );

      setListaProdutos(
        listaProdutos.filter(
          (produtoFilter) => produtoFilter.id !== idProdutoExcluido,
        ),
      );
    } catch (error) {}
  }

  async function excluirTudo() {
    try {
      await Promise.all(
        listaProdutos.map((produtoMap) =>
          fetch(`http://localhost:3000/produtos/${produtoMap.id}`, {
            method: "DELETE",
          }),
        ),
      );

      setListaProdutos([]);
    } catch (error) {}
  }

  return (
    <div className="container">
      <div className="box-form">
        <form
          onSubmit={cadastrarProduto}
          className={darkMode ? "form-darkMode" : ""}
        >
          <button
            type="button"
            className="button-darkMode"
            onClick={() => setDarkMode(!darkMode)}
          >
            Tema
          </button>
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
          <CardProduto
            key={produtoMap.id}
            produto={produtoMap}
            editarProduto={editarProduto}
            excluirProduto={excluirProduto}
            darkMode={darkMode}
          />
        ))}
      </div>
      {listaProdutos.length > 0 && (
        <button className="delete-all" onClick={excluirTudo}>
          Excluir Tudo
        </button>
      )}
    </div>
  );
}

export default App;
