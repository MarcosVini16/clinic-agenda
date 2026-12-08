import NavBar from '../components/NavBar/NavBar';
import PatientList from '../components/PatientList/PatientList';

export default function Patients() {
    return (
        <div className="patients">
            <NavBar />
            <h1>Patients</h1>
            <PatientList />
        </div>
    );
}