import type { Project } from '../types';

export const projects: Project[] = [
  {
    name: "Homelab Kubernetes Platform",
    repo: "https://github.com/Harsh-Upadhayay/homelab-k8s",
    status: "Active",
    tech: ["Kubernetes (k3s)", "Argo CD", "Terraform", "Ansible", "Longhorn", "Traefik", "Cloudflare Tunnel", "Tailscale", "Prometheus", "Grafana", "Loki", "Proxmox"],
    summary: "A multi-node Kubernetes cluster running on my spare laptops and PCs. It replaced a Docker Compose setup of 50+ containers that had outgrown manual management, and now hosts personal services like Immich and Nextcloud plus the dev and prod environments for my projects.",
    highlights: [
      "Moved a 50+ container Docker Compose setup to multi-node k3s on Proxmox, built with Terraform and 13 Ansible roles.",
      "Argo CD syncs 26 apps from Git, with Longhorn for distributed storage and Prometheus, Grafana and Loki for monitoring.",
      "No inbound ports: public traffic comes through Cloudflare Tunnel, private access through Tailscale.",
      "Traefik with cert-manager TLS; External Secrets pulls secrets from AWS SSM."
    ]
  },
  {
    name: "Ratelimiter",
    repo: "https://github.com/Harsh-Upadhayay/ratelimiter",
    status: "In Progress",
    tech: ["Go", "Redis", "Lua", "net/http"],
    summary: "An open source (MIT) rate-limiting library for Go. Fixed Window and Token Bucket behind one Limiter interface, with in-memory and Redis backends and net/http middleware.",
    highlights: [
      "Algorithms sit behind a pure Decide(now, state) contract and a pluggable StateStore (Get + CompareAndSwap), which keeps storage out of the logic and makes tests deterministic.",
      "Stays correct under concurrent writes with a bounded CAS retry loop in memory and atomic Lua on Redis, using Redis TIME as the clock.",
      "Added a lock-striped store after benchmarks showed mutex contention.",
      "Middleware supports a fail-open or fail-closed policy when the limiter errors."
    ]
  },
  {
    name: "Kiroku (Japanese Study App)",
    repo: "https://github.com/Harsh-Upadhayay/kiroku",
    live: "https://kiroku.neovara.uk",
    status: "Active",
    tech: ["Go 1.22", "React 19", "TypeScript", "SQLite", "FSRS", "IndexedDB", "PWA", "Docker", "Traefik"],
    summary: "A live, offline-first Japanese study app (kiroku.neovara.uk) where the browser is the study runtime and a Go backend handles sync, auth, and import. Kana drills, a guided JLPT N5 course, vocab-from-photos, an offline dictionary, and Anki deck review with FSRS — all working with no signal, self-hosted with zero third-party tracking.",
    highlights: [
      "Offline-first by design: all study data lives in IndexedDB and works fully offline, reconciling with the server when reconnected.",
      "FSRS scheduling (ts-fsrs) for imported Anki decks — a modern algorithm superseding SM-2.",
      "Anki .apkg import pipeline parses ZIP archives of SQLite databases and zstd-compressed media.",
      "Lean Go 1.22 backend on standard net/http with SQLite via modernc.org/sqlite (no cgo, no ORM) and bcrypt auth.",
      "Installable PWA with service-worker app-shell caching; self-hosted behind Traefik."
    ]
  },
  {
    name: "AI Job-Hunt Scraper",
    repo: "https://github.com/deep-astaad/job-hunt",
    live: "https://jobhunt.neovara.uk",
    status: "Active",
    tech: ["Python", "Scrapy", "Django", "Celery", "LLMs", "AWS", "Docker", "Playwright"],
    summary: "An AI job aggregator that scrapes multiple tech job boards — including Japan-specific portals — and uses an LLM extraction layer to normalise wildly different posting schemas into structured, fit-scored results, surfaced through a React frontend. Mirrors the production scraping stack from my day job.",
    highlights: [
      "LLM-driven extraction layer normalises heterogeneous job-posting schemas into one structured model.",
      "Celery async task queue runs parallel scraping with retry and Dead Letter Queue logic.",
      "Actor-based config system holds per-site scraping rules and rate limiting.",
      "Playwright integration handles JS-rendered pages that defeat plain HTTP scraping."
    ]
  },
  {
    name: "Genkimart",
    repo: "https://github.com/harsh324/genkimart",
    status: "Completed",
    tech: ["Python", "Django", "Django REST Framework", "Stripe API"],
    summary: "A production e-commerce backend built for a local retailer: full REST API for catalogue, cart, and orders, with Stripe Checkout and webhook-driven payment-lifecycle handling.",
    highlights: [
      "Full REST API for product catalogue, cart, and order management.",
      "Stripe Checkout integration with webhook handling for the full payment lifecycle."
    ]
  },
  {
    name: "BlueStar Multi-Service Website",
    status: "Completed",
    tech: ["Node.js", "Express", "Docker", "Docker Compose"],
    summary: "A paid client build for BlueStar, a local provider of bike rentals, laundry, and food delivery: three service verticals in one Node.js app, with auth, order management, an admin dashboard, and real-time order status — built, deployed, and delivered for a paying customer.",
    highlights: [
      "Three distinct service verticals served from a single Node.js application.",
      "User authentication, order management, and an admin dashboard with an alert system.",
      "Toast notifications and real-time order status updates."
    ]
  },
  {
    name: "CipherVault",
    repo: "https://github.com/Harsh-Upadhayay/CipherVault",
    status: "Completed",
    tech: ["C++", "OOP", "Cryptography"],
    summary: "An academic study project: a suite of classical ciphers in C++ built behind a shared interface, exploring cryptography fundamentals and clean object-oriented design before working with modern primitives.",
    highlights: [
      "Caesar, Vigenère, Playfair, and Affine ciphers implemented as distinct classes behind a shared Cipher interface.",
      "Playfair implementation correctly handles digraph substitution, padding, and duplicate-letter edge cases."
    ]
  }
];
