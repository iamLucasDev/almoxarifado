import { useMutation, useQueryClient } from '@tanstack/react-query'

export function usePost() {



  async function createMovement(movementData) {

    const response = await fetch(
      'http://localhost:8080/movimentacoes',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(movementData)
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw new Error(errorData?.message ?? 'Erro ao cadastrar movimentação');
    }

    return response.json()
  }

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createMovement,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['movements']
      });
    },
    onError: (error) => {
      alert(error.message);
    }
  })

  return { mutation }
}