# ============================================================
# VERA ML Inference Microservice Dockerfile
# Multi-Modal Deepfake & SEBI Compliance Inference Engine
# ============================================================

# Use official Python 3.10 slim as base image
FROM python:3.10-slim

# Set environment variables
ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1 \
    DEBIAN_FRONTEND=noninteractive \
    TORCH_DEVICE=cpu

# Install system dependencies including Tesseract OCR & OpenCV dependencies
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    tesseract-ocr \
    libtesseract-dev \
    ffmpeg \
    libsm6 \
    libxext6 \
    libpq-dev \
    curl \
    && rm -rf /var/lib/apt/lists/*

# Set working directory
WORKDIR /app

# Copy dependency requirements
COPY requirements.txt .

# Install Python packages (PyTorch CPU fallback by default, or NVIDIA CUDA via runtime flag)
RUN pip install --no-cache-dir -r requirements.txt

# Copy source code and evaluation artifacts
COPY . .

# Expose port
EXPOSE 8000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
    CMD curl -f http://localhost:8000/health || exit 1

# Run Uvicorn server
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]

# -------------------------------------------------------------
# RUNTIME INSTRUCTIONS:
#
# CPU Deployment (Default):
#   docker build -t vera-ml-service .
#   docker run -p 8000:8000 --env TORCH_DEVICE=cpu vera-ml-service
#
# GPU Deployment (NVIDIA CUDA Acceleration):
#   docker run --gpus all -p 8000:8000 --env TORCH_DEVICE=cuda vera-ml-service
# -------------------------------------------------------------
