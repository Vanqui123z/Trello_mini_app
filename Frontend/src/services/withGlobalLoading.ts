import { store } from "../redux/store";
import { hideLoading, showLoading } from "../redux/slices/loadingSlice";

export async function withGlobalLoading<T>(promiseFactory: () => Promise<T>): Promise<T> {
  store.dispatch(showLoading());
  try {
    return await promiseFactory();
  } finally {
    store.dispatch(hideLoading());
  }
}
