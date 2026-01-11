"""
Models define the structure of our database tables.
Think of a model as a blueprint for data.
"""
from django.db import models
from django.utils import timezone

class Post(models.Model):
    """
    Represents a blog post.
    Each field becomes a column in the database.
    """
    title = models.CharField(
        max_length=200,
        help_text="The title of the blog post"
    )
    
    content = models.TextField(
        help_text="The main content of the blog post"
    )
    
    author = models.CharField(
        max_length=100,
        default="Anonymous",
        help_text="Who wrote this post"
    )
    
    created_at = models.DateTimeField(
        default=timezone.now,
        help_text="When the post was created"
    )
    
    updated_at = models.DateTimeField(
        auto_now=True,
        help_text="When the post was last updated"
    )
    
    published = models.BooleanField(
        default=True,
        help_text="Whether the post is visible to the public"
    )
    
    class Meta:
        ordering = ['-created_at']  # Newest posts first
        verbose_name = 'Blog Post'
        verbose_name_plural = 'Blog Posts'
    
    def __str__(self):
        """
        String representation (what you see in the admin panel)
        """
        return f"{self.title} by {self.author}"