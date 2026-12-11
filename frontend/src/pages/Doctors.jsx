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
        <div className="doctors">
            <NavBar />
            <h1>Doctors</h1>
            <button className="form-toggle-btn" onClick={() => setShowForm(!showForm)}>
                {showForm ? 'Hide Form' : 'Show Form'}
            </button>
            {showForm && <DoctorForm onCreated={() => setRefreshKey(k => k + 1)} />}
            <DoctorsTable refreshKey={refreshKey} />
        </div>
    );
}
