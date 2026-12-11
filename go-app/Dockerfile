# --- build ---
FROM golang:1.24-alpine AS build

WORKDIR /src
COPY go.mod ./
COPY main.go ./
RUN CGO_ENABLED=0 go build -o /out/go-app .

# --- runtime ---
FROM alpine:3.21

COPY --from=build /out/go-app /usr/local/bin/go-app

ENV PORT=8080
EXPOSE 8080

USER nobody
CMD ["go-app"]
