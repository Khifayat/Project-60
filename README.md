# Project 60 🚀

A 60-project engineering challenge focused on strengthening my understanding of JavaScript, React, backend development, databases, networking, AWS, and production software systems.

The goal isn't simply to build 60 applications. Each project is a focused engineering experiment designed to help me understand **how and why software works underneath the abstractions I use every day**.

---

## 🎯 Goals

By the end of Project 60, I want to be able to:

* Explain how JavaScript executes asynchronous code.
* Understand what React is doing instead of simply knowing how to use React.
* Build and reason about backend APIs.
* Understand relational databases and SQL without relying entirely on ORMs.
* Explain how browsers communicate with servers.
* Understand core AWS services and when to use them.
* Build, deploy, debug, test, and monitor a full-stack application.
* Reason about software architecture from the browser all the way to the database.
* Debug problems using logs, documentation, developer tools, and experimentation.
* Explain **why** I chose a particular technology or architecture.

---

# 📚 Project Roadmap

## Phase 1 — JavaScript Underneath React

> **Projects 01–10**
>
> Goal: Understand what JavaScript is actually doing before frameworks abstract it away.

### [ ] P60-001 — Event Loop Playground

**Build:** Experiments combining synchronous code, `setTimeout`, Promises, and `async/await`.

**Learn:** Call stack, event loop, microtasks, tasks, Promise scheduling, async execution.

---

### [ ] P60-002 — Rebuild `map`, `filter`, and `reduce`

**Build:** Custom implementations of JavaScript's common array methods.

**Learn:** Callbacks, higher-order functions, iteration, function references, immutability.

**Constraint:** Do not use `.map()`, `.filter()`, or `.reduce()` to implement them.

---

### [ ] P60-003 — Closure Counter Factory

**Build:** A counter factory whose internal state remains private.

**Learn:** Closures, lexical scope, private state, function factories.

---

### [ ] P60-004 — Mini Event Emitter

**Build:** A small publish/subscribe system supporting `on()`, `emit()`, and `off()`.

**Learn:** Pub/sub, callbacks, event-driven architecture, function references.

**Stretch:** Implement `once()`.

---

### [ ] P60-005 — Promise Playground

**Build:** Experiments involving Promise creation, resolution, rejection, chaining, and errors.

**Learn:** Promise states, chaining, asynchronous execution, error propagation.

**Stretch:** Implement simplified `Promise.all()` behavior.

---

### [ ] P60-006 — Async Request Queue

**Build:** A queue that processes asynchronous jobs with a maximum concurrency of three.

**Learn:** `async/await`, concurrency, queues, Promise coordination.

---

### [ ] P60-007 — Deep Clone Experiment

**Build:** Experiments demonstrating shallow copies, nested references, and deep cloning.

**Learn:** References, values, mutation, shallow copies, deep copies.

---

### [ ] P60-008 — Debounce vs Throttle

**Build:** Custom `debounce()` and `throttle()` implementations.

**Learn:** Closures, timers, event frequency, performance optimization.

---

### [ ] P60-009 — Tiny State Store

**Build:** A small external state store supporting state updates and subscriptions.

**Learn:** State management, observer pattern, subscriptions, selectors.

---

### [ ] P60-010 — DOM App Without React

**Build:** A small interactive application using only JavaScript and browser DOM APIs.

**Learn:** DOM manipulation, events, state synchronization, and why frontend frameworks exist.

**Constraint:** No React.

---

### 🧠 Phase 1 Checkpoint

After Phase 1, I should be able to explain:

* Closures
* Callbacks
* Higher-order functions
* References vs values
* Promises
* `async/await`
* The event loop
* Microtasks vs tasks
* State
* DOM updates
* Why React solves problems encountered in vanilla JavaScript applications

---

# ⚛️ Phase 2 — Understand React

> **Projects 11–20**
>
> Goal: Understand what React is doing instead of simply knowing React APIs.

