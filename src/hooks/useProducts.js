import { useContext } from "react";
import { ProductContext } from "../contexts/ProductContext";

function useProducts() {
    const value = useContext(ProductContext);

    if (value === null) {
        throw new Error('ProductProvider mancante');
    }

    return value;
}

export default useProducts;