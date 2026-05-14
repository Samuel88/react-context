import { Link } from "react-router";
import useProducts from "../hooks/useProducts";
import { useEffect  } from "react";

function Home() {
    const { products, setProducts } = useProducts();

    useEffect(() => {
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
    }, []);

    return (
        <div>
            <h1>Lista prodotti</h1>
            <ul>
                {products.map(product => {
                    return <li key={product.id}>
                        <Link to={`/products/${product.id}`}>
                            {product.title}
                        </Link>
                    </li>
                })}
            </ul>
        </div>
    )
}
export default Home;