### [ ] P60-011 — Build a Tiny `useState`

**Build:** A small experiment demonstrating how state survives multiple renders.

**Learn:** Hooks, closures, render cycles, state persistence.

---

### [ ] P60-012 — Render Detective

**Build:** Parent and child components that display how many times they render.

**Learn:** Rerendering, reconciliation, state ownership.

**Stretch:** Analyze the application with React Profiler.

---

### [ ] P60-013 — Memoization Laboratory

**Build:** Intentionally expensive components and optimize them using `React.memo`, `useMemo`, and `useCallback`.

**Learn:** Memoization, referential equality, render optimization, premature optimization.

---

### [ ] P60-014 — `useEffect` Laboratory

**Build:** Experiments using different dependency arrays, cleanup functions, and intentional effect loops.

**Learn:** Effects, dependencies, cleanup, render/effect lifecycle.

---

### [ ] P60-015 — Autocomplete Search

**Build:** A search input that retrieves suggestions while the user types.

**Learn:** Effects, debouncing, loading states, error states, race conditions, `AbortController`.

---

### [ ] P60-016 — Build `useFetch`

**Build:** A reusable data-fetching hook.

**Learn:** Custom hooks, asynchronous state, reusable behavior, data-fetching abstractions.

**Reflection:** What problems does TanStack Query solve that this hook doesn't?

---

### [ ] P60-017 — Form Three Ways

**Build:** The same login form using:

1. Vanilla DOM
2. Controlled React inputs
3. Uncontrolled React inputs and refs

**Learn:** Controlled state, refs, DOM state, validation, form architecture.

---

### [ ] P60-018 — Tiny Router

**Build:** A client-side router supporting `/`, `/users`, and `/users/:id`.

**Learn:** History API, URLs, navigation, client-side routing.

**Constraint:** No React Router.

---

### [ ] P60-019 — Context vs Prop Drilling

**Build:** A preferences application first using prop drilling and then Context.

**Learn:** Context, providers, consumers, component architecture.

---

### [ ] P60-020 — React Architecture Challenge

**Build:** A small dashboard containing components, custom hooks, routing, API calls, state, loading states, and error handling.

**Learn:** React application architecture and separation of responsibilities.

**Deliverable:** Draw the application's component tree.

---

### 🧠 Phase 2 Checkpoint

I should be able to explain:

* Why React components rerender
* How state survives renders
* What hooks actually accomplish
* Effect dependencies
* Effect cleanup
* Race conditions
* Controlled vs uncontrolled components
* Memoization
* Context
* Client-side routing
* Why libraries like TanStack Query and React Router exist

---

# 🖥️ Phase 3 — Backend Engineering

> **Projects 21–30**

### [ ] P60-021 — HTTP Without Express

Build `GET /`, `GET /users`, and `POST /users` using Node's native HTTP functionality.

**Learn:** HTTP, requests, responses, headers, routing.

**Constraint:** No Express, Fastify, NestJS, or similar framework.

---

### [ ] P60-022 — Rebuild It With Express

Rebuild P60-021 using Express and compare the implementations.

**Learn:** Routes, middleware, request/response abstractions, status codes.

---

### [ ] P60-023 — REST Task API

Build complete CRUD endpoints for tasks.

**Learn:** REST, resources, HTTP methods, status codes, CRUD.

---

### [ ] P60-024 — Middleware Pipeline

Build a request logger, timer, authentication checker, and error handler.

**Learn:** Middleware composition and the request pipeline.

---

### [ ] P60-025 — Validation & HTTP Errors

Create scenarios demonstrating:

`400` · `401` · `403` · `404` · `409` · `422` · `500`

**Learn:** Input validation and HTTP semantics.

---

### [ ] P60-026 — Password Authentication

Build registration and login with properly hashed passwords.

**Learn:** Hashing, salting, bcrypt, password verification, credential security.

---

### [ ] P60-027 — Sessions vs JWT

