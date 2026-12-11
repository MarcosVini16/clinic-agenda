import {useState, useEffect} from 'react';
import {createAppointment} from '../../services/appointments';
import {getDoctors} from '../../services/doctors';
import {getPatients} from '../../services/patients';

export default function AppointmentForm({onCreated}) {
    const [doctors, setDoctors] = useState([]);
    const [patients, setPatients] = useState([]);
    const [formData, setFormData] = useState({
        doctor: '',
        patient: '',
        date: '',
        time: '',
        status: 'Scheduled' // Default status
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchData() {
            try {
                const doctorsData = await getDoctors();
                const patientsData = await getPatients();
                setDoctors(doctorsData);
                setPatients(patientsData);
            } catch (error) {
                console.error('Error fetching data:', error);
                setError(error);
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, []);

    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await createAppointment(formData);
            alert('Appointment created successfully!');
            onCreated?.();
            setFormData({
                doctor: '',
                patient: '',
                date: '',
                time: '',
                status: 'Scheduled'
            });
        } catch (error) {
            console.error('Error creating appointment:', error);
            alert('Failed to create appointment. Please try again.');
        }
    };

    if (loading) {
        return <div className="state">Loading...</div>;
    }

    if (error) {
        return <div className="state state--error">Error loading data. Please try again later.</div>;
    }

    return (
        <form onSubmit={handleSubmit} className="form">
            <div className="field">
                <label htmlFor="doctor">Doctor</label>
                <select id="doctor" name="doctor" value={formData.doctor} onChange={handleChange} required>
                    <option value="">Select a doctor</option>
                    {doctors.map(doctor => (
                        <option key={doctor.id} value={doctor.id}>{doctor.name}</option>
                    ))}
                </select>
            </div>
            <div className="field">
                <label htmlFor="patient">Patient</label>
                <select id="patient" name="patient" value={formData.patient} onChange={handleChange} required>
                    <option value="">Select a patient</option>
                    {patients.map(patient => (
                        <option key={patient.id} value={patient.id}>{patient.name}</option>
                    ))}
                </select>
            </div>
            <div className="field">
                <label htmlFor="date">Date</label>
                <input type="date" id="date" name="date" value={formData.date} onChange={handleChange} required />
            </div>
            <div className="field">
                <label htmlFor="time">Time</label>
                <input type="time" id="time" name="time" value={formData.time} onChange={handleChange} required />
            </div>
            <div className="field">
                <label htmlFor="status">Status</label>
                <select id="status" name="status" value={formData.status} onChange={handleChange} required>
                    <option value="Scheduled">Scheduled</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                </select>
            </div>
            <div className="form-actions">
                <button type="submit" className="btn btn-primary">Create Appointment</button>
            </div>
        </form>
    );
}