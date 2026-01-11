"""
Views handle requests and return responses.
They're like the "controllers" in other frameworks.
"""
from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Post
from .serializers import PostSerializer

class PostViewSet(viewsets.ModelViewSet):
    """
    A ViewSet for viewing and editing posts.
    
    Automatically provides:
    - list: GET /api/posts/ (get all posts)
    - create: POST /api/posts/ (create a new post)
    - retrieve: GET /api/posts/1/ (get one post)
    - update: PUT /api/posts/1/ (update a post)
    - partial_update: PATCH /api/posts/1/ (partially update)
    - destroy: DELETE /api/posts/1/ (delete a post)
    """
    
    queryset = Post.objects.all()
    serializer_class = PostSerializer
    
    def get_queryset(self):
        """
        Optionally filter posts by published status
        """
        queryset = Post.objects.all()
        published_only = self.request.query_params.get('published', None)
        
        if published_only == 'true':
            queryset = queryset.filter(published=True)
        
        return queryset
    
    @action(detail=False, methods=['get'])
    def recent(self, request):
        """
        Custom endpoint to get recent posts
        Access via: GET /api/posts/recent/
        """
        recent_posts = Post.objects.filter(published=True)[:5]
        serializer = self.get_serializer(recent_posts, many=True)
        return Response(serializer.data)