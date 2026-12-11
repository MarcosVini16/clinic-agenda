import NavBar from "../components/NavBar/NavBar";

export default function NotFound() {
    return (
        <div className="page">
            <NavBar />
            <main className="container">
                <section className="card hero">
                    <span className="hero-eyebrow">Error 404</span>
                    <h1>Page Not Found</h1>
                    <p>The page you are looking for does not exist.</p>
                </section>
            </main>
        </div>
    );
}
