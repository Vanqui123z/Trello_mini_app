import { useCallback, useEffect, useState } from "react";
import tasksService from "../services/tasksService";
import { useQuery, useQueryClient } from "@tanstack/react-query";

export interface TaskDetail {
  id?: string;
  title: string;
  description: string;
  status: string;
  createdAt?: any;
  ownerId: string;
  assignedMembers: string[];
}

export function useTaskDetail(boardId?: string, cardId?: string, taskId?: string) {
  const queryClient = useQueryClient();
  const taskDetail = useQuery({
    queryKey: ["taskDetail", boardId, cardId, taskId],
    queryFn: async () => {
      if (!boardId || !cardId || !taskId) return;
      const data = await tasksService.getById(boardId, cardId, taskId);
      return data.task ?? null;
    },
    enabled: !!boardId && !!cardId && !!taskId,
  });
    


return { task: taskDetail.data, loading: taskDetail.isLoading, error: taskDetail.error, reload: taskDetail.refetch };
}
