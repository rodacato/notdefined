---
title: "PostgREST: una capa de lectura para no abrir más conexiones a RDS"
date: 2026-10-06
tags: ["postgrest", "postgresql", "rds", "telematics", "ruby"]
---

Tengo una base en RDS con datos de telematics y varios proyectos que le leen. Mucho tráfico, retención de un mes y puras lecturas. Cada proyecto conectado directo significaba más conexiones de las que la base quería sostener, y una API a mano enfrente era complejidad que no valía la pena mantener con ese volumen.

Puse [PostgREST](https://postgrest.org) en medio. Lee tu schema y lo expone por HTTP, así que las conexiones hacia RDS las maneja él y no cada proyecto. Pides solo lo que necesitas con un `select` a lo GraphQL, pero sin resolvers, y lo que lees es una tabla de lectura optimizada: CQRS sin la ceremonia. Hoy `latest_by_device` es una tabla, pero mañana puede ser una vista o lo que sea y el código de afuera ni se entera.

Desde cada servicio lo envuelvo en un cliente que funciona como repositorio, con métodos especializados que devuelven el recurso tipado:

```ruby
def get_last_seen(device_id)
  response = @client.get("latest_by_device", {
    device_id: "eq.#{device_id}",
    order: "received_epoch.desc"
  })

  parse_response(response, TelematicsEntity)&.first
end

# el total viene en el header Content-Range, sin traerse las filas
def get_all_last_seen_count
  response = @client.get("latest_by_device") do |req|
    req.headers["Prefer"] = "count=exact"
    req.params["limit"] = 1
  end

  range = response.headers["Content-Range"]
  raise "PostgREST no regresó Content-Range (status #{response.status})" unless range

  range.split("/").last.to_i
end
```

No es gratis. Serializar a JSON y el handshake HTTP se pagan, y esa libertad tiene su cara contraria: lo que expones es contrato, tu schema ahora es tu API. Para este caso no fue un deal breaker, y detrás de servicios o en un prototipo me parece una integración rápida y eficiente.

De pg_cron y pg_partman, que van en el mismo saco de "Postgres hace más de lo que le pedimos", hablo luego. Con [pg-boss](/til/pg-boss-jobs-en-postgres-sin-montar-infra) ya había dado el primer paso, y de GraphQL escribí en [GraphQL en producción](/blog/graphql-en-produccion-lo-que-los-tutoriales-no-cubren).
