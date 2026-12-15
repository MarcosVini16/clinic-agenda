import Navbar from "../components/NavBar/NavBar";

/**
 * Home component for the main page
 */
export default function Home() {
    return (
        <div className="page">
            <Navbar />
            <main className="container">
                <section className="card hero">
                    <span className="hero-eyebrow">Clinic Agenda</span>
                    <h1>Welcome to the Clinic Agenda</h1>
                    <p>Register doctors and patients, then schedule appointments between them. Use the menu above to get started.</p>
                </section>
            </main>
        </div>
    );
}
