from django.core.management.base import BaseCommand
from clinic_agenda.models import Doctor, Patient, Appointment
from faker import Faker

faker = Faker("pt_BR")  # Use Brazilian Portuguese locale for realistic data

class Command(BaseCommand):
    help = 'Populate the clinic agenda with initial data'

    def handle(self, *args, **options):
        # Erase existing data
        Doctor.objects.all().delete()
        Patient.objects.all().delete()
        Appointment.objects.all().delete()

        # Create doctors
        specialties = ['Cardiologist', 'Dermatologist', 'Neurologist', 'Pediatrician', 'General Practitioner']
        for _ in range(10):  # Create 10 doctors
            Doctor.objects.create(
                name=faker.name(),
                crm=f"CRM/{faker.estado_sigla()} {faker.numerify('######')}",
                specialty=faker.random_element(elements=specialties),
            )

        # Create patients
        for _ in range(50):  # Create 50 patients
            Patient.objects.create(
                name=faker.name(),
                cpf=faker.cpf(),
                date_of_birth=faker.date_of_birth(minimum_age=0, maximum_age=100),
                phone_number=faker.phone_number(),
            )

        self.stdout.write(self.style.SUCCESS('Successfully populated the clinic agenda'))