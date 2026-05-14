import ThemeButton from "./ThemeButton";

import useTheme from "../hooks/useTheme";
import useProducts from "../hooks/useProducts";

function Header() {

    const { appName } = useTheme();
    const { cartProducts } = useProducts();

    return (
        <div>
            <h1>{appName}</h1>
            <ThemeButton />
            {cartProducts.length > 0 && <p>Hai {cartProducts.length} prodotto/i nel carrello </p>}
            {JSON.stringify(cartProducts)}
        </div>
    )
}
export default Header;