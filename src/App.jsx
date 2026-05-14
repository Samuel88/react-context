import { ThemeProvider } from "./contexts/ThemeContext";
import { ProductProvider } from "./contexts/ProductContext";
import { BrowserRouter, Route, Routes } from "react-router";

import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import ProductSingle from './pages/ProductSingle';
import NotFound from './pages/NotFound';

// I Provider vanno posizionati ALLA SORGENTE del canale —
// avvolgono l'intera app così che ogni componente, a qualsiasi profondità,
// possa "pescare" i dati con useTheme() o useProducts().
//
// Se spostiamo un Provider più in basso nell'albero, solo i suoi figli
// potranno accedere a quel canale — gli altri vedrebbero null.
function App() {
    return (
        <ThemeProvider>        {/* ← sorgente del canale tema */}
            <ProductProvider> {/* ← sorgente del canale prodotti */}
                <BrowserRouter>
                    <Routes>
                        <Route Component={MainLayout}>
                            <Route index Component={Home} />
                            <Route path="/products/:productId" Component={ProductSingle} />
                            <Route path="*" Component={NotFound} />
                        </Route>
                    </Routes>
                </BrowserRouter>
            </ProductProvider>
        </ThemeProvider>
    );
}

export default App;
