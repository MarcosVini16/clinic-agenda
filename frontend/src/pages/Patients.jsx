import NavBar from '../components/NavBar/NavBar';
import PatientsTable from '../components/PatientsTable/PatientsTable';

export default function Patients() {
    return (
        <div className="patients">
            <NavBar />
            <h1>Patients</h1>
            <PatientsTable />
        </div>
    );
}