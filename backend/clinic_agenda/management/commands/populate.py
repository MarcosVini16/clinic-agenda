from django.core.management.base import BaseCommand
from django.db import transaction
from clinic_agenda.models import Doctor, Patient, Appointment
from faker import Faker

faker = Faker("pt_BR")  # Use Brazilian Portuguese locale for realistic data

class Command(BaseCommand):
    help = 'Populate the clinic agenda with initial data'

    @transaction.atomic # Guarantee that all operations are atomic; if one fails, all changes are rolled back
    def handle(self, *args, **options):
        # Erase existing data
        Appointment.objects.all().delete()
        Doctor.objects.all().delete()
        Patient.objects.all().delete()
        
        # Create doctors
        specialties = ['Cardiologist', 'Dermatologist', 'Neurologist', 'Pediatrician', 'General Practitioner']
        for _ in range(10):  # Create 10 doctors
            doctor = Doctor(
                name=faker.name(),
                crm=f"CRM/{faker.estado_sigla()} {faker.numerify('######')}", # total of CRM + / + XX + SPACE + 6 digits = 13 characters (gotta update the max_length of crm field in Doctor model to 13)
                specialty=faker.random_element(elements=specialties),
            )
            doctor.full_clean()  # Validate the doctor instance before saving
            doctor.save()

        # Create patients
        for _ in range(50):  # Create 50 patients
            patient = Patient(
                name=faker.name(),
                cpf=faker.cpf().replace('.', '').replace('-', ''),  # Remove formatting for CPF (respecting the 11-digit requirement)
                date_of_birth=faker.date_of_birth(minimum_age=0, maximum_age=100),
                phone_number=faker.phone_number(),
            )
            patient.full_clean()  # Validate the patient instance before saving
            patient.save()

        self.stdout.write(self.style.SUCCESS('Successfully populated the clinic agenda'))