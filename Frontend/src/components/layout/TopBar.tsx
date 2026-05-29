import React, { useState, useRef } from "react";
import useInvite from "../../hooks/useInvite";
import { useAuth } from "../../contexts/authContext";
import "../../styles/avatar.scss";
import { useAppDispatch } from "../../redux/hooks";
import { showToast } from "../../redux/slices/toastSlice";


interface TopBarProps {
    showAppsMenu?: boolean;
    boardId?: string;
}

const TopBar: React.FC<TopBarProps> = ({ showAppsMenu = false, boardId }) => {
    const [showNotifications, setShowNotifications] = useState(false);
    const [showUserMenu, setShowUserMenu] = useState(false);
    const notificationRef = useRef<HTMLDivElement>(null);
    const { data: invites, isLoading, refetch, acceptInvite } = useInvite(boardId);
    const { user, logout } = useAuth();
    const dispatch = useAppDispatch();
    const avatarLetter = user?.email?.charAt(0).toUpperCase() || "U";


    const handleNotificationClick = () => {
        setShowNotifications(!showNotifications);
        if (!showNotifications && boardId) {
            refetch();
        }
    };

    const handleStatusInvite = async (inviteId: string, boardId: string, status: "accepted" | "declined") => {
        try {
            await acceptInvite.mutateAsync({ inviteId, boardId, status });
            dispatch(showToast({ type: "success", message: `Invite ${status}!` }));
        } catch (error) {
            console.error(`Failed to ${status} invite:`, error);
            dispatch(showToast({ type: "error", message: `Failed to ${status} invite` }));
        }
    };


    return (
        <div className={"topbar"}>
            <div className={"topbar-content"}>
                <div className={showAppsMenu ? "d-flex align-items-center" : "topbar-left"}>
                    {/* Logo */}
                    <div className="logo">
                        {showAppsMenu ? (
                            <img src="/assets/logo.png" alt="logo" height={36} width={36} />
                        ) : (
                            "S"
                        )}
                    </div>
                </div>

                <div className={showAppsMenu ? "d-flex align-items-center" : "topbar-right"}>
                    {/* Notification */}
                    <div
                        className={showAppsMenu ? "notification" : "icon notification-bell"}
                        onClick={handleNotificationClick}
                        ref={notificationRef}
                    >
                        🔔
                        {invites.length > 0 && (
                            <span className="notification-badge">{invites.length}</span>
                        )}

                        {/* Notifications Dropdown */}
                        {showNotifications && (
                            <div className="notifications-dropdown">
                                <div className="notifications-header">
                                    <h4>Notifications</h4>
                                </div>
                                <div className="notifications-list">
                                    {isLoading ? null : invites.length === 0 ? (
                                        <div className="notification-item">No new notifications</div>
                                    ) : (
                                        invites.map((invite: any) => (
                                            <div key={invite.id} className="notification-item">
                                                <div className="notification-content">
                                                    <div className="notification-text">
                                                        Board invitation for <strong>{invite.emailMember}</strong>
                                                    </div>
                                                    <div className="notification-status">
                                                        Status: <span className={`status-${invite.status}`}>{invite.status}</span>
                                                    </div>
                                                    {invite.status === "pending" && (
                                                        <div className="notification-actions">
                                                            <button
                                                                className="accept-btn"
                                                                onClick={() => handleStatusInvite(invite.id, invite.boardId, "accepted")}
                                                            >
                                                                Accept
                                                            </button>
                                                            <button
                                                                className="decline-btn"
                                                                onClick={() => handleStatusInvite(invite.id, invite.boardId, "declined")}
                                                            >
                                                                Decline
                                                            </button>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                    {/* User avatar */}
                    <div className="user-menu-wrapper position-relative">
                        <div 
                            className={`avatar ${showAppsMenu ? "user-avatar" : ""}`}
                            onClick={() => setShowUserMenu(!showUserMenu)}
                            role="button"
                            tabIndex={0}
                            title="User menu"
                        >
                            {avatarLetter}
                        </div>
                        {showUserMenu && (
                            <div className="user-dropdown dropdown-menu show">
                                <button className="dropdown-item" type="button">
                                    Profile
                                </button>
                                <button className="dropdown-item" type="button">
                                    Settings
                                </button>
                                <hr className="dropdown-divider m-0" />
                                <button 
                                    className="dropdown-item text-danger" 
                                    type="button"
                                    onClick={logout}
                                >
                                    Logout
                                </button>

                </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TopBar;
