# -----------------------------
# Backend Dockerfile (Django)
# -----------------------------

FROM python:3.9-slim

# Environment variables
ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1 \
    PIP_NO_CACHE_DIR=1 \
    PIP_DEFAULT_TIMEOUT=120

# Set working directory
WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y \
    postgresql-client \
    netcat-openbsd \
    build-essential \
    && rm -rf /var/lib/apt/lists/*

# Upgrade pip (IMPORTANT for network stability)
RUN pip install --upgrade pip

# Install Python dependencies first (better caching)
COPY requirements.txt .
RUN pip install -r requirements.txt

# Copy project files
COPY . .

# Ensure entrypoint script exists and is executable
RUN chmod +x /app/entrypoint.sh

# Create directory for static files
RUN mkdir -p /app/staticfiles

# Expose Django port
EXPOSE 8000

# Set entrypoint
ENTRYPOINT ["/app/entrypoint.sh"]

# Default command
CMD ["python", "manage.py", "runserver", "0.0.0.0:8000"]
