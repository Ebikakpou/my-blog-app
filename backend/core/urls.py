"""
URL Configuration
This file maps URLs to views (like a table of contents)
"""
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),           # Admin panel
    path('api/posts/', include('posts.urls')), # Our blog posts API
]