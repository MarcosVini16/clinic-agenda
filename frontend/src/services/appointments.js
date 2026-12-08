import {apiFetch} from './api';

export function getAppointments() {
    return apiFetch('/appointments/');
}

export function getAppointment(id) {
    return apiFetch(`/appointments/${id}/`);
}

export function createAppointment(appointmentData) {
    return apiFetch('/appointments/', {
        method: 'POST',
        body: JSON.stringify(appointmentData),
    });
}

export function updateAppointment(id, appointmentData) {
    return apiFetch(`/appointments/${id}/`, {
        method: 'PATCH',
        body: JSON.stringify(appointmentData),
    });
}

export function deleteAppointment(id) {
    return apiFetch(`/appointments/${id}/`, {
        method: 'DELETE',
    });
}