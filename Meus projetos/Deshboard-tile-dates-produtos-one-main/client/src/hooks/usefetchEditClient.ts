import { useMutation, useQueryClient } from "@tanstack/react-query";
import { editarClient } from "../services/servicesclients";

export default function useEditarClient() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, nome, senha, email, cargo }) => editarClient(id, nome, senha, email, cargo),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["clients"] })
    }
  });
}
