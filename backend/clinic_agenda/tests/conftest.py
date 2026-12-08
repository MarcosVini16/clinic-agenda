import pytest
import datetime
from clinic_agenda.models import Doctor, Patient, Appointment
from rest_framework.test import APIClient

@pytest.fixture
def sample_doctor():
    """ Creates and returns a sample doctor instance for testing purposes. """
    return Doctor.objects.create(
        name="Dr. John Doe",
        crm="CRM/SP 123456",
        specialty="Cardiologist"
    )

@pytest.fixture
def sample_patient():
    """ Creates and returns a sample patient instance for testing purposes. """
    return Patient.objects.create(
        name="Jane Smith",
        cpf="12345678901",
        date_of_birth=datetime.date(1990, 1, 1),
        phone_number="(11) 91234-5678"
    )

@pytest.fixture
def sample_appointment(sample_doctor, sample_patient):
    """ Creates and returns a sample appointment instance for testing purposes. """
    return Appointment.objects.create(
        doctor=sample_doctor,
        patient=sample_patient,
        date=datetime.date.today() + datetime.timedelta(days=1),  # Appointment for tomorrow
        time=datetime.time(10, 0),  # 10:00 AM
        status="Scheduled"
    )

@pytest.fixture
def api_client():
    """ Provides a DRF APIClient instance for testing API endpoints. """
    return APIClient()