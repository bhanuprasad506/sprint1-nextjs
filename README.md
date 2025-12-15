# Concept 2.3 – Advanced Data Fetching in Next.js App Router

## Overview
This project demonstrates Static, Dynamic, and Hybrid rendering strategies
using the Next.js App Router.

## Rendering Strategies Used

### Static Rendering (SSG)
- Route: `/about`
- Built at build time
- Used for content that rarely changes
- Provides fast load time and good SEO

### Dynamic Rendering (SSR)
- Route: `/dashboard`
- Rendered on every request
- Used for real-time and user-specific data

### Hybrid Rendering (ISR)
- Route: `/news`
- Revalidated every 60 seconds
- Balances performance and data freshness

## Trade-offs Reflection
If the application had 10x more users, using SSR everywhere would increase
server load and cost. Static and ISR pages reduce server usage while still
providing fresh data where needed.

This combination improves scalability, performance, and user experience.
