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
        <div className="patients">
            <NavBar />
            <h1>Patients</h1>
            <button className="form-toggle-btn" onClick={() => setShowForm(!showForm)}>
                {showForm ? 'Hide Form' : 'Show Form'}
            </button>
            {showForm && <PatientForm onCreated={() => setRefreshKey(k => k + 1)} />}
            <PatientsTable refreshKey={refreshKey} />
        </div>
    );
}
