import {useState, useEffect} from 'react';
import {getDoctors} from '../../services/doctors';
import './DoctorsTable.css';

export default function DoctorsTable({refreshKey}) {
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchDoctors() {
            try {
                const data = await getDoctors();
                setDoctors(data);
            } catch (error) {
                console.error('Error fetching doctors:', error);
                setError(error);
            } finally {
                setLoading(false);
            }
        }

        fetchDoctors();
    }, [refreshKey]);

    if (loading) {
        return <div>Loading doctors...</div>;
    }

    if (error) {
        return <div>Error loading doctors. Please try again later.</div>;
    }

    return (
        <div className="doctors-table-div">
            <table className="doctors-table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>CRM</th>
                        <th>Specialty</th>
                    </tr>
                </thead>
                <tbody>
                    {doctors.map((doctor) => (
                        <tr key={doctor.id}>
                            <td>{doctor.name}</td>
                            <td>{doctor.crm}</td>
                            <td>{doctor.specialty}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
