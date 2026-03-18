from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    class Roles(models.TextChoices):
        ADMIN = "ADMIN", "Administrador"
        TEACHER = "TEACHER", "Professor"
        PARENT = "PARENT", "Encarregado"
        STUDENT = "STUDENT", "Estudante"

    role = models.CharField(
        max_length=20,
        choices=Roles.choices,
        default=Roles.STUDENT,
    )


class Student(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name="student")
    full_name = models.CharField(max_length=150)
    birth_date = models.DateField(null=True, blank=True)
    grade = models.CharField(max_length=20, help_text="Classe / Série")
    guardian = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="children",
        limit_choices_to={"role": User.Roles.PARENT},
    )

    def __str__(self) -> str:
        return self.full_name


class EnrollmentRequest(models.Model):
    class Status(models.TextChoices):
        PENDING = "PENDING", "Pendente"
        APPROVED = "APPROVED", "Aprovada"
        REJECTED = "REJECTED", "Rejeitada"

    full_name = models.CharField(max_length=150)
    guardian_name = models.CharField(max_length=150)
    guardian_email = models.EmailField()
    grade_requested = models.CharField(max_length=20)
    notes = models.TextField(blank=True)
    status = models.CharField(
        max_length=20, choices=Status.choices, default=Status.PENDING
    )
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self) -> str:
        return f"{self.full_name} - {self.grade_requested}"


class AcademicRecord(models.Model):
    student = models.ForeignKey(
        Student, on_delete=models.CASCADE, related_name="records"
    )
    subject = models.CharField(max_length=100)
    term = models.CharField(max_length=50, help_text="Período / Trimestre")
    score = models.DecimalField(max_digits=5, decimal_places=2)
    teacher = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        related_name="given_scores",
        limit_choices_to={"role": User.Roles.TEACHER},
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ("student", "subject", "term")

    def __str__(self) -> str:
        return f"{self.student.full_name} - {self.subject} ({self.term})"


class Task(models.Model):
    class TargetRole(models.TextChoices):
        TEACHER = "TEACHER", "Professor"
        PARENT = "PARENT", "Encarregado"
        STUDENT = "STUDENT", "Estudante"

    title = models.CharField(max_length=150)
    description = models.TextField()
    created_by = models.ForeignKey(
        User, on_delete=models.CASCADE, related_name="created_tasks"
    )
    assigned_to = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="assigned_tasks",
    )
    target_role = models.CharField(
        max_length=20,
        choices=TargetRole.choices,
        null=True,
        blank=True,
        help_text="Permite criar tarefas gerais por perfil",
    )
    due_date = models.DateField(null=True, blank=True)
    completed = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self) -> str:
        return self.title

