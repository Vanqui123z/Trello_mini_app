import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import inviteService from "../services/inviteService";
import { useAppDispatch } from "../redux/hooks";
import { showToast } from "../redux/slices/toastSlice";



interface Invite {
    id: string;
    boardId: string;
    boardOwnerId: string;
    memberId: string;
    emailMember: string;
    status: "pending" | "accepted" | "declined";
    createdAt: any;
}

const useInvite = (boardId?: string) => {
    const queryClient =  useQueryClient();
    const dispatch = useAppDispatch();
    // lấy dữ liệu 
    const  {
        data: invites= [] as Invite[],
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ["invites", boardId],
        queryFn: async () => {
            if (!boardId) return [];
            const response = await inviteService.getInvite(boardId, "");
            return response.invites || [];
        },
        enabled: !!boardId,
    })

    // edit dữ liệu 
    const acceptInvite = useMutation({
        mutationFn: async ({inviteId, boardId, status}:{inviteId: string, boardId: string, status: "accepted" | "declined"}) =>{
            await inviteService.acceptInvite(boardId, inviteId, status);

        },
        onSuccess:()=>{
            queryClient.invalidateQueries({
                queryKey:["invites", boardId]
            });
        },
        onError: (error) => {
            console.error("Failed to update invite status:", error);
            dispatch(showToast({
                type: "error",
                message: "Failed to update invite status. Please try again.",
            }));
        }
    })
    return {data: invites, isLoading, refetch, acceptInvite};   
}
export default useInvite;