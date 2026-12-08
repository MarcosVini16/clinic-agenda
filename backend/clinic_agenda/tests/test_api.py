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