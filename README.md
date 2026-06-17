# Demo Outbound Engine

A demo of a personalized, multi-step cold-email sequencing engine that plugs
into [Instantly](https://instantly.ai). It ingests a CSV of prospects, learns a
product from uploaded context, generates a personalized sequence per prospect,
and pushes campaigns to Instantly — capturing replies and A/B testing to refine.

> **Mode: demo / no-send.** This project runs in dry-run mode and does not send
> email to real recipients. Live sending is a deliberately separate, gated step
> that requires dedicated warmed sending domains and a real sending
> configuration.

## Stack

- Next.js (App Router) + TypeScript
- Postgres (Neon) via Drizzle — _added in a later commit_
- Anthropic API for personalization & reply classification — _later commit_
- Instantly API for campaign creation & event webhooks — _later commit_

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Build status

This is **commit 1 of the build plan**: a bare, verified-building Next.js + TS
app. Subsequent commits add config/secrets handling, the database layer, CSV
ingestion, the personalization engine, the Instantly integration, reply
handling, A/B testing, and the dashboard — each as a small, reviewable change.
