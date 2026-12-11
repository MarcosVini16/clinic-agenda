import {useState} from 'react';
import NavBar from '../components/NavBar/NavBar';
import DoctorsTable from '../components/DoctorsTable/DoctorsTable';
import DoctorForm from '../components/DoctorForm/DoctorForm';

/**
 * Doctors component for displaying and creating doctors
 */
export default function Doctors() {
    const [showForm, setShowForm] = useState(false);
    const [refreshKey, setRefreshKey] = useState(0);
    return (
        <div className="page">
            <NavBar />
            <main className="container">
                <header className="page-header">
                    <div>
                        <h1>Doctors</h1>
                        <p className="page-subtitle">Manage the doctors working at the clinic.</p>
                    </div>
                    <button
                        className={showForm ? 'btn btn-secondary' : 'btn btn-primary'}
                        onClick={() => setShowForm(!showForm)}
                    >
                        {showForm ? 'Close' : '+ New Doctor'}
                    </button>
                </header>
                {showForm && (
                    <section className="card">
                        <h2 className="card-title">New doctor</h2>
                        <DoctorForm onCreated={() => setRefreshKey(k => k + 1)} />
                    </section>
                )}
                <DoctorsTable refreshKey={refreshKey} />
            </main>
        </div>
    );
}
