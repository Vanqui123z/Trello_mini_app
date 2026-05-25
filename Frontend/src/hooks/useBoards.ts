import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import boardsService from "../services/boardsService";

export interface Board {
  id: string;
  name: string;
  description?: string;
  color?: "white";
}

export function useBoards() {
  const queryClient = useQueryClient();

  // GET BOARDS
  const {
    data: boards = [],
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["boards"],
    queryFn: async () => {
      const data = await boardsService.getAll();
      return data.boards ?? [];
    },
  });

  // CREATE BOARD
  const createBoardMutation = useMutation({
    mutationFn: async ({
      name,
      description,
      invites,
    }: {
      name: string;
      description: string;
      invites?: any[];
    }) => {
      return boardsService.create(
        name,
        description,
        invites ?? []
      );
    },

    onSuccess: () => {
      // tự reload lại boards
      queryClient.invalidateQueries({
        queryKey: ["boards"],
      });
    },
  });

  // DELETE BOARD
  const deleteBoardMutation = useMutation({
    mutationFn: async (boardId: string) => {
      return boardsService.delete(boardId);
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["boards"],
      });
    },
  });

  
  return {
    boards,

    loading:
      isLoading ||
      createBoardMutation.isPending ||
      deleteBoardMutation.isPending,

    error:
      error ||
      createBoardMutation.error ||
      deleteBoardMutation.error,

    reloadBoards: refetch,

    createBoard: createBoardMutation.mutateAsync,

    deleteBoard: deleteBoardMutation.mutateAsync,
  };
}