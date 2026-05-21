

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { hideToast } from "../../redux/slices/toastSlice";
import "../../styles/toast.scss";

const AUTO_HIDE_MS = 3000;

const Toast = () => {
    const dispatch = useAppDispatch();
    const { message, type, visible } = useAppSelector((state) => state.toast);

    useEffect(() => {
        if (!visible) return;
        const timer = window.setTimeout(() => dispatch(hideToast()), AUTO_HIDE_MS);
        return () => window.clearTimeout(timer);
    }, [visible, dispatch]);

    if (!visible) return null;

    const variant = type === "error" ? "danger" : type;

    return (
        <div className="toast-fixed" aria-live="polite" aria-atomic="true">
            <div className={`toast-box alert alert-${variant} d-flex align-items-center justify-content-between`} role="alert">
                <div className="toast-message">{message}</div>
                <button
                    type="button"
                    className="btn-close"
                    aria-label="Close"
                    onClick={() => dispatch(hideToast())}
                />
            </div>
        </div>
    );
};

export default Toast;