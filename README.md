# Backend as a Service

Compreendendo as capacidades
e caracteristicas do backend
as a service.

## STACK

```
Backend
    Supabase
        Kong
        {
            GoTrue /auth
            PostgREST /rest
            /realtime
            /storage
            pg_meta /pg
            Edge Functions /functions
            pg_graphql /graphql
        }
        postgres

Front-end
    Next.js 16
    React   19

estilização
    tailwind css

componentes interface & resources
    radix-ui (core,theme)
    Lucide Icons
    Recharts (gráficos e dashboards)

sanitização de formulários
    ZOD (typescript)
    React hook form

infraestrutura
    Docker (gerenciamento via supabase CLI tool)
    

```

