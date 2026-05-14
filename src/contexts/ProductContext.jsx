import { useState } from "react";
import { createContext } from "react";

const ProductContext = createContext(null);

function ProductProvider({ children }) {

    const [products, setProducts] = useState([]);
    const [cartProducts, setCartProducts] = useState([]);

    const addToCart = (productId) => {
        const productFound = cartProducts.find(product => {
            return product.id === productId;
        });

        if (productFound === undefined) { // Non ho trovato il prodotto
            setCartProducts([
                ...cartProducts,
                {
                    id: productId,
                    qty: 1
                }
            ]);
        } else {
            setCartProducts(cartProducts.map(product => {
                if (product.id === productId) {
                    return {
                        ...product,
                        qty: product.qty + 1
                    }
                }
                return product;
            }));
        }
    };

    const value = {
        products,
        setProducts,
        cartProducts,
        addToCart,
    }; // Ciò che getto dalla cima del canale

    return <ProductContext value={value}>
        {children}
    </ProductContext>
}

export {
    ProductContext,
    ProductProvider
}