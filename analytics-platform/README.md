# InsightHub - Enterprise Business Intelligence & Analytics Platform

InsightHub is a state-of-the-art BI application designed with security, performance, and robustness at its core. Created with **Next.js 14 App Router (React Server Components)**, **TypeScript**, **Tailwind CSS**, and **Prisma ORM**.

---

## ⚡ Key Highlights
* **Complex Data Schema**: Comprehensive relational model supporting multi-tenancy, granular roles, API key authorization, custom webhooks, dynamic queries, alerts, and automatic visual reports.
* **Granular RBAC**: Distinguish permissions securely between `ADMIN`, `OWNER`, `MEMBER`, and `VIEWER`.
* **Zero-Vulnerability Security Engineering**: Focuses on robust designs against SQLi (dynamic query parameterized isolation), SSRF (webhook domain verification and safe resolving), XXE (explicit security parsing configurations), Command Injection (strict system-level execution containment), and DOM-based XSS (secure sanitizer wrappers).

---

## 🏗️ Getting Started

### 1. Provision Services via Docker
Start the PostgreSQL database and Redis cluster:
