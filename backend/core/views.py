from django.contrib.auth import get_user_model
from django.db import models
from rest_framework import viewsets, mixins, permissions
from rest_framework.decorators import action
from rest_framework.response import Response

from .models import Student, EnrollmentRequest, AcademicRecord, Task
from .serializers import (
    UserSerializer,
    StudentSerializer,
    EnrollmentRequestSerializer,
    AcademicRecordSerializer,
    TaskSerializer,
)
from .permissions import IsAdmin, IsTeacher, IsParent

User = get_user_model()


class UserViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAuthenticated, IsAdmin]

    @action(detail=False, methods=["get"], permission_classes=[permissions.IsAuthenticated])
    def me(self, request):
        serializer = self.get_serializer(request.user)
        return Response(serializer.data)


class EnrollmentRequestViewSet(mixins.CreateModelMixin, mixins.ListModelMixin, viewsets.GenericViewSet):
    queryset = EnrollmentRequest.objects.all().order_by("-created_at")
    serializer_class = EnrollmentRequestSerializer

    def get_permissions(self):
        if self.action == "create":
            return [permissions.AllowAny()]
        return [permissions.IsAuthenticated(), IsAdmin()]


class StudentViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Student.objects.select_related("user", "guardian").all()
    serializer_class = StudentSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if getattr(user, "role", None) == "PARENT":
            return self.queryset.filter(guardian=user)
        if getattr(user, "role", None) == "STUDENT":
            return self.queryset.filter(user=user)
        return self.queryset


class AcademicRecordViewSet(viewsets.ModelViewSet):
    queryset = AcademicRecord.objects.select_related("student", "teacher").all()
    serializer_class = AcademicRecordSerializer

    def get_permissions(self):
        if self.request.method in ("GET",):
            return [permissions.IsAuthenticated()]
        return [permissions.IsAuthenticated(), IsTeacher()]

    def perform_create(self, serializer):
        serializer.save(teacher=self.request.user)


class TaskViewSet(viewsets.ModelViewSet):
    queryset = Task.objects.select_related("created_by", "assigned_to").all()
    serializer_class = TaskSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if getattr(user, "role", None) == "ADMIN":
            return self.queryset
        qs = self.queryset.filter(
            models.Q(assigned_to=user)
            | models.Q(target_role=getattr(user, "role", None))
        )
        return qs

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)

