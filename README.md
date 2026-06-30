# SUPABASE DIFERENCIA ENTRE Publishable key y Secret keys

Diferencia práctica en tu app

Pensalo así:

- Publishable key = llave pública para que React hable con Supabase de forma segura con RLS.

- Secret key = llave privada para que tu backend haga operaciones sensibles.

| Acción                      | Quién la hace                | Key                              |
| --------------------------- | ---------------------------- | -------------------------------- |
| Login con email             | Frontend React               | Publishable                      |
| Registro                    | Frontend React               | Publishable                      |
| Obtener sesión              | Frontend React               | Publishable                      |
| Validar token en Express    | Backend                      | Secret                           |
| Crear turno desde backend   | Backend                      | Secret                           |
| Confirmar pago Mercado Pago | Backend                      | Secret                           |
| Webhook de Mercado Pago     | Backend                      | Secret                           |
| Leer perfil desde dashboard | Puede ser frontend o backend | Publishable o Secret según flujo |
