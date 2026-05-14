import { Navigate, useNavigate, useParams } from "react-router";
import useProducts from "../hooks/useProducts";
import { useEffect } from "react";

function ProductSingle() {
    const { productId } = useParams();
    const { products, setProducts, addToCart } = useProducts();
    const navigate = useNavigate();

    const productIdReal = parseInt(productId);

    useEffect(() => {
        if (products.length === 0) {
            fetch('https://fakestoreapi.com/products')
                .then(response => {
                    return response.json();
                })
                .then(json => {
                    const dataWithQty = json.map((product, index, array) => {
                        return {
                            ...product,
                            qty: 5,
                            prevId: null,
                            nextId: null
                        }
                    });

                    setProducts(dataWithQty);
                });
        }
    }, [products]);


    if (isNaN(productIdReal)) {
        return <h1>
            Prodotto con id non corretto
        </h1>
    }

    const productFound = products.find(product => {
        console.log(product.id, productIdReal, product.id === productIdReal);
        return product.id === productIdReal;
    });

    if (productFound === undefined) {
        return <h1>Prodotto non trovato</h1>
        //<Navigate to="/not-found" />
    }

    return (
        <div>
            <div className="card h-100">
                <img
                    src={productFound.image}
                    className="card-img-top"
                    alt={productFound.title}
                    style={{ objectFit: "contain", height: "200px" }}
                />
                <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{productFound.title}</h5>
                    <p className="card-text flex-grow-1">{productFound.category}</p>
                    <span className="fw-bold mb-2">${productFound.price}</span>
                    <button className="btn btn-primary mt-auto" onClick={() => {
                        addToCart(productFound.id)
                    }}>
                        Aggiungi al carrello
                    </button>
                    {productFound.qty < 6 && <h1>Sono rimaste poche copie del prodotto</h1>}
                    <button className="btn btn-primary mt-auto" onClick={() => {
                        navigate("/")
                    }}>
                        Torna ai prodotti
                    </button>
                </div>
            </div>
        </div>
    )
}
export default ProductSingle;