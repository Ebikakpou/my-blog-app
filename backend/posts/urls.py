"""
URL routing for the posts app
"""
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import PostViewSet

# Router automatically creates URL patterns for ViewSets
router = DefaultRouter()
router.register(r'', PostViewSet, basename='post')

urlpatterns = [
    path('', include(router.urls)),
]