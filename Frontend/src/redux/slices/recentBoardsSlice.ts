import { createSlice, PayloadAction } from "@reduxjs/toolkit";




interface Board {
    id: string;
    name: string;
    description?: string;
}
interface RecentBoardsState  {
    recentBoards: Board[]; 
    pinnedBoards: Board[];
    selectedBoardId?: string | null;
}
const initialState: RecentBoardsState = {
    recentBoards: [],
    pinnedBoards: [],
    selectedBoardId: null,
}

const workspaceSlice = createSlice({
    name: "workspace",
    initialState,
    reducers: {
        // save history of recently accessed boards (max 5)
        addRecentBoard:(state,action:PayloadAction<Board>)=>{
            state.recentBoards= [
                action.payload,
                ...state.recentBoards.filter(board => board.id !== action.payload.id)
            ].slice(0,5);
        },
        // list pinned boards for quick access
        togglePinnedBoard:(state,action:PayloadAction<Board>)=>{
            const exists = state.pinnedBoards.some(board => board.id === action.payload.id);
            if(exists){
                state.pinnedBoards = state.pinnedBoards.filter(board => board.id !== action.payload.id);
            } else {
                state.pinnedBoards.push(action.payload);
            }
        },
        // update id of currently selected board (for context in UI)
        setSelectedBoard:(state,action:PayloadAction<string | null>)=>{
            state.selectedBoardId = action.payload;
        }
        }
    }

)
export const {addRecentBoard, togglePinnedBoard, setSelectedBoard} = workspaceSlice.actions;

export default workspaceSlice.reducer
