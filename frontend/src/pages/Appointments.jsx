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
        <div>
            <NavBar />
            <h1>Appointments</h1>
            <button className="form-toggle-btn" onClick={() => setShowForm(!showForm)}>
                {showForm ? 'Hide Form' : 'Show Form'}
            </button>
            {showForm && <AppointmentForm onCreated={() => setRefreshKey(k => k + 1)} />}
            <AppointmentsTable refreshKey={refreshKey} />
        </div>
    );
}