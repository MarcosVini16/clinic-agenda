import pytest

pytestmark = pytest.mark.django_db  # Ensure that the database is available for tests

def test_api_root(api_client):
    """ Test the API root endpoint. """
    response = api_client.get('/api/')
    assert response.status_code == 200
    assert 'appointments' in response.data
    assert 'doctors' in response.data
    assert 'patients' in response.data

def test_appointments_list(api_client):
    """ Test the appointments list endpoint. """
    response = api_client.get('/api/appointments/')
    assert response.status_code == 200
    assert isinstance(response.data, list)

def test_doctors_list(api_client):
    """ Test the doctors list endpoint. """
    response = api_client.get('/api/doctors/')
    assert response.status_code == 200
    assert isinstance(response.data, list)

def test_patients_list(api_client):
    """ Test the patients list endpoint. """
    response = api_client.get('/api/patients/')
    assert response.status_code == 200
    assert isinstance(response.data, list)

def test_create_appointment(api_client, sample_doctor, sample_patient):
    """ Test creating a new appointment. """
    data = {
        "doctor": sample_doctor.id,
        "patient": sample_patient.id,
        "date": "2028-12-01",
        "time": "10:00:00",
        "status": "Scheduled"
    }
    response = api_client.post('/api/appointments/', data, format='json')
    assert response.status_code == 201
    assert response.data['doctor'] == sample_doctor.id
    assert response.data['patient'] == sample_patient.id
    assert response.data['status'] == "Scheduled"

def _appointment_payload(doctor, patient, **overrides):
    data = {
        "doctor": doctor.id,
        "patient": patient.id,
        "date": "2028-12-01",
        "time": "10:00:00",
        "status": "Scheduled",
    }
    data.update(overrides)
    return data


def test_create_appointment_in_the_past_is_rejected(api_client, sample_doctor, sample_patient):
    """ The API must reject appointments in the past, not only Model.full_clean(). """
    data = _appointment_payload(sample_doctor, sample_patient, date="2020-01-01")
    response = api_client.post('/api/appointments/', data, format='json')
    assert response.status_code == 400
    assert "date" in response.data


def test_double_booking_is_rejected(api_client, sample_doctor, sample_patient):
    """ A doctor cannot have two active appointments at the same date and time. """
    data = _appointment_payload(sample_doctor, sample_patient)
    assert api_client.post('/api/appointments/', data, format='json').status_code == 201
    response = api_client.post('/api/appointments/', data, format='json')
    assert response.status_code == 400


def test_cancelled_appointment_frees_the_slot(api_client, sample_doctor, sample_patient):
    """ A cancelled appointment does not block a new one at the same slot. """
    cancelled = _appointment_payload(sample_doctor, sample_patient, status="Cancelled")
    assert api_client.post('/api/appointments/', cancelled, format='json').status_code == 201
    data = _appointment_payload(sample_doctor, sample_patient)
    assert api_client.post('/api/appointments/', data, format='json').status_code == 201


def test_patient_cpf_is_masked(api_client, sample_patient):
    """ Only the last 2 digits of the CPF are exposed by the API. """
    response = api_client.get(f'/api/patients/{sample_patient.id}/')
    assert response.status_code == 200
    assert response.data["cpf"] == "*********01"
