from django.db import models
from django.core.validators import MinLengthValidator
from django.core.exceptions import ValidationError
from django.utils import timezone


# Create your models here.
class Doctor(models.Model):
    name = models.CharField(max_length=50)
    crm = models.CharField(max_length=13, unique=True, validators=[MinLengthValidator(13)])
    specialty = models.CharField(max_length=50)

class Patient(models.Model):
    name = models.CharField(max_length=50)
    cpf = models.CharField(max_length=11, unique=True, validators=[MinLengthValidator(11)])
    date_of_birth = models.DateField()
    phone_number = models.CharField(max_length=20, validators=[MinLengthValidator(10)])

class Appointment(models.Model):
    doctor = models.ForeignKey(Doctor, on_delete=models.CASCADE)
    patient = models.ForeignKey(Patient, on_delete=models.CASCADE)
    date = models.DateField()
    time = models.TimeField()
    status = models.CharField(
        max_length=20, 
        choices=[
            ('Scheduled', 'Scheduled'), 
            ('Completed', 'Completed'), 
            ('Cancelled', 'Cancelled')
        ]
    )

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['doctor', 'date', 'time'],
                condition=~models.Q(status='Cancelled'),
                name='unique_active_doctor_appointment'
            )
        ]
    
    def clean(self):
        super().clean()

        if self.date is None or self.time is None:
            raise ValidationError({
                "date": "Date and time must be provided for the appointment."
            })

        # Ensure the appointment date is not in the past
        appointment_datetime = timezone.make_aware(timezone.datetime.combine(self.date, self.time))

        if appointment_datetime < timezone.now():
            raise ValidationError({
                "date": "Appointment date and time cannot be in the past."
            })
        