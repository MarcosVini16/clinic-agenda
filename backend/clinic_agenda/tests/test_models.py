import pytest
import datetime
from clinic_agenda.models import Doctor, Patient, Appointment

pytestmark = pytest.mark.django_db  # Ensure that the database is available for tests

def test_sample_doctor(sample_doctor):
    assert sample_doctor.name == "Dr. John Doe"
    assert sample_doctor.crm == "CRM/SP 123456"
    assert sample_doctor.specialty == "Cardiologist"

def test_sample_patient(sample_patient):
    assert sample_patient.name == "Jane Smith"
    assert sample_patient.cpf == "12345678901"
    assert sample_patient.date_of_birth == datetime.date(1990, 1, 1)
    assert sample_patient.phone_number == "(11) 91234-5678"

def test_sample_appointment(sample_appointment, sample_doctor, sample_patient):
    assert sample_appointment.doctor == sample_doctor
    assert sample_appointment.patient == sample_patient
    assert sample_appointment.date == datetime.date.today() + datetime.timedelta(days=1)
    assert sample_appointment.time == datetime.time(10, 0)
    assert sample_appointment.status == "Scheduled"

def test_appointment_in_past(sample_doctor, sample_patient):
    past_date = datetime.date.today() - datetime.timedelta(days=1)
    past_time = datetime.time(10, 0)
    
    with pytest.raises(Exception) as excinfo:
        appointment = Appointment(
            doctor=sample_doctor,
            patient=sample_patient,
            date=past_date,
            time=past_time,
            status="Scheduled"
        )
        appointment.full_clean()  # This should raise a ValidationError due to the past date
        
    assert "Appointment date and time cannot be in the past." in str(excinfo.value)