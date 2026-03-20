import { useMutation, useQueryClient } from "@tanstack/react-query";
import { editProduto } from "../services/servicesProdutos";

export function useEditiProdutos() {
  const QueryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, nome, preco, quantity }) => editProduto(),

    onSuccess: () => {
      QueryClient.invalidateQueries(["produtos"]);
    }
  });
}
