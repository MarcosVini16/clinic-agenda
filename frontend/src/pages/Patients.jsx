import {useState} from 'react';
import NavBar from '../components/NavBar/NavBar';
import PatientsTable from '../components/PatientsTable/PatientsTable';
import PatientForm from '../components/PatientForm/PatientForm';

/**
 * Patients component for displaying and creating patients
 */
export default function Patients() {
    const [showForm, setShowForm] = useState(false);
    const [refreshKey, setRefreshKey] = useState(0);
    return (
        <div className="page">
            <NavBar />
            <main className="container">
                <header className="page-header">
                    <div>
                        <h1>Patients</h1>
                        <p className="page-subtitle">Register and browse the clinic's patients.</p>
                    </div>
                    <button
                        className={showForm ? 'btn btn-secondary' : 'btn btn-primary'}
                        onClick={() => setShowForm(!showForm)}
                    >
                        {showForm ? 'Close' : '+ New Patient'}
                    </button>
                </header>
                {showForm && (
                    <section className="card">
                        <h2 className="card-title">New patient</h2>
                        <PatientForm onCreated={() => setRefreshKey(k => k + 1)} />
                    </section>
                )}
                <PatientsTable refreshKey={refreshKey} />
            </main>
        </div>
    );
}
