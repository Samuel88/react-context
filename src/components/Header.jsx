import { Link } from "react-router";
import ThemeButton from "./ThemeButton";
import useTheme from "../hooks/useTheme";
import useProducts from "../hooks/useProducts";

// Header pesca da DUE canali diversi:
// - appName dal ThemeContext (nome dell'app)
// - cartProducts dal ProductContext (articoli nel carrello)
// Questo dimostra che un singolo componente può consumare più context.
function Header() {
    const { appName } = useTheme();
    const { cartProducts } = useProducts();

    // Somma tutte le qty per mostrare il totale pezzi nel carrello
    const cartTotal = cartProducts.reduce((acc, p) => acc + p.qty, 0);

    return (
        <nav className="navbar border-bottom px-3 py-2">
            <Link className="navbar-brand fw-bold" to="/">{appName}</Link>

            <div className="ms-auto d-flex align-items-center gap-3">
                <ThemeButton />
                {cartTotal > 0 && (
                    <span className="badge bg-danger fs-6">
                        🛒 {cartTotal}
                    </span>
                )}
            </div>
        </nav>
    );
}

export default Header;