Implement one authentication strategy and diagram both sessions and JWT authentication.

**Learn:** Cookies, sessions, JWTs, access tokens, refresh tokens.

---

### [ ] P60-028 — Authorization

Create `USER` and `ADMIN` roles.

Users can modify their own resources. Administrators can modify everything.

**Learn:** Authentication vs authorization, ownership, RBAC.

---

### [ ] P60-029 — Backend Testing

Test successful, invalid, unauthorized, forbidden, and missing-resource requests.

**Learn:** API testing, test isolation, failure testing.

---

### [ ] P60-030 — Debugging Day 🔥

Intentionally introduce five backend bugs and diagnose them using debugging tools.

**Learn:** Debuggers, logs, stack traces, breakpoints, systematic troubleshooting.

**Constraint:** Investigate before asking AI for the solution.

---

### 🧠 Phase 3 Checkpoint

I should understand the complete request lifecycle:

```text
Client
   ↓
HTTP Request
   ↓
Route
   ↓
Middleware
   ↓
Validation
   ↓
Authentication
   ↓
Authorization
   ↓
Business Logic
   ↓
Response
```

---

# 🗄️ Phase 4 — Actually Understand Databases

> **Projects 31–38**
>
> Database: PostgreSQL

### [ ] P60-031 — SQL Without an ORM

Create and manipulate data manually using `CREATE`, `INSERT`, `SELECT`, `UPDATE`, and `DELETE`.

**Learn:** SQL fundamentals and relational databases.

**Constraint:** No ORM.

---

### [ ] P60-032 — Database Relationships

Build `users`, `posts`, and `comments` with proper relationships.

**Learn:** Primary keys, foreign keys, one-to-many, many-to-many.

---

### [ ] P60-033 — JOIN Day

Generate a User Activity Report using `INNER JOIN`, `LEFT JOIN`, `GROUP BY`, and `HAVING`.

**Learn:** Combining and aggregating relational data.

---

### [ ] P60-034 — Transaction-Safe Money Transfer

Transfer money between two accounts and intentionally cause part of the transaction to fail.

**Learn:** Transactions, atomicity, `BEGIN`, `COMMIT`, `ROLLBACK`.

---

### [ ] P60-035 — Break the Database

Create and intentionally violate `NOT NULL`, `UNIQUE`, `CHECK`, and `FOREIGN KEY` constraints.

**Learn:** Database-level data integrity.

---

### [ ] P60-036 — Index Experiment

Generate thousands of records, benchmark queries, add indexes, and inspect queries with `EXPLAIN`.

**Learn:** Indexes, query plans, read/write tradeoffs.

---

### [ ] P60-037 — ORM Day

Reimplement previous database operations through an ORM.

**Learn:** What an ORM abstracts away and when direct SQL is useful.

---

### [ ] P60-038 — Full-Stack CRUD

Build a small application using:

```text
React
   ↓
Node API
   ↓
PostgreSQL
```

**Learn:** Connecting frontend, backend, and database layers.

---

# 🌐 Phase 5 — How the Internet Actually Works

> **Projects 39–44**

### [ ] P60-039 — HTTP Inspector

Use browser DevTools to document one complete HTTP request.

Inspect method, URL, headers, cookies, body, response, status, and timing.

---

### [ ] P60-040 — DNS Detective

Investigate how a domain eventually leads the browser to a server.

```text
Browser
   ↓
DNS
   ↓
IP Address
   ↓
Server
```

---

### [ ] P60-041 — CORS Laboratory

Run two applications on different origins, intentionally trigger a CORS failure, and fix it.

**Learn:** Origins, browser security, CORS headers.

---

### [ ] P60-042 — HTTPS/TLS Investigation

Trace a request through DNS, connection establishment, TLS, HTTP, and response.

**Learn:** HTTPS, encryption, certificates, TLS.

---

### [ ] P60-043 — WebSocket Application

