import {useState} from 'react';
import {createDoctor} from '../../services/doctors';

const EMPTY_FORM = {
    name: '',
    crm: '',
    specialty: '',
};

export default function DoctorForm({onCreated}) {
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
            await createDoctor(formData);
            alert('Doctor created successfully!');
            onCreated?.();
            setFormData(EMPTY_FORM);
        } catch (error) {
            console.error('Error creating doctor:', error);
            alert('Failed to create doctor. Please try again.');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="form">
            <div className="field">
                <label htmlFor="name">Name</label>
                <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} maxLength={50} required />
            </div>
            <div className="field">
                <label htmlFor="crm">CRM</label>
                <input
                    type="text"
                    id="crm"
                    name="crm"
                    value={formData.crm}
                    onChange={handleChange}
                    minLength={13}
                    maxLength={13}
                    title="CRM must have exactly 13 characters"
                    required
                />
            </div>
            <div className="field">
                <label htmlFor="specialty">Specialty</label>
                <input type="text" id="specialty" name="specialty" value={formData.specialty} onChange={handleChange} maxLength={50} required />
            </div>
            <div className="form-actions">
                <button type="submit" className="btn btn-primary">Create Doctor</button>
            </div>
        </form>
    );
}
