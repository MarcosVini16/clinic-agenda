import { apiFetch } from "./api";

import { apiFetch } from './api';

export function getDoctors() {
    return apiFetch('/doctors/');
}

export function getDoctor(id) {
    return apiFetch(`/doctors/${id}/`);
}

export function createDoctor(doctorData) {
    return apiFetch('/doctors/', {
        method: 'POST',
        body: JSON.stringify(doctorData),
    });
}

export function updateDoctor(id, doctorData) {
    return apiFetch(`/doctors/${id}/`, {
        method: 'PATCH',
        body: JSON.stringify(doctorData),
    });
}

export function deleteDoctor(id) {
    return apiFetch(`/doctors/${id}/`, {
        method: 'DELETE',
    });
}