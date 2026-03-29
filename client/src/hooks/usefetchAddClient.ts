import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addClient } from "../services/servicesclients";

export default function useAddClient() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (produto) => addClient(produto),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["clients"] });
    }
  });
}
