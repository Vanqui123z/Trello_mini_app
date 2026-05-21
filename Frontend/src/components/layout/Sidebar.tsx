import React from "react";
import { RecentBoards } from "../recentBoards";



interface SidebarProps {
    type: "boards" | "cards";
    onClose?: () => void;
}


const Sidebar: React.FC<SidebarProps> = ({ type, onClose }) => {
   
    if (type === "boards") {        
        return (
            <div className="sidebar">
                <div className="p-3">
                    <nav>
                        <div className="mb-2">
                            <div className="nav-item active">
                                <div className="icon">
                                    <img src="/assets/logo.png" width={24} height={24} alt="logo" />
                                </div>
                                <span>Boards</span>
                            </div>
                        </div>

                        <div className="mb-2">
                            <div className="nav-item">
                                <div className="icon">👥</div>
                                <span>All Members</span>
                            </div>
                        </div>
                        <RecentBoards />
                    </nav>
                </div>
            </div>
        );
    }

    // Cards sidebar
    return (
        <div className="sidebar">
            <div className="p-3">
                <h6 className="sidebar-title">Your boards</h6>
                <div className="board-item">
                    <div className="board-icon">
                        <img src="/assets/logo.png" alt="logo" height={36} width={36} />
                    </div>
                    <span>My Trello board</span>
                </div>
                  <RecentBoards />
                <div className="sidebar-footer">
                    <button className="btn-close" onClick={onClose}>
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
