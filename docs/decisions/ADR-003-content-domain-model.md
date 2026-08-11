# ADR-003: Multi-Tenant Content & Creative DNA Domain Model

## Status
Accepted

## Context
Reforge must support multi-tenant Workspaces and Brands while capturing high-dimensional content analysis and generated artifacts.

## Decision
The core domain model strictly enforces ownership: `User` -> `Workspace` -> `Brand` -> `ContentSource` -> `ContentItem`. `CreativeDNA` records are linked to `ContentItem` and stored in Supabase with vector embeddings using `pgvector` for similarity matching.

## Consequences
- **Positive**: Clean multi-tenancy foundation and vector search capabilities for finding similar reference patterns.
- **Negative**: Requires RLS policies in Supabase to enforce tenant boundaries.
