import { useState } from "react";

function CardProduto({ produto, editarProduto, excluirProduto, darkMode }) {
  const [produtoEditado, setProdutoEditado] = useState({
    nome: produto.nome,
    preço: produto.preço,
  });

  const [editando, setEditando] = useState(false);

  function salvarEdição(){
    editarProduto(produto.id, produtoEditado)
    setEditando(false)
  }

  return (
    <div className={darkMode ? 'produto-darkMode' : 'produto'}>
      {editando ? (
        <div className="inputs-produto">
          <input
            type="text"
            value={produtoEditado.nome}
            onChange={(e) => {
              (setProdutoEditado({ ...produtoEditado, nome: e.target.value }),
                setMensagem({
                  erro: "",
                  sucesso: "",
                }));
            }}
          />
          <input
            type="number"
            value={produtoEditado.preço}
            onChange={(e) => {
              (setProdutoEditado({ ...produtoEditado, preço: e.target.value }),
                setMensagem({
                  erro: "",
                  sucesso: "",
                }));
            }}
          />
        </div>
      ) : (
        <div className="info-produto">
          <p>
            Nome: <span>{produto.nome}</span>
          </p>
          <p>
            Preço: <span>{produto.preço}</span>
          </p>
        </div>
      )}

      <div className="buttons-action">
        {editando ? (
          <button onClick={salvarEdição}>Salvar</button>
        ) : (
          <button onClick={() => setEditando(true)}>Editar</button>
        )}
        <button onClick={()=>(excluirProduto(produto.id))}>Excluir</button>
      </div>
    </div>
  );
}
export default CardProduto;
