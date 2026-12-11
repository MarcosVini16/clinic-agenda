import {useState} from 'react';
import {createPatient} from '../../services/patients';

const EMPTY_FORM = {
    name: '',
    cpf: '',
    date_of_birth: '',
    phone_number: '',
};

export default function PatientForm({onCreated}) {
    const [formData, setFormData] = useState(EMPTY_FORM);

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
            // Backend stores CPF as 11 digits only, so strip any mask (dots/dash)
            await createPatient({
                ...formData,
                cpf: formData.cpf.replace(/\D/g, ''),
            });
            alert('Patient created successfully!');
            onCreated?.();
            setFormData(EMPTY_FORM);
        } catch (error) {
            console.error('Error creating patient:', error);
            alert('Failed to create patient. Please try again.');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="form">
            <div className="field">
                <label htmlFor="name">Name</label>
                <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} maxLength={50} required />
            </div>
            <div className="field">
                <label htmlFor="cpf">CPF</label>
                <input
                    type="text"
                    id="cpf"
                    name="cpf"
                    value={formData.cpf}
                    onChange={handleChange}
                    placeholder="000.000.000-00"
                    pattern="\d{3}\.?\d{3}\.?\d{3}-?\d{2}"
                    title="CPF must have 11 digits"
                    required
                />
            </div>
            <div className="field">
                <label htmlFor="date_of_birth">Birth Date</label>
                <input type="date" id="date_of_birth" name="date_of_birth" value={formData.date_of_birth} onChange={handleChange} required />
            </div>
            <div className="field">
                <label htmlFor="phone_number">Phone Number</label>
                <input
                    type="tel"
                    id="phone_number"
                    name="phone_number"
                    value={formData.phone_number}
                    onChange={handleChange}
                    minLength={10}
                    maxLength={20}
                    required
                />
            </div>
            <div className="form-actions">
                <button type="submit" className="btn btn-primary">Create Patient</button>
            </div>
        </form>
    );
}
