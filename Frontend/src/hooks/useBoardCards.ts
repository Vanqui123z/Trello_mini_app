import { useCallback, useEffect, useMemo, useState } from "react";

import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { DropResult } from "@hello-pangea/dnd";

import cardsService from "../services/cardsService";
import tasksService from "../services/tasksService";

export interface CardItem {
  id?: string;
  name: string;
  description?: string;
  ownerId: string;
  list_member: string[];
  tasks_count: number;
  position: number;
  createdAt?: any;
}

export interface ListItem {
  title: string;
  cards: CardItem[];
}

function groupCardsByList(cards: CardItem[]): Map<string, CardItem[]> {
  const map = new Map<string, CardItem[]>();

  for (const card of cards) {
    for (const listName of card.list_member ?? []) {
      if (!map.has(listName)) {
        map.set(listName, []);
      }

      map.get(listName)!.push(card);
    }
  }

  // Sort cards in each list by position
  for (const list of map.values()) {
    list.sort((a, b) => a.position - b.position);
  }

  return map;
}

export function useBoardCards(boardId: string | undefined) {
  const queryClient = useQueryClient();

  // Local UI state only
  const [customLists, setCustomLists] = useState<string[]>([]);
  const [lists, setLists] = useState<ListItem[]>([]);

  /*
   =====================================================
   QUERY
   =====================================================
  */

  const {
    data: cards = [],
    isLoading: loading,
    error,
  } = useQuery({
    queryKey: ["cards", boardId],

    queryFn: async () => {
      if (!boardId) return [];

      const data = await cardsService.getAll(boardId);

      return data.cards ?? [];
    },

    enabled: !!boardId,
  });

  /*
   =====================================================
   DERIVED LISTS
   =====================================================
  */

  // Update lists when cards or customLists change
  useEffect(() => {
    const updatedLists = groupCardsByList(cards);
    const allListTitles = new Set([...Array.from(updatedLists.keys()), ...customLists]);
    const listArray = Array.from(allListTitles).map(title => ({
      title,
      cards: updatedLists.get(title) || []
    }));
    setLists(listArray);
  }, [cards, customLists]);

  /*
   =====================================================
   ADD LIST
   =====================================================
  */

  const addList = useCallback(
    async (title: string) => {
      const trimmed = title.trim();

      if (!trimmed) {
        return {
          ok: false,
          reason: "empty" as const,
        };
      }

      const exists = lists.some((l) => l.title === trimmed);

      if (exists) {
        return {
          ok: false,
          reason: "exists" as const,
        };
      }

      setCustomLists((prev) => [...prev, trimmed]);

      return {
        ok: true,
      } as const;
    },
    [lists]
  );

  /*
   =====================================================
   CREATE CARD
   =====================================================
  */

  const createCardMutation = useMutation({
    mutationFn: async ({
      listTitle,
      cardTitle,
      tasksCount,
    }: {
      listTitle: string;
      cardTitle: string;
      tasksCount: number;
    }) => {
      if (!boardId) return;
      
      return cardsService.create(
        boardId,
        cardTitle,
        "New card description",
        [listTitle],
        tasksCount
      );
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["cards", boardId],
      });
    },
  });

  /*
   =====================================================
   DELETE CARD
   =====================================================
  */

  const deleteCardMutation = useMutation({
    mutationFn: async (cardId: string) => {
      if (!boardId) return;

      return cardsService.delete(boardId, cardId);
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["cards", boardId],
      });
    },
  });

  const handleDragEnd = async (result: DropResult) => {
    // xác định vị trí bd, kết thúc và đối tượng -> clone list cho an toàn -> xóa card cũ -> chèn vị trí mới ( nếu list khác thì thay đổi title)
    const { source, destination, draggableId } = result;

    if (!destination) return;
    // Không thay đổi gì
    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    ) return;

    const updated = JSON.parse(JSON.stringify(lists));
    console.log(updated)
    const sourceListIndex = updated.findIndex((l: { title: string; }) => l.title === source.droppableId);
    const destListIndex = updated.findIndex((l: { title: string; }) => l.title === destination.droppableId);
    if (sourceListIndex === -1 || destListIndex === -1) return;
    // Lấy card bị kéo
    const [movedCard] = updated[sourceListIndex].cards.splice(source.index, 1);
    // Nếu sang list khác → cập nhật list_member
    if (sourceListIndex !== destListIndex) {
      movedCard.list_member = [updated[destListIndex].title];
    }
    // Chèn vào vị trí mới
    updated[destListIndex].cards.splice(destination.index, 0, movedCard);
    setLists(updated);
    try {
      if (!boardId) return;
      await cardsService.update(boardId, draggableId, {
        list_member: [updated[destListIndex].title],
      });
    } catch (error) {
      console.error("Failed to update card:", error);
    }
  };

  /*
   =====================================================
   ACTIONS
   =====================================================
  */

  const createCard = async (
    listTitle: string,
    cardTitle: string,
    tasksCount: number
  ) => {
    return createCardMutation.mutateAsync({
      listTitle,
      cardTitle,
      tasksCount,
    });
  };

  const deleteCard = async (cardId: string | undefined) => {
    if (!cardId) return;

    return deleteCardMutation.mutateAsync(cardId);
  };

  /*
   =====================================================
   TASK
   =====================================================
  */

  const ensureFirstTaskId = useCallback(
    async (
      cardId: string,
      cardName: string,
      listTitle: string
    ) => {
      if (!boardId) return null;

      const data = await tasksService.getAll(
        boardId,
        cardId
      );

      const existingId = data?.tasks?.[0]?.id;

      if (existingId) {
        return existingId as string;
      }

      const created: any = await tasksService.create(
        boardId,
        cardId,
        cardName,
        "new",
        listTitle,
        [],
        []
      );

      const createdId =
        created?.id ?? created?.taskId;

      if (createdId) {
        return createdId as string;
      }

      const after = await tasksService.getAll(
        boardId,
        cardId
      );

      return (
        (after?.tasks?.[0]?.id as string | undefined) ??
        null
      );
    },
    [boardId]
  );

  return {
    cards,
    lists,
    listTitles: lists.map((l) => l.title),

    loading,

    error: error instanceof Error
      ? error.message
      : null,

    createCard,
    deleteCard,
    handleDragEnd,

    addList,

    ensureFirstTaskId,
  };
}