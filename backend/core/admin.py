from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as DjangoUserAdmin
from django.contrib.auth import get_user_model

from .models import Student, EnrollmentRequest, AcademicRecord, Task

User = get_user_model()


@admin.register(User)
class UserAdmin(DjangoUserAdmin):
    fieldsets = DjangoUserAdmin.fieldsets + (
        ("Perfil", {"fields": ("role",)}),
    )
    list_display = ("username", "email", "role", "is_staff", "is_active")
    list_filter = ("role", "is_staff", "is_active")


@admin.register(Student)
class StudentAdmin(admin.ModelAdmin):
    list_display = ("full_name", "grade", "guardian")
    search_fields = ("full_name", "grade")


@admin.register(EnrollmentRequest)
class EnrollmentRequestAdmin(admin.ModelAdmin):
    list_display = ("full_name", "grade_requested", "guardian_email", "status", "created_at")
    list_filter = ("status", "grade_requested")
    search_fields = ("full_name", "guardian_email")


@admin.register(AcademicRecord)
class AcademicRecordAdmin(admin.ModelAdmin):
    list_display = ("student", "subject", "term", "score", "teacher", "created_at")
    list_filter = ("term", "subject")


@admin.register(Task)
class TaskAdmin(admin.ModelAdmin):
    list_display = ("title", "created_by", "assigned_to", "target_role", "due_date", "completed")
    list_filter = ("completed", "target_role")

