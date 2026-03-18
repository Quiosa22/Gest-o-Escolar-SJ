from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model

from core.models import Student, AcademicRecord, Task, EnrollmentRequest


class Command(BaseCommand):
    help = "Cria dados demo (usuarios por perfil + alunos + notas + tarefas + matrículas)."

    def handle(self, *args, **options):
        User = get_user_model()

        admin, _ = User.objects.get_or_create(
            username="admin",
            defaults={
                "email": "admin@school.local",
                "role": User.Roles.ADMIN,
                "is_staff": True,
                "is_superuser": True,
            },
        )
        if not admin.has_usable_password():
            admin.set_password("Admin12345")
            admin.save()

        teacher, _ = User.objects.get_or_create(
            username="teacher",
            defaults={"email": "teacher@school.local", "role": User.Roles.TEACHER},
        )
        if not teacher.has_usable_password():
            teacher.set_password("Teacher12345")
            teacher.save()

        parent, _ = User.objects.get_or_create(
            username="parent",
            defaults={"email": "parent@school.local", "role": User.Roles.PARENT},
        )
        if not parent.has_usable_password():
            parent.set_password("Parent12345")
            parent.save()

        student_user, _ = User.objects.get_or_create(
            username="student",
            defaults={"email": "student@school.local", "role": User.Roles.STUDENT},
        )
        if not student_user.has_usable_password():
            student_user.set_password("Student12345")
            student_user.save()

        student, _ = Student.objects.get_or_create(
            user=student_user,
            defaults={"full_name": "Aluno Demo", "grade": "7ª Classe", "guardian": parent},
        )

        AcademicRecord.objects.get_or_create(
            student=student,
            subject="Matemática",
            term="1º Trimestre",
            defaults={"score": 15.5, "teacher": teacher},
        )
        AcademicRecord.objects.get_or_create(
            student=student,
            subject="Português",
            term="1º Trimestre",
            defaults={"score": 14.0, "teacher": teacher},
        )

        Task.objects.get_or_create(
            title="Reunião com encarregados",
            created_by=admin,
            target_role=Task.TargetRole.PARENT,
            defaults={"description": "Comparecer à reunião trimestral.", "completed": False},
        )
        Task.objects.get_or_create(
            title="Trabalho de Matemática",
            created_by=teacher,
            target_role=Task.TargetRole.STUDENT,
            defaults={"description": "Resolver exercícios da página 30.", "completed": False},
        )

        EnrollmentRequest.objects.get_or_create(
            full_name="Candidato Demo",
            guardian_name="Encarregado Demo",
            guardian_email="guardian.demo@email.com",
            grade_requested="7ª Classe",
            defaults={"notes": "Pedido criado pelo seed."},
        )

        self.stdout.write(self.style.SUCCESS("Seed concluído."))
        self.stdout.write("Credenciais demo:")
        self.stdout.write(" - admin / Admin12345")
        self.stdout.write(" - teacher / Teacher12345")
        self.stdout.write(" - parent / Parent12345")
        self.stdout.write(" - student / Student12345")

