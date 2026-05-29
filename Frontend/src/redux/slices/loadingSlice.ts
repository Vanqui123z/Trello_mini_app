import { createSlice } from "@reduxjs/toolkit";

const loadingSlice = createSlice({
    name: "loading",
    initialState: {
        loadingCount:0
    },
    reducers:{
        showLoading:(state)=>{
            state.loadingCount +=1;
        },
        hideLoading:(state)=>{
            state.loadingCount = Math.max(0, state.loadingCount - 1);
        }
    }
})
export const { showLoading, hideLoading } = loadingSlice.actions;
export default loadingSlice.reducer;