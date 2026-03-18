from rest_framework.routers import DefaultRouter
from django.urls import path, include

from .views import (
    UserViewSet,
    EnrollmentRequestViewSet,
    StudentViewSet,
    AcademicRecordViewSet,
    TaskViewSet,
)

router = DefaultRouter()
router.register("users", UserViewSet, basename="user")
router.register("enrollments", EnrollmentRequestViewSet, basename="enrollment")
router.register("students", StudentViewSet, basename="student")
router.register("records", AcademicRecordViewSet, basename="record")
router.register("tasks", TaskViewSet, basename="task")

urlpatterns = [
    path("", include(router.urls)),
]

