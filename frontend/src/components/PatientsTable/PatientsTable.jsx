import {useState, useEffect} from 'react';
import {getPatients} from '../../services/patients';
import './PatientsTable.css';

export default function PatientsTable() {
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
    }, []);

    const formatCPF = (cpf) => {
        return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4'); // Example: 12345678901 -> 123.456.789-01
    }
    
    if (loading) {
        return <div>Loading patients...</div>;
    }

    if (error) {
        return <div>Error loading patients. Please try again later.</div>;
    }

    return (
        <div className="patients-table-div">
            <table className="patients-table">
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
                            <td>{formatCPF(patient.cpf)}</td>
                            <td>{patient.date_of_birth}</td>
                            <td>{patient.phone_number}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}