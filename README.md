# traefik-docker-sample

Tre piccole API di esempio (Node, Python, Go) da usare per fare prove con Docker e Traefik.

| App | Cartella | Porta di default | Requisiti |
|---|---|---|---|
| Node | `node-app/` | 3000 | Node.js |
| Python | `python-app/` | 8000 | Python 3 |
| Go | `go-app/` | 8080 | Go 1.22+ |

## Endpoint

Ogni app espone:

- `GET /` → `{"app": "<node|python|go>", "message": "Hello from ...!", "host": "<hostname>"}`
- `GET /health` → `{"status": "ok"}`

Il campo `host` è l'hostname della macchina/container, utile per capire quale replica ha risposto.

## Avvio in locale

```sh
node node-app/server.js
python3 python-app/app.py
cd go-app && go run .
```

La porta si cambia con la variabile d'ambiente `PORT`, ad esempio `PORT=4000 node node-app/server.js`.

## Prova rapida

```sh
curl localhost:3000/
curl localhost:8000/
curl localhost:8080/
```