from django.db import models
from django.core.validators import MinLengthValidator

# Create your models here.
class Doctor(models.Model):
    name = models.CharField(max_length=50)
    crm = models.CharField(max_length=6, unique=True, validators=[MinLengthValidator(6)])
    specialty = models.CharField(max_length=50)

class Patient(models.Model):
    name = models.CharField(max_length=50)
    cpf = models.CharField(max_length=11, unique=True, validators=[MinLengthValidator(11)])
    date_of_birth = models.DateField()
    phone_number = models.CharField(max_length=15, validators=[MinLengthValidator(10)])

class Appointment(models.Model):
    doctor = models.ForeignKey(Doctor, on_delete=models.CASCADE)
    patient = models.ForeignKey(Patient, on_delete=models.CASCADE)
    date = models.DateField()
    time = models.TimeField()
    status = models.CharField(max_length=20, choices=[('Scheduled', 'Scheduled'), ('Completed', 'Completed'), ('Cancelled', 'Cancelled')])