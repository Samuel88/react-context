import { Link } from "react-router";
import { useEffect } from "react";
import useProducts from "../hooks/useProducts";

// Home pesca products e setProducts dal ProductContext tramite useProducts().
// Fa il fetch UNA SOLA VOLTA al montaggio e salva i dati nel context:
// così ProductSingle può riusarli senza fare un secondo fetch.
function Home() {
    const { products, setProducts } = useProducts();

    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
            .then(res => res.json())
            .then(json => {
                setProducts(json.map(product => ({ ...product, qty: 5 })));
            });
    }, []);

    return (
        <div className="container py-4">
            <h2 className="mb-4">Catalogo prodotti</h2>

            {products.length === 0 && (
                <p className="text-muted">Caricamento in corso…</p>
            )}

            <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-3">
                {products.map(product => (
                    <div className="col" key={product.id}>
                        <div className="card h-100">
                            <img
                                src={product.image}
                                className="card-img-top p-3"
                                alt={product.title}
                                style={{ objectFit: "contain", height: "160px" }}
                            />
                            <div className="card-body d-flex flex-column">
                                <h6 className="card-title">{product.title}</h6>
                                <p className="card-text text-muted small mb-2">{product.category}</p>
                                <span className="fw-bold mb-3">${product.price}</span>
                                <Link
                                    className="btn btn-outline-primary btn-sm mt-auto"
                                    to={`/products/${product.id}`}
                                >
                                    Dettaglio
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Home;