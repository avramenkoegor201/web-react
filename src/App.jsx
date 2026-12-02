import { useState, useEffect } from "react";
import Header from "./components/Header.jsx";
import Sidenav from "./components/Sidenav.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Contacts from "./pages/Contacts.jsx";

export default function App() {
    const [page, setPage] = useState("home");
    const [theme, setTheme] = useState("light");

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
        document.body.classList.toggle("dark", theme === "dark");
    }, [theme]);

    function toggleTheme() {
        setTheme((prev) => (prev === "light" ? "dark" : "light"));
    }

    return (
        <div className="layout">
            <Header
                onNavigate={setPage}
                theme={theme}
                onToggleTheme={toggleTheme}
            />
            <Sidenav />
            <main className="main">
                {page === "home" && <Home />}
                {page === "about" && <About />}
                {page === "contacts" && <Contacts />}
            </main>
            <Footer />
        </div>
    );
}