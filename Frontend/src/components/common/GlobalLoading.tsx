import { jelly } from 'ldrs';
import { useSelector } from 'react-redux';
import '../../styles/loading.scss';

jelly.register();
export const GlobalLoading = () => {
    const isLoading = useSelector((state: any) => { return state.loading.loadingCount > 0 });
    if (!isLoading) return null;
    return (
        <div className="loading-overlay">
            <l-jelly
                size="40"
                speed="0.9"
                color="red"
            ></l-jelly>
        </div>
    )
}