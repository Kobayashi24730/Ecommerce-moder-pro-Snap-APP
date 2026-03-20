import { useMutation, useQueryClient } from "@tanstack/react-query";
import { delProdutos } from "../services/servicesProdutos";

export function useExcluirProduto() {

  const useClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id }): { id: Number } => delProdutos(id);

    onSuccess: () => {
      useClient.invalidateQueries({ queryKey: ["produtos"] });
    }
  });
}
