import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/boards.scss";
import TopBar from "../components/layout/TopBar";
import Sidebar from "../components/layout/Sidebar";
import { useBoards } from "../hooks/useBoards";

import { useAppDispatch } from "../redux/hooks";
import { addRecentBoard } from "../redux/slices/recentBoardsSlice";

const Boards: React.FC = () => {
    const dispatch = useAppDispatch();
    const { error, boards, createBoard, deleteBoard } = useBoards();
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [newBoardName, setNewBoardName] = useState("");
    const [newBoardDescription, setNewBoardDescription] = useState("");
    const navigate = useNavigate();

    const handleCreateBoard = async (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        if (!newBoardName.trim()) return;

        try {
            await createBoard({ name: newBoardName, description: newBoardDescription, invites: [] });
            setNewBoardName("");
            setNewBoardDescription("");
            setShowCreateForm(false);
        } catch (error) {
            console.error("Failed to create board:", error);
        }
    };

    return (
        <div className="boards-container">
            <TopBar showAppsMenu={true} />
            <Sidebar type="boards" />

            {/* Main Content */}
            <div className="main-content">
                <div className="p-4">
                    <div className="mb-4">
                        <h6 className="workspace-title">YOUR WORKSPACES</h6>
                    </div>
                    {error && <div className="text-danger">Error loading boards: {error.message}</div>}

                    {/* Boards Grid */}
                    <div className="boards-grid">
                        {boards.map((board: any, index: number) => (
                            <div key={board.id ?? index} className="board-card d-flex" onClick={() =>{ dispatch(addRecentBoard(board)); navigate(`/boards/${board.id}/cards`)} }>
                                <div className="p-3">
                                    <div className="board-title">{board.name}</div>
                                    <div className="board-description">{board.description}</div>
                                </div>
                                <button
                                    className="delete-btn"
                                    onClick={async (e) => {
                                        e.stopPropagation(); 
                                        if (window.confirm("Bạn có chắc muốn xoá board này không?")) {
                                           await deleteBoard(board.id);
                                        }

                                    }}
                                >
                                    ×
                                </button>
                            </div>
                        ))}


                        {/* Create New Board */}
                        <div>
                            {!showCreateForm ? (
                                <div className="create-board" onClick={() => setShowCreateForm(true)}>
                                    <div className="text-center">
                                        <div className="text">+ Create a new board</div>
                                    </div>
                                </div>
                            ) : (
                                <form className="card p-3 shadow-sm" onSubmit={handleCreateBoard}>
                                    <label>Name</label>
                                    <input
                                        type="text"
                                        className="form-control mb-2"
                                        placeholder="Add board title"
                                        name="name"
                                        value={newBoardName}
                                        onChange={(e) => setNewBoardName(e.target.value)}
                                        autoFocus
                                    />

                                    <br />

                                    <label>Description</label>
                                    <input
                                        type="text"
                                        className="form-control mb-2"
                                        placeholder="Add board description"
                                        name="description"
                                        value={newBoardDescription}
                                        onChange={(e) => setNewBoardDescription(e.target.value)}
                                    />
                                    <div className="d-flex justify-content-end gap-2">
                                        <button
                                            type="submit"
                                            className="btn btn-primary"
                                            disabled={!newBoardName.trim()}
                                        >
                                            Create
                                        </button>
                                        <button
                                            type="button"
                                            className="btn btn-outline-secondary"
                                            onClick={() => {
                                                setShowCreateForm(false);
                                                setNewBoardName("");
                                                setNewBoardDescription("");
                                            }}
                                        >
                                            ✕
                                        </button>
                                    </div>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Boards;
