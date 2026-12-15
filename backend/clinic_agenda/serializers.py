import datetime

from django.utils import timezone
from rest_framework import serializers

from .models import Doctor, Patient, Appointment


class DoctorSerializer(serializers.ModelSerializer):
    class Meta:
        model = Doctor
        fields = '__all__'


class PatientSerializer(serializers.ModelSerializer):
    class Meta:
        model = Patient
        fields = '__all__'

    def to_representation(self, instance):
        representation = super().to_representation(instance)
        if representation.get("cpf"):
            cpf: str = representation["cpf"]
            representation["cpf"] = "*" * 9 + cpf[-2:]
        return representation


class AppointmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Appointment
        fields = '__all__'

    def validate(self, attrs):
        # DRF's ModelSerializer does not call Model.clean(), so the
        # "no appointments in the past" rule has to be enforced here too.
        attrs = super().validate(attrs)

        # On partial updates (PATCH) fall back to the stored values.
        date = attrs.get("date", getattr(self.instance, "date", None))
        time = attrs.get("time", getattr(self.instance, "time", None))
        date_or_time_changed = self.instance is None or "date" in attrs or "time" in attrs

        if date and time and date_or_time_changed:
            appointment_datetime = timezone.make_aware(datetime.datetime.combine(date, time))
            if appointment_datetime < timezone.now():
                raise serializers.ValidationError(
                    {"date": "Appointment date and time cannot be in the past."}
                )
        return attrs