Build a small live chat or real-time counter.

**Learn:** Persistent connections vs HTTP request/response communication.

---

### [ ] P60-044 — Caching Experiment

Create a deliberately slow API, cache its result, and compare response times.

**Learn:** Browser, CDN, application, and database caching.

---

# ☁️ Phase 6 — AWS Fundamentals

> **Projects 45–55**

### [ ] P60-045 — IAM Least Privilege

Create a tightly restricted IAM identity or role.

**Learn:** Users, roles, policies, permissions, least privilege.

---

### [ ] P60-046 — S3 Static Website

Host static content using Amazon S3.

**Learn:** Buckets, objects, permissions, static hosting.

---

### [ ] P60-047 — CloudFront + S3

```text
User
 ↓
CloudFront
 ↓
S3
```

**Learn:** CDNs, origins, edge locations, caching.

---

### [ ] P60-048 — First Lambda

Create a Lambda function that receives an invocation and returns JSON.

**Learn:** Serverless execution.

---

### [ ] P60-049 — Serverless API

```text
Browser
   ↓
API Gateway
   ↓
Lambda
```

**Learn:** API Gateway, Lambda integrations, serverless APIs.

---

### [ ] P60-050 — DynamoDB

```text
API Gateway
     ↓
Lambda
     ↓
DynamoDB
```

**Learn:** NoSQL, partition keys, access patterns.

---

### [ ] P60-051 — Presigned S3 Uploads

```text
React
   ↓
API
   ↓
Presigned URL
   ↓
S3
```

**Learn:** Direct uploads and temporary permissions.

---

### [ ] P60-052 — CloudWatch Debugging

Intentionally break a Lambda function and diagnose the failure using CloudWatch.

**Learn:** Logs, metrics, monitoring, observability.

---

### [ ] P60-053 — EC2 Node Server

Launch an EC2 instance, SSH into it, and run a Node application.

**Learn:** Virtual machines, ports, processes, cloud servers.

---

### [ ] P60-054 — RDS PostgreSQL

Run PostgreSQL through RDS and connect a Node API.

Compare local PostgreSQL, RDS, and DynamoDB.

---

### [ ] P60-055 — AWS Architecture Day

Draw and explain an architecture involving:

```text
                  Internet
                     │
                     ▼
                CloudFront
                /        \
               ▼          ▼
              S3      API Gateway
                         │
                         ▼
                       Lambda
                      /      \
                     ▼        ▼
                   RDS     DynamoDB
                              │
                              ▼
                             S3

Monitoring  → CloudWatch
Permissions → IAM
```

**Definition of Done:** I can explain why every service exists.

---

# 🏗️ Phase 7 — Production Engineering

> **Projects 56–60**

### [ ] P60-056 — Dockerize the API

Containerize a Node backend.

**Learn:** Images, containers, Dockerfiles, ports, volumes, environment variables.

---

### [ ] P60-057 — CI/CD Pipeline

Configure GitHub Actions to automatically install dependencies, lint, test, and build the application.

```text
git push
   ↓
GitHub
   ↓
Install
   ↓
Lint
   ↓
Test
   ↓
Build
```

**Bonus:** Automatically deploy successful builds.

---

### [ ] P60-058 — Background Job Queue

Build a fake asynchronous email-processing system.

```text
Request
   ↓
 Queue ──────→ Response
   │
   ▼
 Worker
   │
   ▼
Process Jobs
```

**Learn:** Queues, workers, background processing, scalability.

**AWS Connection:** SQS + Lambda.

---

### [ ] P60-059 — Production-ish Application ⭐

Build a complete Task Management application combining concepts from the previous 58 projects.

```text
                  React
                    │
         ┌──────────┼──────────┐
         ▼          ▼          ▼
        Auth       Tasks     Uploads
                    │
                    ▼
                   API
                  /   \
                 ▼     ▼
          PostgreSQL   S3
```

#### Requirements

