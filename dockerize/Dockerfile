# 1. Start from an official image that already has Python
FROM python:3.13-slim

# Print logs right away (without a terminal, Python holds them in a buffer)
ENV PYTHONUNBUFFERED=1

# 2. Work in /app inside the image
WORKDIR /app

# 3. Dependencies first: Docker caches this layer until requirements.txt changes
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# 4. Then the code (.dockerignore keeps .venv and caches out)
COPY . .

# 5. "fastapi run" listens on 0.0.0.0, so the server is reachable from outside the container
EXPOSE 3000
CMD ["fastapi", "run", "main.py", "--port", "3000"]
