import { useMutation, useQueryClient } from "@tanstack/react-query";
import { excluirClient } from "../services/servicesclients.ts";

export default function delClient() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => excluirClient(id),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["clients"] });
    }
  });
}
