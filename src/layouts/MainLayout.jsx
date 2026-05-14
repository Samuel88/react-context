import { Outlet } from "react-router";
import Header from "../components/Header";

function MainLayout() {
    return (
        <>
            <header>
                <Header />
            </header>
            <Outlet />
            <footer>
                <h1>
                    Made with hate to class #154
                </h1>
            </footer>
        </>
    )
}
export default MainLayout;