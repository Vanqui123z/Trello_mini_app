import { useQuery } from "@tanstack/react-query";
import { useParams, useSearchParams } from "react-router-dom";
import inviteService from  "../services/inviteService";

const InvitePage = () => {
    const {inviteId} = useParams();
    const [searchParamsen] = useSearchParams();
    const token = searchParamsen.get("token") || "";
    const {data:invite , isLoading, error} = useQuery({
        queryKey:["invite",inviteId],
        queryFn: async ()=>{
            const data = await inviteService.acceptInviteEmail(inviteId || "", token);
            return data;
        },
        enabled: !!inviteId && !!token

    })
    if(isLoading) return <div>Loading...</div>
    if(error) return <div>{(error as Error).message}</div>
    return (
        <div>
            <h1>Invite to board: {invite?.boardId}</h1>
            <p>Status: {invite?.status}</p>
        </div>
    )
}
export default InvitePage;