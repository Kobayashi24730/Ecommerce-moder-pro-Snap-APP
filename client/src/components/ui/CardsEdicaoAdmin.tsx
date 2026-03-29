import { useState, useEffect } from "react";
import { useEditiProdutos } from "../hooks/usefetchEditProduto.ts";

type Produtos = {
  id: number,
  nome: string,
  preco: number,
  quantity: number
}

type Props = {
  produto: Produtos;
}

export default function EditProdutoCard({ produto }: Props) {
  const { mutate } = useEditiProdutos();
  const [novonome, setNome] = useState<string>(produto.nome);
  const [novopreco, setPreco] = useState<string>(String(produto.preco));
  const [novaquantity, setQuantity] = useState<number>(produto.quantity);

  useEffect(() => {
    setNome(produto.nome);
    setPreco(String(produto.preco));
    setQuantity(produto.quantity);
  }, [produto]);

  function onSubmitInfos() {
    mutate(
      {
        id: produto.id,
        nome: novonome,
        preco: Number(novopreco),
        quantity: Number(novaquantity)
      },
      {
        onSuccess: () => {
          alert("Produto editado com sucesso!!");
        },
        onError: () => {
          alert("Erro ao editar produto!!");
        }
      }
    );
  }

  return (
    <div className="card-edicao">
      <div>

        <div className="card-info">
          <h2>Informações atuais</h2>
          <p>ID: {produto.id}</p>
          <p>Nome: {produto.nome}</p>
          <p>Preço: {produto.preco}</p>
          <p>Quantidade: {produto.quantity}</p>
        </div>

        <div className="card-form">
          <h2>Atualizar dados</h2>

          <input
            placeholder="Novo nome"
            value={novonome}
            onChange={(e) => setNome(e.target.value)}
          />

          <input
            type="number"
            placeholder="Novo preço"
            value={novopreco}
            onChange={(e) => setPreco(e.target.value)}
          />

          <input
            type="number"
            placeholder="Nova quantidade"
            value={novaquantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
          />

          <button onClick={onSubmitInfos}>
            Salvar alterações
          </button>

          <small>ID não pode ser alterado</small>
        </div>

      </div>

      <div className="card-footer">
        A edição será aplicada imediatamente ao produto.
      </div>
    </div>
  );
}
