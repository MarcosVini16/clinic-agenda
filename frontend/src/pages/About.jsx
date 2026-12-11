import NavBar from "../components/NavBar/NavBar";

export default function About() {
    return (
        <div className="page">
            <NavBar />
            <main className="container">
                <section className="card hero">
                    <span className="hero-eyebrow">About</span>
                    <h1>About the Clinic Agenda</h1>
                    <p>This application is designed to help manage appointments efficiently.</p>
                </section>
            </main>
        </div>
    );
}
