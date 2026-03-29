import { useMutation, useQueryClient } from "@tanstack/react-query";
import { delProdutos } from "../services/servicesProdutos";

export function useExcluirProduto() {

  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => delProdutos(id),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["produtos"] });
    }
  });
}
