import {apiFetch} from './api';

export function getPatients() {
    return apiFetch('/patients/');
}

export function getPatient(id) {
    return apiFetch(`/patients/${id}/`);
}

export function createPatient(patientData) {
    return apiFetch('/patients/', {
        method: 'POST',
        body: JSON.stringify(patientData),
    });
}

export function updatePatient(id, patientData) {
    return apiFetch(`/patients/${id}/`, {
        method: 'PATCH',
        body: JSON.stringify(patientData),
    });
}

export function deletePatient(id) {
    return apiFetch(`/patients/${id}/`, {
        method: 'DELETE',
    });
}