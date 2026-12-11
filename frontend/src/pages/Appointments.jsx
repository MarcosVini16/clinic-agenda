import {useState} from 'react';
import NavBar from "../components/NavBar/NavBar";
import AppointmentsTable from "../components/AppointmentsTable/AppointmentsTable";
import AppointmentForm from "../components/AppointmentForm/AppointmentForm";

/**
 * Appointments component for displaying appointments
 */
export default function Appointments() {
    const [showForm, setShowForm] = useState(false);
    const [refreshKey, setRefreshKey] = useState(0);
    return (
        <div className="page">
            <NavBar />
            <main className="container">
                <header className="page-header">
                    <div>
                        <h1>Appointments</h1>
                        <p className="page-subtitle">Schedule and track patient appointments.</p>
                    </div>
                    <button
                        className={showForm ? 'btn btn-secondary' : 'btn btn-primary'}
                        onClick={() => setShowForm(!showForm)}
                    >
                        {showForm ? 'Close' : '+ New Appointment'}
                    </button>
                </header>
                {showForm && (
                    <section className="card">
                        <h2 className="card-title">New appointment</h2>
                        <AppointmentForm onCreated={() => setRefreshKey(k => k + 1)} />
                    </section>
                )}
                <AppointmentsTable refreshKey={refreshKey} />
            </main>
        </div>
    );
}