import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { togglePinnedBoard } from "../redux/slices/recentBoardsSlice";
import "../styles/recentBoards.scss";

export const RecentBoards: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigate();

  const recentBoards = useAppSelector((state) => state.workspace.recentBoards);
  const pinnedBoards = useAppSelector((state) => state.workspace.pinnedBoards);

  const isBoardPinned = (id: string) => pinnedBoards.some((b) => b.id === id);

  const sortedBoards = [...recentBoards].sort((a, b) => {
    const aPinned = isBoardPinned(a.id);
    const bPinned = isBoardPinned(b.id);
    if (aPinned && !bPinned) return -1;
    if (!aPinned && bPinned) return 1;
    return 0;
  });

  return (
    <>
      <h4 className="text-white f">Current Boards</h4>

      {sortedBoards.map((board) => {
        const pinned = isBoardPinned(board.id);

        return (
          <div
            key={board.id}
            className="nav-item justify-content-between"
            onClick={() => navigation(`/boards/${board.id}/cards`)}
          >
            <span>{board.name}</span>

            <button
              className={`star-btn ${pinned ? "active" : ""}`}
              onClick={(e) => {
                e.stopPropagation();
                dispatch(togglePinnedBoard(board)); // phải dispatch cả board object
              }}
              aria-label={pinned ? "Unpin board" : "Pin board"}
            >
              <i className={`bi ${pinned ? "bi-star-fill" : "bi-star"}`} />
            </button>
          </div>
        );
      })}
    </>
  );
};