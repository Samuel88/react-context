import { Outlet } from "react-router";
import Header from "../components/Header";
import useTheme from "../hooks/useTheme";

// MainLayout è il posto giusto per applicare il tema:
// - ha accesso al ThemeContext tramite useTheme()
// - avvolge tutte le pagine, quindi il tema si applica globalmente
// data-bs-theme="dark"|"light" è l'attributo nativo di Bootstrap 5.3
// che attiva automaticamente il color scheme su tutti i componenti Bootstrap.
function MainLayout() {
    const { theme } = useTheme();

    return (
        <div data-bs-theme={theme} className="min-vh-100 d-flex flex-column bg-body text-body">
            <Header />
            <main className="flex-grow-1">
                <Outlet />
            </main>
            <footer className="py-3 text-center border-top mt-auto">
                <small className="text-muted">React Context API — Esempio didattico</small>
            </footer>
        </div>
    );
}

export default MainLayout;