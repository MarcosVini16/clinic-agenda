import {useState, useEffect} from 'react';
import {getDoctors} from '../../services/doctors';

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
        return <div className="card state">Loading doctors...</div>;
    }

    if (error) {
        return <div className="card state state--error">Error loading doctors. Please try again later.</div>;
    }

    if (doctors.length === 0) {
        return <div className="card state">No doctors registered yet.</div>;
    }

    return (
        <div className="card card--flush">
            <div className="table-wrapper">
                <table className="data-table">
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
                                <td className="mono">{doctor.crm}</td>
                                <td>{doctor.specialty}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
