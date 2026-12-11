import {useNavigate, useLocation} from 'react-router';
import './NavBar.css';

/**
 * Custom component for navigation buttons
 */
function NavButton({to, children, className = 'nav-button'}) {
    const navigate = useNavigate();
    const {pathname} = useLocation();
    const isActive = pathname === to;

    const handleClick = (event) => {
        event.preventDefault();
        navigate(to);
    };

    return (
        <a
            href={to}
            onClick={handleClick}
            className={isActive ? `${className} active` : className}
            aria-current={isActive ? 'page' : undefined}
        >
            {children}
        </a>
    );
}


export default function NavBar() {

    return (
            <nav className="navbar">
                <div className="navbar-inner">
                    <NavButton to="/" className="navbar-brand">
                        <span className="navbar-logo" aria-hidden="true">+</span>
                        <span className="navbar-brand-text">Clinic Agenda</span>
                    </NavButton>
                    <div className="navbar-links">
                        <NavButton to="/">Home</NavButton>
                        <NavButton to="/appointments">Appointments</NavButton>
                        <NavButton to="/patients">Patients</NavButton>
                        <NavButton to="/doctors">Doctors</NavButton>
                        <NavButton to="/about">About</NavButton>
                    </div>
                </div>
            </nav>
        );

}
