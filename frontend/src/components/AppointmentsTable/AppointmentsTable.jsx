import {useState, useEffect} from 'react';
import {getAppointments} from '../../services/appointments';
import {getDoctors} from '../../services/doctors';
import {getPatients} from '../../services/patients';

export default function AppointmentsTable({refreshKey}) {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchAppointments() {
            try {
                // Fetch everything in parallel, then resolve names locally
                const [appointmentsData, doctors, patients] = await Promise.all([
                    getAppointments(),
                    getDoctors(),
                    getPatients(),
                ]);

                const doctorNames = Object.fromEntries(doctors.map((d) => [d.id, d.name]));
                const patientNames = Object.fromEntries(patients.map((p) => [p.id, p.name]));

                // DRF serializes ForeignKeys as `doctor` / `patient` (the ids)
                setAppointments(
                    appointmentsData.map((appointment) => ({
                        ...appointment,
                        doctor_name: doctorNames[appointment.doctor] ?? 'Unknown',
                        patient_name: patientNames[appointment.patient] ?? 'Unknown',
                    }))
                );
            } catch (error) {
                console.error('Error fetching appointments:', error);
                setError(error);
            } finally {
                setLoading(false);
            }
        }

        fetchAppointments();
    }, [refreshKey]);

    if (loading) {
        return <div className="card state">Loading appointments...</div>;
    }

    if (error) {
        return <div className="card state state--error">Error loading appointments. Please try again later.</div>;
    }

    if (appointments.length === 0) {
        return <div className="card state">No appointments registered yet.</div>;
    }

    return (
        <div className="card card--flush">
            <div className="table-wrapper">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Patient Name</th>
                            <th>Doctor Name</th>
                            <th>Date</th>
                            <th>Time</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {appointments.map((appointment) => (
                            <tr key={appointment.id}>
                                <td>{appointment.patient_name}</td>
                                <td>{appointment.doctor_name}</td>
                                <td>{appointment.date}</td>
                                <td>{appointment.time}</td>
                                <td>
                                    <span className={`badge badge--${appointment.status?.toLowerCase()}`}>
                                        {appointment.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}