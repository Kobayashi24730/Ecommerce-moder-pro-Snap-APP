import { useState, useEffect } from "react";
import { useExcluirProduto } from "../hooks/usefetchDelProdutos.ts";
import { preinitModule } from "react-dom";

type Produto = {
  id: number,
}

type Props = {
  produto: Produto,
}

export default function ExcluirProdutoCard({ produto }: Props) {
  const { mutate } = useExcluirProduto();
  const [motivo, setMotivo] = useState<String>("");

  async function OnsubumitInfos() {
    mutate(
      {
        id: produto.id,
      },
      {
        onSuccess: () => {
          alert("Produto excluido com sucesso!!");
        },
        onError: () => {
          alert("Erro ao excluir produto!!");
        }
      }
    );
  }
  return (
    <div>
      <div>

        <div>
          <h2>Informações do produto</h2>
          <p>ID: {produto.id}</p>
          <p>Nome: {produto.nome}</p>
          <p>SKU: {produto.sku}</p>
        </div>

        <div>
          <input
            type="text"
            placeholder="Algum motivo para a exclucão do produto??"
            value={motivo}
            onChange={(e) => setMotivo(String(e.target.value))}
          />
          <button onClick={OnsubumitInfos} >
            Excluir
          </button>
          <small>Ao excluir um produto todas informacoes do mesmo serão apagadas do banco de dados.</small>
        </div>

      </div>

      <div>
        A exclucão de um produto sera aplicada imediatamente ao banco de dados.
      </div>
    </div>
  );
}
