import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { DragDropContext, Droppable, Draggable, DropResult } from "@hello-pangea/dnd";
import "../styles/cards.scss";
import TopBar from "../components/TopBar";
import Sidebar from "../components/Sidebar";
import Invite from "../components/Invite";
import { useBoardCards } from "../hooks/useBoardCards";

// Types
const Cards: React.FC = () => {
    const { boardId } = useParams<{ boardId: string }>();
    const navigate = useNavigate();

    const { lists, loading, addList, createCard, deleteCard, handleDragEnd, ensureFirstTaskId } = useBoardCards(boardId);
    const [newCardInputs, setNewCardInputs] = useState<{ [key: string]: string }>({});
    const [showAddList, setShowAddList] = useState(false);
    const [newListTitle, setNewListTitle] = useState("");
    const openTask = (cardId: string | undefined, cardName: string | undefined, listTitle: string | undefined) => async () => {
        if (!boardId || !cardId || !cardName || !listTitle) return;
        console.log("Opening task for card:", { boardId, cardId, cardName, listTitle });
        try {
            const ensuredTaskId = await ensureFirstTaskId(cardId, cardName, listTitle);
            if (!ensuredTaskId) return;
            navigate(`/boards/${boardId}/cards/${cardId}/tasks/${ensuredTaskId}`);
        } catch (error) {
            console.error("Failed to open task:", error);
        }
    };

    const handleAddList = async () => {
        const result = await addList(newListTitle);
        if (result.ok) {
            setNewListTitle("");
            setShowAddList(false);
            return;
        }
        if (result.reason === "exists") alert("List with this name already exists!");
    };

    return (
        <div className="boards-container">
            <TopBar showAppsMenu={false} boardId={boardId} />
            <Sidebar type="cards" onClose={() => navigate("/boards")} />

            {/* Main content */}
            <div className="main-content ">
                <div className="board-header d-flex justify-content-between ">
                    <h5>My Trello board</h5>
                    <Invite boardId={boardId} />
                </div>
                {loading ? (
                    <div className="loading">Loading...</div>
                ) : (
                    <DragDropContext onDragEnd={handleDragEnd}>
                        <div className="lists-container">
                            {lists.map((list) => (
                                <Droppable droppableId={list.title} key={list.title}>
                                    {(provided) => (
                                        <div className="list" ref={provided.innerRef} {...provided.droppableProps}>
                                            <div className="list-header">
                                                <h6>{list.title} ({list.cards.length})</h6>
                                            </div>

                                            {/* Display cards in this list */}
                                            {list.cards.map((card, cardIndex) => (

                                                <Draggable
                                                    key={card.id ?? `temp-${list.title}-${cardIndex}`}
                                                    draggableId={card.id ?? `temp-${list.title}-${cardIndex}`}
                                                    index={cardIndex}
                                                >

                                                    {(provided, snapshot) => (
                                                        <div
                                                            ref={provided.innerRef}
                                                            {...provided.draggableProps}
                                                            {...provided.dragHandleProps}
                                                            className={`card card-wrapper ${snapshot.isDragging ? "dragging" : ""}`}

                                                            onClick={ 
                                                                 openTask(card.id, card.name, list.title)
                                                            }   
                                                            style={{ cursor: 'pointer', ...provided.draggableProps.style }}
                                                        >
                                                            <span>{card.name}</span>
                                                            <button
                                                                className="btn-delete btn "
                                                                onClick={async (e) => {
                                                                    e.stopPropagation();
                                                                    await deleteCard(card.id);
                                                                }}
                                                            >
                                                                ❌
                                                            </button>
                                                        </div>
                                                    )}
                                                </Draggable>
                                            ))}
                                            {provided.placeholder}

                                            {/* Add card input */}
                                            <div className="add-card-area">
                                                <textarea
                                                    placeholder="Enter a title for this card..."
                                                    value={newCardInputs[list.title] || ""}
                                                    onChange={(e) =>
                                                        setNewCardInputs((prev) => ({
                                                            ...prev,
                                                            [list.title]: e.target.value,
                                                        }))
                                                    }
                                                    onKeyDown={async (e) => {
                                                        if (e.key === "Enter" && !e.shiftKey) {
                                                            e.preventDefault();

                                                            const title = newCardInputs[list.title]?.trim();

                                                            if (!title) return;

                                                            await createCard(list.title, title, list.cards.length);
                                                            setNewCardInputs((prev) => ({
                                                                ...prev,
                                                                [list.title]: "",
                                                            }));
                                                        }
                                                    }}
                                                />
                                                <div className="add-card-actions">
                                                    <button
                                                        className="btn btn-primary"
                                                        onClick={async () => {
                                                            const title = newCardInputs[list.title] ?? "";
                                                            await createCard(list.title, title, list.cards.length);
                                                            setNewCardInputs(prev => ({ ...prev, [list.title]: "" }));
                                                        }}
                                                    >
                                                        Add card
                                                    </button>
                                                    <div
                                                        className="close"
                                                        onClick={async () => {
                                                            setNewCardInputs(prev => {
                                                                const newInputs = { ...prev };
                                                                delete newInputs[list.title];
                                                                return newInputs;
                                                            });
                                                        }}
                                                    >
                                                        ✕
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </Droppable>
                            ))}

                            {/* Add new list */}
                            <div className="add-list">
                                {!showAddList ? (
                                    <div
                                        className="add-list-btn"
                                        onClick={() => setShowAddList(true)}
                                    >
                                        + Add another list
                                    </div>
                                ) : (
                                    <div className="add-list-area">
                                        <input
                                            type="text"
                                            placeholder="Enter list title..."
                                            value={newListTitle}
                                            onChange={(e) => setNewListTitle(e.target.value)}
                                            onKeyDown={(e) => {
                                                if (e.key === "Enter") handleAddList();
                                                if (e.key === "Escape") {
                                                    setShowAddList(false);
                                                    setNewListTitle("");
                                                }
                                            }}
                                            autoFocus
                                        />
                                        <div className="add-list-actions">
                                            <button
                                                className="btn btn-primary"
                                                onClick={handleAddList}
                                            >
                                                Add list
                                            </button>
                                            <div
                                                className="close"
                                                onClick={() => {
                                                    setShowAddList(false);
                                                    setNewListTitle("");
                                                }}
                                            >
                                                ✕
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </DragDropContext>
                )}
            </div>
        </div>
    );
};

export default Cards;
