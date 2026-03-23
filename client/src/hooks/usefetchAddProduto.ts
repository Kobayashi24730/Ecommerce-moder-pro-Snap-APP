import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addProdutos } from "../services/servicesProdutos";

export function useAddProduto() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (produto) => addProdutos(produto),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["produtos"] });
    }
  });
}
