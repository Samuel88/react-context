import { useNavigate, useParams } from "react-router";
import { useEffect } from "react";
import useProducts from "../hooks/useProducts";

// ProductSingle pesca products, setProducts e addToCart dal ProductContext.
// Se products è vuoto (accesso diretto all'URL senza passare dalla Home),
// fa un fetch di fallback per popolare il context — i dati rimangono
// disponibili nel canale per eventuali navigazioni successive.
function ProductSingle() {
    const { productId } = useParams();
    const { products, setProducts, addToCart } = useProducts();
    const navigate = useNavigate();

    const productIdReal = parseInt(productId);

    useEffect(() => {
        if (products.length === 0) {
            fetch('https://fakestoreapi.com/products')
                .then(res => res.json())
                .then(json => {
                    setProducts(json.map(product => ({ ...product, qty: 5 })));
                });
        }
    }, [products]);

    if (isNaN(productIdReal)) {
        return (
            <div className="container py-5 text-center">
                <p className="text-danger fs-5">ID prodotto non valido.</p>
                <button className="btn btn-secondary" onClick={() => navigate("/")}>
                    ← Torna al catalogo
                </button>
            </div>
        );
    }

    const product = products.find(p => p.id === productIdReal);

    if (!product) {
        return (
            <div className="container py-5 text-center">
                <p className="text-muted fs-5">Prodotto non trovato.</p>
                <button className="btn btn-secondary" onClick={() => navigate("/")}>
                    ← Torna al catalogo
                </button>
            </div>
        );
    }

    return (
        <div className="container py-4">
            <button className="btn btn-link ps-0 mb-4" onClick={() => navigate("/")}>
                ← Torna al catalogo
            </button>

            <div className="row g-4 align-items-start">
                <div className="col-md-5 text-center">
                    <img
                        src={product.image}
                        alt={product.title}
                        className="img-fluid"
                        style={{ maxHeight: "320px", objectFit: "contain" }}
                    />
                </div>

                <div className="col-md-7">
                    <span className="badge bg-secondary mb-2">{product.category}</span>
                    <h3 className="mb-3">{product.title}</h3>
                    <p className="text-muted mb-3">{product.description}</p>
                    <p className="fs-3 fw-bold mb-3">${product.price}</p>

                    {product.qty < 6 && (
                        <div className="alert alert-warning py-2 mb-3">
                            ⚠️ Ultimi pezzi disponibili!
                        </div>
                    )}

                    <button
                        className="btn btn-primary"
                        onClick={() => addToCart(product.id)}
                    >
                        Aggiungi al carrello
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ProductSingle;