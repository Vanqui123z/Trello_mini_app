import { PayloadAction, createSlice } from "@reduxjs/toolkit";

export type ToastType = "success" | "error" | "info";

export interface ToastState {
    message: string;
    type: ToastType;
    visible: boolean;
}

export interface ShowToastPayload {
    message: string;
    type?: ToastType;
}


const toastSlice = createSlice({
    name: "toast",
    initialState: {
        message: "",
        type: "success",
        visible: false,
    } as ToastState,
    reducers:{
        showToast:(state, action: PayloadAction<ShowToastPayload>)=>{
            state.message= action.payload.message;
            state.type = action.payload.type ?? "success";
            state.visible = true;
        },
        hideToast:(state)=>{
            state.visible = false;
        }
    }
})
export const { showToast, hideToast } = toastSlice.actions;
export default toastSlice.reducer;  