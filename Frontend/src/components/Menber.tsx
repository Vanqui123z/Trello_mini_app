import React, { useState } from "react";
import BoardsService from "../services/boardsService";
import "../styles/avatar.scss";

interface MemberProps {
    boardId: string;
}
interface Member {
    userId: string;
    email: string;
}

export const MemberBoard: React.FC<MemberProps> = ({ boardId }) => {
    const [members, setMembers] = useState<Member[]>([]);
    const [showMembers, setShowMembers] = useState(false);


    const handleMembersClick = async () => {
        try {
            if (showMembers) {
                setShowMembers(false);
                setMembers([]);
                return;
            }
            const data = await BoardsService.getBoardMembers(boardId);
            console.log("Fetched members:", data);
            setMembers(data.members || []);
            setShowMembers(true);
        } catch (error) {
            console.error("Failed to fetch members:", error);
        }
    };

    return (
        <div>
            <div className="nav-item" onClick={handleMembersClick}>
                <div className="icon">👥</div>
                <span>All Members</span>
            </div>


            {showMembers && (
                <div className="members-dropdown">
                    {members.length === 0 ? (
                        <div>No members</div>
                    ) : (
                        members.map((member) => (
                            <div
                                key={member.userId}
                                className="member-item"
                            >
                                <div className="avatar member-avatar">
                                    {member.email
                                        ?.substring(0, 2)
                                        .toUpperCase()}
                                </div>

                                <div className="member-info">
                                    <div className="member-email">
                                        {member.email}
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
    )
}





