import {
    ThemeContext
} from '../contexts/ThemeContext';
import {
    useContext
} from 'react';

function useTheme() {
    const themeContext = useContext(ThemeContext);

    if (themeContext === null) {
        throw new Error('Ti sei scordato Nedo in cima');
    }

    return themeContext;
}

export default useTheme;