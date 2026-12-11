import {useState, useEffect} from 'react';
import {getPatients} from '../../services/patients';

export default function PatientsTable({refreshKey}) {
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchPatients() {
            try {
                const data = await getPatients();
                setPatients(data);
            } catch (error) {
                console.error('Error fetching patients:', error);
                setError(error);
            } finally {
                setLoading(false);
            }
        }

        fetchPatients();
    }, [refreshKey]);

    const formatCPF = (cpf) => {
        // Accepts digits or mask asterisks. Example: *********43 -> ***.***.***-43
        return cpf.replace(/^([\d*]{3})([\d*]{3})([\d*]{3})([\d*]{2})$/, '$1.$2.$3-$4');
    }

    const formatDate = (dateString) => { // Format date to Brazilian format (DD/MM/YYYY)
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('pt-BR');
    }
    
    if (loading) {
        return <div className="card state">Loading patients...</div>;
    }

    if (error) {
        return <div className="card state state--error">Error loading patients. Please try again later.</div>;
    }

    if (patients.length === 0) {
        return <div className="card state">No patients registered yet.</div>;
    }

    return (
        <div className="card card--flush">
            <div className="table-wrapper">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>CPF</th>
                            <th>Birth Date</th>
                            <th>Phone Number</th>
                        </tr>
                    </thead>
                    <tbody>
                        {patients.map((patient) => (
                            <tr key={patient.id}>
                                <td>{patient.name}</td>
                                <td className="mono">{formatCPF(patient.cpf)}</td>
                                <td>{formatDate(patient.date_of_birth)}</td>
                                <td>{patient.phone_number}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}