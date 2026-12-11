import {useNavigate} from 'react-router';
import './NavBar.css';

/**
 * Custom component for navigation buttons
 */
function NavButton({to, children}) {
    const navigate = useNavigate();

    const handleClick = (event) => {
        event.preventDefault();
        navigate(to);
    };

    return (
        <a href={to} onClick={handleClick} className="nav-button">
            {children}
        </a>
    );
}


export default function NavBar() {
    
    return (
            <div className="navbar">
                <NavButton to="/">Home</NavButton>
                <NavButton to="/about">About</NavButton>
                <NavButton to="/appointments">Appointments</NavButton>
                <NavButton to="/patients">Patients</NavButton>
                <NavButton to="/doctors">Doctors</NavButton>
            </div>
        );

}