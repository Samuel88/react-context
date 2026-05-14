import { useEffect } from 'react';
import useProducts from '../hooks/useProducts';

function Main() {
    const { products, setProducts } = useProducts();

    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
            .then(response => {
                return response.json();
            })
            .then(json => {
                setProducts(json);
            });
    }, []);


    return (
        <div>
            <h1>Lista prodotti</h1>
            <p>
                {JSON.stringify(products)}
            </p>
        </div>
    )
}
export default Main;