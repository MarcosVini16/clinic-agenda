import {useState, useEffect} from 'react';
import {getPatients} from '../../services/patients';

export default function PatientList() {
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchPatients() {
            console.log('Fetching patients...');
            try {
                const data = await getPatients();
                setPatients(data);
                console.log('Fetched patients:', data);
            } catch (error) {
                console.error('Error fetching patients:', error);
                setError(error);
            } finally {
                setLoading(false);
            }
        }

        fetchPatients();
    }, []);

    if (loading) {
        return <div>Loading patients...</div>;
    }

    if (error) {
        return <div>Error loading patients. Please try again later.</div>;
    }

    return (
        <div className="patient-list">
            <ul>
                {patients.map((patient) => (
                    <li key={patient.id}>
                        {patient.first_name} {patient.last_name}
                    </li>
                ))}
            </ul>
        </div>
    );
}