* [ ] Authentication
* [ ] Authorization
* [ ] User accounts
* [ ] Task CRUD
* [ ] Request validation
* [ ] PostgreSQL
* [ ] File uploads
* [ ] S3
* [ ] Error handling
* [ ] Logging
* [ ] Tests
* [ ] Environment variables
* [ ] Deployment

**Goal:** Focus on architecture rather than visual design.

---

### [ ] P60-060 — The "I Actually Understand My App" Test 🎓

No new code.

Without Google or AI, draw what happens when someone visits the application and logs in.

```text
User enters URL
       │
       ▼
      DNS
       │
       ▼
   CloudFront
       │
       ▼
     React
       │
       │ POST /login
       ▼
  API Gateway
       │
       ▼
    Backend
       │
       ├── Validate request
       ├── Query database
       ├── Verify password
       └── Create session/token
       │
       ▼
    Response
       │
       ▼
     Browser
       │
       ▼
   React State
       │
       ▼
      DOM
```

Then explain what happens when:

* The database goes down.
* The user's token expires.
* Two users update the same resource simultaneously.
* Someone sends malformed JSON.
* Someone attempts to access another user's data.
* The API receives 10,000 simultaneous requests.
* A deployment contains broken code.
* A dependency becomes unavailable.
* A request becomes unexpectedly slow.

---

# 🏁 Project 60 — Definition of Done

Project 60 is complete when I can explain an application from:

```text
Browser
   ↓
Internet
   ↓
Frontend
   ↓
HTTP/API
   ↓
Authentication
   ↓
Backend
   ↓
Database
   ↓
Infrastructure
   ↓
Response
   ↓
React
   ↓
DOM
```

without relying on:

> "React handles it."

or

> "AWS does that."

The goal is to understand **what is actually happening and why.**

---

# 📋 Project Workflow

Every project follows the same engineering workflow:

```text
GitHub Issue
     │
     ▼
Create Branch
     │
     ▼
Build / Experiment
     │
     ▼
Test
     │
     ▼
Document What I Learned
     │
     ▼
Commit
     │
     ▼
Pull Request
     │
     ▼
Review
     │
     ▼
Merge into Main
     │
     ▼
Delete Branch
```

Branch naming convention:

```text
p60-001-event-loop
p60-002-map-filter-reduce
p60-003-closures
...
p60-060-system-understanding
```

---

# 📝 Project Reflection Template

Each project should answer:

```markdown
## Before

What do I think is happening before completing this project?

## What I Built

Briefly describe the experiment or application.

## My Prediction

What did I expect to happen?

## What Actually Happened

What happened when I ran the code?

## What Surprised Me

What behaved differently than expected?

## What I Broke

What did I intentionally or accidentally break?

## What I Learned

Explain the important concepts in my own words.

## What I Still Don't Understand

What questions do I still have?

## Explain It Without Google

Explain the main concept as if teaching another developer.
```

---

# 📏 Challenge Rules

1. Keep most projects between **60–120 minutes**.
2. Build the smallest version necessary to understand the concept.
3. Don't blindly follow tutorials.
4. Documentation is encouraged.
5. Predict behavior before running experiments.
6. Break things intentionally.
7. Debug before immediately asking AI for the answer.
8. Commit every completed project.
9. Document what was learned.
10. Understanding matters more than finishing quickly.

---

## Progress

**Completed:** 0 / 60

`░░░░░░░░░░░░░░░░░░░░` **0%**

### Phase Progress

* [ ] Phase 1 — JavaScript Underneath React — `0/10`
* [ ] Phase 2 — Understand React — `0/10`
* [ ] Phase 3 — Backend Engineering — `0/10`
* [ ] Phase 4 — Databases — `0/8`
* [ ] Phase 5 — Internet Fundamentals — `0/6`
* [ ] Phase 6 — AWS Fundamentals — `0/11`
* [ ] Phase 7 — Production Engineering — `0/5`

---

