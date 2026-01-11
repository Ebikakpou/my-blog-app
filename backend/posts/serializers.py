"""
Serializers convert complex data (like database models) to JSON
and vice versa. Think of it as a translator.
"""
from rest_framework import serializers
from .models import Post

class PostSerializer(serializers.ModelSerializer):
    """
    Serializer for the Post model.
    This automatically creates fields based on the model.
    """
    
    class Meta:
        model = Post
        fields = [
            'id',
            'title',
            'content',
            'author',
            'created_at',
            'updated_at',
            'published'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']