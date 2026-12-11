FROM python:3.13-slim

ENV PYTHONUNBUFFERED=1 \
    PORT=8000

WORKDIR /app
COPY app.py .

EXPOSE 8000

RUN useradd --system --no-create-home app
USER app
CMD ["python", "app.py"]
