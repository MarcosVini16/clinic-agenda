import { Routes, Route } from 'react-router';

import Home from './pages/Home';
import About from './pages/About';
import Appointments from './pages/Appointments';
import Patients from './pages/Patients';
import NotFound from './pages/NotFound';

function App() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/appointments" element={<Appointments />} />
            <Route path="/patients" element={<Patients />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}

export default App;