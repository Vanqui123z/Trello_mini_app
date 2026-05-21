import { configureStore } from '@reduxjs/toolkit';
import workspaceReducer from './slices/recentBoardsSlice';
import loadingReducer from './slices/loadingSlice';
import toastReducer from './slices/toastSlice';


export const store = configureStore({
  reducer: {
    toast: toastReducer,
    loading: loadingReducer,
    workspace: workspaceReducer
  },
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch ;