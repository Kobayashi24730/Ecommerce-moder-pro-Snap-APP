import { useState, useEffect } from "react";
import { useExcluirProduto } from "../hooks/usefetchDelProdutos.ts";
import { preinitModule } from "react-dom";

type Produto = {
  id: number,
  nome: string,
  sku: number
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
    <div className="card-excluir">

      <div className="card-info">
        <h2>Informações do produto</h2>
        <p>ID: {produto.id}</p>
        <p>Nome: {produto.nome}</p>
        <p>SKU: {produto.sku}</p>
      </div>

      <div className="card-form">
        <input
          type="text"
          placeholder="Algum motivo para a exclusão do produto?"
          value={motivo}
          onChange={(e) => setMotivo(String(e.target.value))}
        />

        <button className="btn-excluir" onClick={OnsubumitInfos}>
          Excluir
        </button>

        <small>
          Ao excluir um produto todas informações serão apagadas do banco.
        </small>
      </div>

      <div className="card-footer">
        A exclusão será aplicada imediatamente.
      </div>

    </div>
  );
}
