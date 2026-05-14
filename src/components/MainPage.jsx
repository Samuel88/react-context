import useTheme from '../hooks/useTheme';
import Header from './Header';
import Main from './Main';



function MainPage() {
    const { theme } = useTheme();

    return (
        <div className={theme === 'light' ? 'bg-light' : 'bg-dark'}>
            <Header />
            <Main />
        </div>
    )
}
export default MainPage;