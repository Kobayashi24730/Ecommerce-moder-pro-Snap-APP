import { useState, useEffect } from "react";
import { useAddProduto } from "../../hooks/usefetchAddProduto";

type Produto = {
  nome: string;
  preco: number;
  quantity: number;
};

export default function AddProdutocard() {
  const { mutate } = useAddProduto();
  const [newProduto, setNewProduto] = useState<Produto>({
    nome: "",
    preco: 0,
    quantity: 0
  });

  function onSubmitInfos() {
    mutate(newProduto,
      {
        onSuccess: () => {
          alert("Produto criado com sucesso!!");
        },
        onError: () => {
          alert("Error ao criar produto!!");
        }
      }
    );
  }

  return (
    <div>
      <div>
        <h2>Informacoes sobre a criacao de um produto!!</h2>
        <p>Produtos criado serao adicionados ao banco de dadas com atualizacao de testo automatico!!</p>
        <p>Dados de produtos teram que ser de acordo com os requiridos.</p>
      </div>

      <div>
        <input
          type="text"
          placeholder="Informe o nome do produto."
          value={newProduto.nome}
          onChange={(e) =>
            setNewProduto({ ...newProduto, nome: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Informe o preco do produto."
          value={newProduto.preco}
          onChange={(e) =>
            setNewProduto({...newProduto, preco: Number(e.target.value)})
          }
        />

        <input
          type="number"
          placeholder="Infrome a quantity do produto."
          value={newProduto.quantity}
          onChange={(e) =>
            setNewProduto({...newProduto, quantity: Number(e.target.value)})
          }
        />

        <button onClick={onSubmitInfos} >Criar produto</button>
        <small>Produto sera criado e adicionado automaticamente no banco de dados</small>
      </div>
    </div>
  );
}
