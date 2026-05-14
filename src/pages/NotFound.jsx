import { Link } from "react-router";

function NotFound() {
    return (
        <div className="container py-5 text-center">
            <h1 className="display-1 fw-bold">404</h1>
            <p className="lead mb-4">Pagina non trovata.</p>
            <Link className="btn btn-primary" to="/">Torna al catalogo</Link>
        </div>
    );
}

export default NotFound;