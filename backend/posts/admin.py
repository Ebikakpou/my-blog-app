"""
Register models with the Django admin panel
"""
from django.contrib import admin
from .models import Post

@admin.register(Post)
class PostAdmin(admin.ModelAdmin):
    """
    Customize how posts appear in the admin panel
    """
    list_display = ['title', 'author', 'created_at', 'published']
    list_filter = ['published', 'created_at', 'author']
    search_fields = ['title', 'content', 'author']
    date_hierarchy = 'created_at'
    ordering = ['-created_at']