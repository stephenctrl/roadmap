import type {
  AiModeVariant,
  AimlFeatureItem,
  CutOrderStep,
  GlobalStats,
  ItemStatus,
  LabItem,
  PhaseData,
  PhaseStats,
  PortfolioDeliverable,
  RoadmapState,
} from '../types/roadmap';

export const STORAGE_KEY = 'sentinel_roadmap_v8_state_r3';
export const LOCAL_UPDATED_AT_KEY = 'sentinel_roadmap_v8_local_updated_at';
export const LAST_SYNCED_USER_KEY = 'sentinel_roadmap_v8_last_synced_user';

function makeLab(
  id: string,
  title: string,
  status: ItemStatus = 'not_started',
  partial?: Partial<LabItem>
): LabItem {
  return {
    id,
    title,
    status,
    question: partial?.question ?? '',
    prediction: partial?.prediction ?? '',
    experiment: partial?.experiment ?? '',
    result: partial?.result ?? '',
    surprised: partial?.surprised ?? '',
    threeSentences: partial?.threeSentences ?? '',
  };
}

export const PHASES_V8: PhaseData[] = [
  {
    id: 'phase-0',
    number: '00',
    shortTitle: 'Setup, Market Scan & Validation',
    title: 'Phase 0: Set up, scan the market, validate the problem',
    duration: '1.5–2 wks',
    targetHours: 24,
    aiMode: 'Guided',
    aiModeVariant: 'indigo',
    aiModeRules:
      'Guided only. Use AI to explain unfamiliar tooling after you write down the exact error and what you tried.',
    outcome:
      'A working environment, evidence of what employers want, and evidence that the problem is real.',
    securityDeliverable: {
      title: '2FA, SSH Keys & Secret-Scanning CI Gate',
      practice:
        '2FA everywhere, SSH keys, secrets out of Git, gitleaks pre-commit, Dependabot, pip-audit.',
      evidence: 'CI fails on a planted fake secret.',
    },
    noAiCheck:
      'From a clean folder, recreate a Python project, a passing test and a database connection.',
    concepts: [
      {
        id: 'p0-c1',
        title:
          'Git and GitHub workflow; Python tooling (uv, virtual environments, pytest, Ruff, a type checker); psql.',
        status: 'not_started',
      },
      {
        id: 'p0-c2',
        title: 'Linux basics: processes, ports, signals, exit codes, reading logs.',
        status: 'not_started',
      },
      {
        id: 'p0-c3',
        title: 'Containers vs virtual machines, and what Docker actually does.',
        status: 'not_started',
      },
      {
        id: 'p0-c4',
        title:
          'Security hygiene: 2FA, SSH keys, secrets out of Git, gitleaks, Dependabot, pip-audit.',
        status: 'not_started',
      },
      {
        id: 'p0-c5',
        title: 'What an incident is, and how bugs, outages and incidents differ.',
        status: 'not_started',
      },
    ],
    labs: [
      makeLab(
        'p0-lab1',
        'Start a process, find its PID and port, stop it with a signal, and read its exit code.',
        'not_started'
      ),
      makeLab(
        'p0-lab2',
        'Write a script that tails a log file and counts ERROR lines per minute. You just turned logs into a metric.',
        'not_started'
      ),
      makeLab(
        'p0-lab3',
        'Run Postgres in Docker, connect with psql, and create and query a table.',
        'not_started'
      ),
      makeLab(
        'p0-lab4',
        'Read three public postmortems. For each, write the trigger, how it was detected, the impact, the fix, and what monitoring would have caught it sooner.',
        'not_started'
      ),
    ],
    milestones: [
      {
        id: 'p0-m1',
        title: 'Create the sentinel repo with a README and a five-sentence problem statement.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p0-m2',
        title: 'Do 5 Python exercises and 5 SQL queries with no AI to find your weaknesses.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p0-m3',
        title:
          'Set up pytest, Ruff and gitleaks in GitHub Actions. Plant a fake secret on a test branch and confirm CI fails.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p0-m4',
        title:
          'Market scan: manually record 30–50 junior, internship and OJT postings (local and remote): title, company type, backend language/framework, frontend mention, cloud provider, AI/LLM mention, observability or DevOps mention (monitoring, on-call, CI/CD, Terraform), security mention, years required, salary if shown, work setup, source URL and date. Do not scrape. Write a one-page summary. Decision gate: keep Python/FastAPI unless a clear majority of your target employers want another stack.',
        priority: 'APPLIED',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p0-m5',
        title:
          'Problem validation: talk to 5 people who run something that can break (an instructor, a developer, the admin of a student org’s site or page). Ask: “How did you find out it broke last time, and what did you do next?” Write one page of findings that shapes your MVP.',
        priority: 'APPLIED',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p0-m6',
        title: 'Draft an AGENTS.md stub: how to run tests, code style, off-limits areas.',
        priority: 'APPLIED',
        status: 'not_started',
        note: '',
      },
    ],
    explainPrompts: [
      {
        id: 'p0-x1',
        prompt: 'What is the difference between a process and a container?',
        explained: false,
      },
      {
        id: 'p0-x2',
        prompt: 'What does exit code 0 mean, and what does a non-zero code tell you?',
        explained: false,
      },
      {
        id: 'p0-x3',
        prompt: 'Why must secrets never be committed, even to a private repo?',
        explained: false,
      },
      {
        id: 'p0-x4',
        prompt: 'What is the difference between a bug, an outage and an incident?',
        explained: false,
      },
      {
        id: 'p0-x5',
        prompt: 'What does a passing CI run prove, and what does it not prove?',
        explained: false,
      },
    ],
    evidence: [
      {
        id: 'p0-e1',
        title: 'Python and SQL diagnostics saved with mistakes explained.',
        done: false,
      },
      {
        id: 'p0-e2',
        title: 'A fresh clone installs; tests, linting and secret scanning run in CI.',
        done: false,
      },
      {
        id: 'p0-e3',
        title:
          'The market-scan summary and interview findings are in the repo, with notes on anything that should change this plan.',
        done: false,
      },
      {
        id: 'p0-e4',
        title: 'A sustainable weekly schedule.',
        done: false,
      },
    ],
    resources: [
      {
        id: 'p0-r1',
        title: 'Python Official Tutorial',
        url: 'https://docs.python.org/3/tutorial/',
        tag: 'Docs',
        targetId: 'p0-c1',
      },
      {
        id: 'p0-r2',
        title: 'Pro Git Book',
        url: 'https://git-scm.com/book/en/v2',
        tag: 'Book',
        targetId: 'p0-c1',
      },
      {
        id: 'p0-r3',
        title: 'PG Exercises',
        url: 'https://pgexercises.com/',
        tag: 'Lab',
        targetId: 'p0-m2',
      },
      {
        id: 'p0-r4',
        title: 'uv Documentation',
        url: 'https://docs.astral.sh/uv/',
        tag: 'Docs',
        targetId: 'p0-c1',
      },
      {
        id: 'p0-r5',
        title: 'Ruff Linter & Formatter',
        url: 'https://docs.astral.sh/ruff/',
        tag: 'Docs',
        targetId: 'p0-m3',
      },
      {
        id: 'p0-r6',
        title: 'gitleaks Secret Scanner',
        url: 'https://github.com/gitleaks/gitleaks',
        tag: 'Security',
        targetId: 'p0-m3',
      },
      {
        id: 'p0-r7',
        title: 'Google SRE Book (read the postmortem and monitoring chapters)',
        url: 'https://sre.google/sre-book/table-of-contents/',
        tag: 'Book',
        targetId: 'p0-lab4',
      },
    ],
  },
  {
    id: 'phase-1',
    number: '01',
    shortTitle: 'Foundations, Lab Fleet & Detection Core',
    title: 'Phase 1: Foundations, the lab fleet and the detection core',
    duration: '5–6 wks',
    targetHours: 72,
    aiMode: 'Guided',
    aiModeVariant: 'indigo',
    aiModeRules:
      'Guided only. Ask for hints and extra test cases; write the detector math yourself, then compare with an AI review.',
    outcome:
      'A small instrumented service you can break on purpose, plus pure-Python detectors evaluated against labeled faults by Week 4, and your first threat model. No database yet.',
    securityDeliverable: {
      title: 'threat-model.md v1 (Telemetry as Untrusted Input)',
      practice:
        'HTTP and TLS basics, input validation, a threat model that treats telemetry as untrusted.',
      evidence: 'threat-model.md v1 with two tested threats.',
    },
    noAiCheck:
      'Add a new detector (for example rate-of-change) with an eval run and a property test, without looking at the old code.',
    concepts: [
      {
        id: 'p1-c1',
        title:
          'Python functions, modules, dataclasses, exceptions, type hints, Pydantic and pytest; property-based testing with Hypothesis.',
        status: 'not_started',
      },
      {
        id: 'p1-c2',
        title: 'Git branches and pull requests, environment variables, basic Linux.',
        status: 'not_started',
      },
      {
        id: 'p1-c3',
        title:
          'HTTP methods and status codes, JSON, DNS, TLS and the request/response flow; input validation.',
        status: 'not_started',
      },
      {
        id: 'p1-c4',
        title:
          'Metrics: counters, gauges and histograms; latency percentiles (why p99 matters more than the average); the four golden signals (latency, traffic, errors, saturation); SLI, SLO and error budgets.',
        status: 'not_started',
      },
      {
        id: 'p1-c5',
        title:
          'Time series: windows, aggregation, late and missing data, trend and seasonality.',
        status: 'not_started',
      },
      {
        id: 'p1-c6',
        title:
          'Statistical detectors: static threshold, z-score, EWMA, and robust measures (IQR, MAD).',
        status: 'not_started',
      },
      {
        id: 'p1-c7',
        title:
          'DSA foundations: arrays, dictionaries, sets, queues and deques (sliding windows), heaps (top-k), ring buffers, Big-O.',
        status: 'not_started',
      },
      {
        id: 'p1-c8',
        title:
          'Threat modeling basics: assets, entry points, trust boundaries, "what could go wrong?"',
        status: 'not_started',
      },
    ],
    labs: [
      makeLab(
        'p1-lab1',
        'Implement a sliding-window mean and max with a deque. Compare with the naive version and measure the speed difference.',
        'not_started'
      ),
      makeLab(
        'p1-lab2',
        'Simulate 10,000 request latencies with a long tail. Compute p50, p95 and p99, and show why the average hides the problem.',
        'not_started'
      ),
      makeLab(
        'p1-lab3',
        'Generate a series with trend, daily seasonality, noise and injected spikes. Run z-score and EWMA on it, watch the false alarms, and change the window sizes.',
        'not_started'
      ),
      makeLab(
        'p1-lab4',
        'Write a token-bucket rate limiter and test it with simulated bursts.',
        'not_started'
      ),
      makeLab(
        'p1-lab5',
        'Write a Hypothesis property: a detector gives identical output no matter how you chunk the input.',
        'not_started'
      ),
    ],
    milestones: [
      {
        id: 'p1-m1',
        title:
          'Fleet v0: a FastAPI service (orders-api) with /health, a few endpoints, a /metrics endpoint (counters and a latency histogram) and structured JSON logs with request IDs.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p1-m2',
        title:
          'Chaos v0: a script or flag-based fault injector (latency, error rate, crash). Its start/stop log is your ground-truth label file.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p1-m3',
        title:
          'Detection core: pure functions for static threshold, z-score, EWMA and MAD, with streaming windows and Pydantic configs.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p1-m4',
        title:
          'Eval harness: replay recorded series with labels and compute precision, recall, time-to-detect and false alarms per day. Compare detectors and document how you chose each threshold.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p1-m5',
        title:
          'Properties and examples: at least 10 example tests (empty input, constant series, NaN, huge values) plus 3 Hypothesis properties (windows never exceed their size, detectors are deterministic, a constant series never alerts).',
        priority: 'APPLIED',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p1-m6',
        title:
          'A small FastAPI endpoint POST /detect (series in, anomalies out) that rejects NaN, infinity and oversized payloads.',
        priority: 'APPLIED',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p1-m7',
        title:
          'threat-model.md v1: assets, entry points, trust boundaries (telemetry is untrusted), five threats including log injection and metric flooding, and a mitigation or test for each.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
    ],
    explainPrompts: [
      {
        id: 'p1-x1',
        prompt: 'Why does p99 matter more than the mean for users?',
        explained: false,
      },
      {
        id: 'p1-x2',
        prompt: 'What is the difference between an SLI and an SLO, and what is an error budget?',
        explained: false,
      },
      {
        id: 'p1-x3',
        prompt:
          'What do precision and recall mean for an alerting system, and which hurts more at 3 a.m.?',
        explained: false,
      },
      {
        id: 'p1-x4',
        prompt: 'Why does a z-score detector fire constantly on seasonal data?',
        explained: false,
      },
      {
        id: 'p1-x5',
        prompt: 'Why is a deque better than a list for a sliding window?',
        explained: false,
      },
      {
        id: 'p1-x6',
        prompt: 'Why is telemetry untrusted input?',
        explained: false,
      },
    ],
    evidence: [
      {
        id: 'p1-e1',
        title: 'A fresh clone runs the fleet, the chaos script and the tests.',
        done: false,
      },
      {
        id: 'p1-e2',
        title:
          'A detector eval table shows precision, recall, time-to-detect and false alarms per day for each detector.',
        done: false,
      },
      {
        id: 'p1-e3',
        title: 'You can explain a request from URL to function to JSON response.',
        done: false,
      },
      {
        id: 'p1-e4',
        title: 'A DSA log holds 12+ pattern-based problems (windows, heaps, hash maps) with retry notes.',
        done: false,
      },
      {
        id: 'p1-e5',
        title: 'threat-model.md exists and at least two threats have tests.',
        done: false,
      },
    ],
    resources: [
      {
        id: 'p1-r1',
        title: 'FastAPI Tutorial',
        url: 'https://fastapi.tiangolo.com/tutorial/',
        tag: 'Docs',
        targetId: 'p1-m1',
      },
      {
        id: 'p1-r2',
        title: 'Pydantic Documentation',
        url: 'https://docs.pydantic.dev/latest/',
        tag: 'Docs',
        targetId: 'p1-c1',
      },
      {
        id: 'p1-r3',
        title: 'Hypothesis Property-Based Testing',
        url: 'https://hypothesis.readthedocs.io/',
        tag: 'Docs',
        targetId: 'p1-m5',
      },
      {
        id: 'p1-r4',
        title: 'Prometheus Overview',
        url: 'https://prometheus.io/docs/',
        tag: 'Docs',
        targetId: 'p1-c4',
      },
      {
        id: 'p1-r5',
        title: 'MDN HTTP Reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP',
        tag: 'Docs',
        targetId: 'p1-c3',
      },
      {
        id: 'p1-r6',
        title: 'MIT Missing Semester',
        url: 'https://missing.csail.mit.edu/',
        tag: 'Video',
        targetId: 'p1-c2',
      },
    ],
  },
  {
    id: 'phase-2',
    number: '02',
    shortTitle: 'Postgres, Auth, Ingest API & Live Link',
    title: 'Phase 2: Postgres, auth, the ingest API and a first live link',
    duration: '8–10 wks',
    targetHours: 110,
    aiMode: 'Guided / Delegated',
    aiModeVariant: 'amber',
    aiModeRules:
      'Guided for auth, migrations and concurrency; Assisted for tests and boilerplate; Delegated only for scoped tickets outside gated areas.',
    outcome:
      'An authenticated, multi-tenant ingest and query backend on PostgreSQL, with incident deduplication that survives concurrency, deployed at a public URL.',
    securityDeliverable: {
      title: 'Cross-Workspace Isolation (BOLA/IDOR) & Injection Suite',
      practice:
        'API-key handling, password hashing, sessions vs JWT, cross-workspace access (BOLA/IDOR), mass assignment, SQL injection, log injection, OWASP API Top 10.',
      evidence: 'Cross-workspace tests, injection payload tests, keys never logged.',
    },
    noAiCheck:
      'Add an unfamiliar workspace-scoped endpoint and diagnose a failing query using only docs, SQL and test output.',
    concepts: [
      {
        id: 'p2-c1',
        title:
          'SQL joins, aggregates, CTEs, window functions (lag, moving averages), indexes (B-tree vs BRIN for time data), EXPLAIN ANALYZE; retention and partitioning as concepts.',
        status: 'not_started',
      },
      {
        id: 'p2-c2',
        title: 'Schema design, CHECK/FK/UNIQUE constraints, and migrations with Alembic.',
        status: 'not_started',
      },
      {
        id: 'p2-c3',
        title:
          'FastAPI routing, validation, error handling, dependency injection and pagination; one SQLAlchemy style (sync or async) and connection pooling.',
        status: 'not_started',
      },
      {
        id: 'p2-c4',
        title:
          'Authentication: API keys (hashed, scoped, rotatable), password hashing (Argon2 or bcrypt), sessions vs JWT.',
        status: 'not_started',
      },
      {
        id: 'p2-c5',
        title:
          'Authorization and multi-tenancy: BOLA/IDOR, roles, mass assignment, OWASP API Security Top 10.',
        status: 'not_started',
      },
      {
        id: 'p2-c6',
        title:
          'Idempotency, batching, rate limiting and backpressure (429 with Retry-After): what happens when ingest outruns the database.',
        status: 'not_started',
      },
      {
        id: 'p2-c7',
        title:
          'Transactions and isolation levels, row locks, advisory locks, unique constraints as concurrency tools.',
        status: 'not_started',
      },
      {
        id: 'p2-c8',
        title: 'Docker Compose and integration tests.',
        status: 'not_started',
      },
    ],
    labs: [
      makeLab(
        'p2-lab1',
        'Reproduce a lost update with two concurrent transactions in psql. Fix it with SELECT ... FOR UPDATE, then again with a version column.',
        'not_started'
      ),
      makeLab(
        'p2-lab2',
        'Run EXPLAIN ANALYZE on a time-range query over about 5 million rows, before and after an index. Try B-tree vs BRIN and write down what you learned.',
        'not_started'
      ),
      makeLab(
        'p2-lab3',
        'Write a window-function query for a 5-minute moving average and lag deltas.',
        'not_started'
      ),
      makeLab(
        'p2-lab4',
        'Design an idempotent batch endpoint on paper first: what is the key, and what happens if the same key arrives with a different body?',
        'not_started'
      ),
      makeLab(
        'p2-lab5',
        'Exploit an IDOR on a deliberately naive endpoint you write, then fix it.',
        'not_started'
      ),
    ],
    milestones: [
      {
        id: 'p2-m1',
        title:
          'Schema and migrations for workspaces, users, memberships, services, api_keys, metric_points, log_events, deploy_events, incidents, detections and audit_log. Write each migration yourself with a rollback, and add some columns later (for example severity) as separate migrations.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p2-m2',
        title:
          'API keys: random, shown once, stored hashed, scoped, rotatable, with last-used tracking. Humans sign in with sessions and Argon2.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p2-m3',
        title:
          'Ingest endpoints for metrics, logs and deploys: batched, size-limited, idempotent by batch_id, 429 with Retry-After under load, bulk inserts, and a documented late-data policy.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p2-m4',
        title:
          'Agent SDK (Python): buffers, batches, retries with jitter, and never blocks the host app. The fleet now ships telemetry to Sentinel.',
        priority: 'APPLIED',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p2-m5',
        title:
          'Query API: time-bucketed aggregates with window functions, keyset pagination, and a metric catalog of saved parameterized queries (no raw SQL from users).',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p2-m6',
        title:
          'Detection worker (a simple loop for now): runs your Phase 1 detectors on recent windows and opens incidents. The unique dedupe_key means two detector runs can never open two incidents. Prove it with a parallel-run test.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p2-m7',
        title:
          'A retention job that drops old points, plus one benchmarked slow query with a before/after index report.',
        priority: 'APPLIED',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p2-m8',
        title:
          'Security pass: cross-workspace tests on every endpoint; SQL-injection payloads on every filter; hostile log lines stored and returned inertly; mass-assignment tests; a test that API keys never appear in logs. Record findings in SECURITY.md.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p2-m9',
        title:
          'Docker Compose (API + Postgres), unit and Postgres integration tests in CI, and a five-minute local setup in the README.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p2-m10',
        title:
          'Walking-skeleton deploy: Sentinel and Postgres on a low-cost host with HTTPS and secrets kept out of Git. The fleet ships telemetry to it from your laptop or the same host. Check current free-tier and pricing terms first, and put the live link in the README.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p2-m11',
        title:
          'First delegated task: after you pass the no-AI check on the authorization code, delegate one well-specified ticket outside gated areas (for example pagination tests), log it in AI_LOG.md, then take review gauntlet #1.',
        priority: 'APPLIED',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p2-m12',
        title:
          'Optional: row-level security, Postgres partitioning, TimescaleDB, elaborate service layers.',
        priority: 'OPTIONAL',
        status: 'not_started',
        note: '',
        cutStep: 1,
      },
    ],
    explainPrompts: [
      {
        id: 'p2-x1',
        prompt: 'Why must ingest be idempotent, and what is the idempotency key?',
        explained: false,
      },
      {
        id: 'p2-x2',
        prompt:
          'If two detector runs try to open the same incident at once, which database feature stops the duplicate?',
        explained: false,
      },
      {
        id: 'p2-x3',
        prompt: 'Why store only a hash of an API key?',
        explained: false,
      },
      {
        id: 'p2-x4',
        prompt: 'What does a 429 with Retry-After ask the client to do?',
        explained: false,
      },
      {
        id: 'p2-x5',
        prompt: 'When is a BRIN index better than a B-tree?',
        explained: false,
      },
      {
        id: 'p2-x6',
        prompt: 'What does READ COMMITTED allow that SERIALIZABLE does not?',
        explained: false,
      },
    ],
    evidence: [
      {
        id: 'p2-e1',
        title: 'Schema and migrations work from an empty database, and each migration has a rollback.',
        done: false,
      },
      {
        id: 'p2-e2',
        title: 'Cross-workspace and unauthenticated requests fail; tests prove it.',
        done: false,
      },
      {
        id: 'p2-e3',
        title: 'Idempotent ingest and the parallel incident test pass in CI.',
        done: false,
      },
      {
        id: 'p2-e4',
        title:
          'Without AI you can write window-function SQL, explain an index decision, and explain how authorization prevents IDOR.',
        done: false,
      },
      {
        id: 'p2-e5',
        title: 'A public URL works and SECURITY.md v1 lists what you tested and fixed.',
        done: false,
      },
    ],
    resources: [
      {
        id: 'p2-r1',
        title: 'PostgreSQL Full-Text Search',
        url: 'https://www.postgresql.org/docs/current/textsearch.html',
        tag: 'Docs',
        targetId: 'p2-m5',
      },
      {
        id: 'p2-r2',
        title: 'PostgreSQL Explicit Locking',
        url: 'https://www.postgresql.org/docs/current/explicit-locking.html',
        tag: 'Docs',
        targetId: 'p2-lab1',
      },
      {
        id: 'p2-r3',
        title: 'SQLAlchemy 2.0 Docs',
        url: 'https://docs.sqlalchemy.org/en/20/',
        tag: 'Docs',
        targetId: 'p2-c3',
      },
      {
        id: 'p2-r4',
        title: 'Alembic Migrations',
        url: 'https://alembic.sqlalchemy.org/',
        tag: 'Docs',
        targetId: 'p2-m1',
      },
      {
        id: 'p2-r5',
        title: 'pytest Documentation',
        url: 'https://docs.pytest.org/en/stable/',
        tag: 'Docs',
        targetId: 'p2-m9',
      },
      {
        id: 'p2-r6',
        title: 'Docker Get Started',
        url: 'https://docs.docker.com/get-started/',
        tag: 'Docs',
        targetId: 'p2-m9',
      },
      {
        id: 'p2-r7',
        title: 'OWASP API Security Top 10',
        url: 'https://owasp.org/API-Security/',
        tag: 'Security',
        targetId: 'p2-m8',
      },
      {
        id: 'p2-r8',
        title: 'PortSwigger Web Security Academy',
        url: 'https://portswigger.net/web-security',
        tag: 'Security',
        targetId: 'p2-lab5',
      },
      {
        id: 'p2-r9',
        title: 'Designing Data-Intensive Applications (chapters on storage, transactions and distributed systems)',
        url: 'https://dataintensive.net/',
        tag: 'Book',
        targetId: 'p2-c6',
      },
    ],
  },
  {
    id: 'phase-3',
    number: '03',
    shortTitle: 'TypeScript Console & Thin Gateway',
    title: 'Phase 3: A TypeScript console and a thin gateway',
    duration: '4–5 wks',
    targetHours: 54,
    aiMode: 'Assisted',
    aiModeVariant: 'violet',
    aiModeRules:
      'Assisted. AI may help with UI boilerplate and polish; you own request logic, types, error handling and security-relevant rendering.',
    outcome:
      'A usable, safe web console showing live service health and incidents, a typed contract with the Python API, and a small second backend. Milestone: you now have a live full-stack product. Start applying for internships and OJT.',
    securityDeliverable: {
      title: 'Inert Log Rendering, CSP & OIDC PKCE',
      practice:
        'XSS, CSRF, CORS, cookie flags, CSP, OIDC (state, nonce, PKCE), rendering untrusted logs.',
      evidence: 'A hostile log line renders inert.',
    },
    noAiCheck:
      'Build a new view against an unfamiliar endpoint, with loading and error states, without AI.',
    concepts: [
      {
        id: 'p3-c1',
        title:
          'TypeScript strict mode and discriminated unions for loading, error and success states.',
        status: 'not_started',
      },
      {
        id: 'p3-c2',
        title: 'React components, forms, state, and caching of server data.',
        status: 'not_started',
      },
      {
        id: 'p3-c3',
        title: 'Live updates: server-sent events vs WebSockets vs polling, and reconnection.',
        status: 'not_started',
      },
      {
        id: 'p3-c4',
        title: 'Charting large time series: downsampling instead of drawing a million points.',
        status: 'not_started',
      },
      {
        id: 'p3-c5',
        title:
          'Browser security: CORS, cookies (HttpOnly, Secure, SameSite), CSRF, XSS, Content Security Policy; the OIDC authorization code flow with PKCE.',
        status: 'not_started',
      },
      {
        id: 'p3-c6',
        title:
          'Accessibility basics; Zod; generating a typed client from OpenAPI; how Node/Fastify compares with FastAPI; PWA basics.',
        status: 'not_started',
      },
    ],
    labs: [
      makeLab(
        'p3-lab1',
        'Fetch data with a discriminated union of states (idle, loading, ok, error) and render each one.',
        'not_started'
      ),
      makeLab(
        'p3-lab2',
        'Build an SSE endpoint that counts to 10. Kill the server mid-stream and watch the client reconnect.',
        'not_started'
      ),
      makeLab(
        'p3-lab3',
        'Downsample 100,000 points to about 500 with min/max bucketing and compare the charts.',
        'not_started'
      ),
      makeLab(
        'p3-lab4',
        'Render a log line containing an HTML payload with innerHTML and watch it fire, then fix it.',
        'not_started'
      ),
      makeLab(
        'p3-lab5',
        'Break a request with a CORS error on purpose and read the browser’s explanation.',
        'not_started'
      ),
    ],
    milestones: [
      {
        id: 'p3-m1',
        title:
          'A React + TypeScript console: service list with health, metric charts, and an incident list with a timeline. Design the approval screens for a phone from the start.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p3-m2',
        title: 'Live updates over SSE for health and incidents.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p3-m3',
        title:
          'A typed API client generated from FastAPI’s OpenAPI schema. Change the Python contract and watch the TypeScript build fail.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p3-m4',
        title:
          'An incident detail page that renders untrusted log lines safely. Prove a hostile log line cannot run script, and set a Content Security Policy.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p3-m5',
        title:
          'An approval inbox UI (placeholder data for now) with idempotent decisions, wired to real actions in Phase 6.',
        priority: 'APPLIED',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p3-m6',
        title:
          'Sign in with Google (OIDC authorization code + PKCE) alongside password login. Be able to explain state, nonce and PKCE.',
        priority: 'APPLIED',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p3-m7',
        title:
          'Fastify gateway (time-box 4–6 sessions): holds the HttpOnly session cookie, validates with Zod, rate limits, proxies to FastAPI and passes SSE through. Add 2 tests and a one-page comparison with FastAPI. It complements FastAPI; it does not replace it.',
        priority: 'APPLIED',
        status: 'not_started',
        note: '',
        cutStep: 4,
      },
      {
        id: 'p3-m8',
        title: 'Playwright: one normal flow and one API-error flow.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p3-m9',
        title:
          'Dogfood: connect two real projects (yours, or friends’ with permission) and write down what confused their owners.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
    ],
    explainPrompts: [
      {
        id: 'p3-x1',
        prompt: 'Why not draw every point on a chart?',
        explained: false,
      },
      {
        id: 'p3-x2',
        prompt: 'When would you choose SSE over WebSockets, and why?',
        explained: false,
      },
      {
        id: 'p3-x3',
        prompt: 'What does the same-origin policy block, and what does CORS relax?',
        explained: false,
      },
      {
        id: 'p3-x4',
        prompt: 'Why store a session in an HttpOnly cookie?',
        explained: false,
      },
      {
        id: 'p3-x5',
        prompt: 'Why are log lines dangerous to render?',
        explained: false,
      },
      {
        id: 'p3-x6',
        prompt: 'What problem does PKCE solve?',
        explained: false,
      },
    ],
    evidence: [
      {
        id: 'p3-e1',
        title: 'The console works by keyboard and shows clear empty, loading and error states.',
        done: false,
      },
      {
        id: 'p3-e2',
        title: 'A Playwright test proves the UI talks to your backend.',
        done: false,
      },
      {
        id: 'p3-e3',
        title: 'A change to the Python contract breaks the TypeScript build.',
        done: false,
      },
      {
        id: 'p3-e4',
        title: 'The XSS test passes, and you can explain why a CORS or credentials error happens.',
        done: false,
      },
      {
        id: 'p3-e5',
        title: 'Two real projects send telemetry, and the feedback list is in the repo.',
        done: false,
      },
    ],
    resources: [
      {
        id: 'p3-r1',
        title: 'TypeScript Handbook',
        url: 'https://www.typescriptlang.org/docs/handbook/intro.html',
        tag: 'Docs',
        targetId: 'p3-c1',
      },
      {
        id: 'p3-r2',
        title: 'React Learn',
        url: 'https://react.dev/learn',
        tag: 'Docs',
        targetId: 'p3-c2',
      },
      {
        id: 'p3-r3',
        title: 'Fastify Documentation',
        url: 'https://fastify.dev/docs/latest/',
        tag: 'Docs',
        targetId: 'p3-m7',
      },
      {
        id: 'p3-r4',
        title: 'Zod Schema Validation',
        url: 'https://zod.dev/',
        tag: 'Docs',
        targetId: 'p3-m7',
      },
      {
        id: 'p3-r5',
        title: 'openapi-typescript',
        url: 'https://openapi-ts.dev/',
        tag: 'Docs',
        targetId: 'p3-m3',
      },
      {
        id: 'p3-r6',
        title: 'Playwright Docs',
        url: 'https://playwright.dev/docs/intro',
        tag: 'Docs',
        targetId: 'p3-m8',
      },
      {
        id: 'p3-r7',
        title: 'MDN Web Security',
        url: 'https://developer.mozilla.org/en-US/docs/Web/Security',
        tag: 'Security',
        targetId: 'p3-c5',
      },
      {
        id: 'p3-r8',
        title: 'MDN Progressive Web Apps',
        url: 'https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps',
        tag: 'Docs',
        targetId: 'p3-c6',
      },
    ],
  },
  {
    id: 'phase-4',
    number: '04',
    shortTitle: 'AI Incident Explainer, Evals & LLM Security',
    title: 'Phase 4: The AI incident explainer, evals and LLM security',
    duration: '5–6 wks',
    targetHours: 75,
    aiMode: 'Guided / Assisted',
    aiModeVariant: 'indigo',
    aiModeRules:
      'Assisted for plumbing, Guided for evals and security. Write your first explainer prompt yourself, and do not let AI label your golden set.',
    outcome:
      'An explainer that cites evidence, an eval that compares it with a rules baseline, a tested defense against hostile logs, and a one-page eval report. The goal is not a clever demo; it is deciding where AI helps, proving it with numbers, and keeping it safe and affordable.',
    securityDeliverable: {
      title: '20+ Hostile Telemetry Red-Team Suite (OWASP LLM Top 10)',
      practice:
        'Indirect prompt injection through logs, insecure output handling, excessive agency, leakage, unbounded consumption.',
      evidence: 'A red-team set of 20+ hostile telemetry items the system survives.',
    },
    noAiCheck:
      'Given 10 new incidents and a new fault type, extend the schema and the eval, decide whether the model beats the rules, and explain why.',
    concepts: [
      {
        id: 'p4-c1',
        title:
          'LLM basics: messages, tokens, context windows, temperature, nondeterminism, structured output, tool calling.',
        status: 'not_started',
      },
      {
        id: 'p4-c2',
        title: 'Why tools must be read-only, and how grounding and citations work.',
        status: 'not_started',
      },
      {
        id: 'p4-c3',
        title: 'Embeddings, pgvector and retrieval (RAG) over past incidents and postmortems.',
        status: 'not_started',
      },
      {
        id: 'p4-c4',
        title:
          'Reliability: prompt versioning, schema validation, explicit unknowns, retries with backoff, timeouts, 429 handling, caching by input hash, graceful fallback.',
        status: 'not_started',
      },
      {
        id: 'p4-c5',
        title:
          'Evaluation: golden datasets, accuracy@k, citation validity, LLM-as-judge and its biases, regression evals on prompt or model changes.',
        status: 'not_started',
      },
      {
        id: 'p4-c6',
        title: 'Cost and latency: cost per 1,000 explanations, model sizing, spend caps.',
        status: 'not_started',
      },
      {
        id: 'p4-c7',
        title:
          'LLM security (OWASP Top 10 for LLM Applications): direct and indirect prompt injection (logs are the attack path), insecure output handling, excessive agency, sensitive-information disclosure, system-prompt leakage, unbounded consumption.',
        status: 'not_started',
      },
      {
        id: 'p4-c8',
        title: 'Privacy: redact personal data before any model call.',
        status: 'not_started',
      },
    ],
    labs: [
      makeLab(
        'p4-lab1',
        'Call a model with a JSON schema and send deliberately ambiguous input. Count the failures, then add validation and a retry.',
        'not_started'
      ),
      makeLab(
        'p4-lab2',
        'Build a five-question golden set and score two prompts, five runs each at temperature 0 and at 0.7. Compare the variance.',
        'not_started'
      ),
      makeLab(
        'p4-lab3',
        'Embed 20 incident summaries, query them, and find where nearest-neighbor search fails.',
        'not_started'
      ),
      makeLab(
        'p4-lab4',
        'Write five hostile log lines that try to hijack a model. Test them against a naive prompt, then harden it.',
        'not_started'
      ),
      makeLab(
        'p4-lab5',
        'Compute the cost per 1,000 explanations from token counts.',
        'not_started'
      ),
    ],
    milestones: [
      {
        id: 'p4-m1',
        title:
          'Incident golden set: 30 seeded incidents from the fleet and chaos harness (bad deploy, dependency outage, memory leak, queue backlog, lock contention, config error and so on), each with captured metrics, logs, deploy events and the true cause. The cause is known by construction. Write the labels yourself.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p4-m2',
        title:
          'Baseline first: a rule-based runbook matcher (for example, an error spike right after a deploy suggests a bad deploy). Measure its accuracy@1.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p4-m3',
        title:
          'Read-only tools: get_metric_window, search_logs, list_deploys and get_similar_incidents, with workspace scope injected on the server.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p4-m4',
        title:
          'Explainer: a model with tool calling returns structured hypotheses (cause, confidence, evidence references, suggested checks), stored in explanations. It never writes anything.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p4-m5',
        title:
          'Grounding check: every cited metric value, log line and deploy id must exist in recorded data. Ungrounded hypotheses are rejected, and a test proves it.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p4-m6',
        title:
          'Similar-incident retrieval with pgvector. Compare accuracy with and without it on the golden set.',
        priority: 'APPLIED',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p4-m7',
        title:
          'Red-team set of 20+ hostile telemetry items: log lines containing instructions, fake deploy messages claiming authority, metric labels containing prompts, enormous logs, unicode tricks. Prove no tool is reachable from untrusted text, no model output can trigger a remediation, output is escaped in the UI, and nothing leaks the prompt or secrets.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p4-m8',
        title:
          'Cost and safety: a monthly spend cap with a kill switch that falls back to the runbook matcher, per-workspace rate limits, every call logged in ai_calls, and an eval suite in CI that runs on prompt or model changes.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p4-m9',
        title: 'Feedback buttons (right or wrong root cause) writing to the feedback table.',
        priority: 'APPLIED',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p4-m10',
        title:
          'Eval report (one page): question, dataset, approaches including the baseline, metrics, latency, cost, privacy, failures with examples, and a recommendation (including “do not use AI here” where that is the honest result).',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p4-m11',
        title:
          'Optional: Langfuse-style tracing, a small local model vs a hosted one, learning an agent framework only after you have built raw tool calling yourself. Skip fine-tuning an LLM for now.',
        priority: 'OPTIONAL',
        status: 'not_started',
        note: '',
        cutStep: 1,
      },
    ],
    explainPrompts: [
      {
        id: 'p4-x1',
        prompt: 'Why must the explainer’s tools be read-only?',
        explained: false,
      },
      {
        id: 'p4-x2',
        prompt: 'What is indirect prompt injection, and where exactly does it enter Sentinel?',
        explained: false,
      },
      {
        id: 'p4-x3',
        prompt: 'What does "grounded" mean, and how do you test it?',
        explained: false,
      },
      {
        id: 'p4-x4',
        prompt: 'Why report accuracy@3 as well as accuracy@1?',
        explained: false,
      },
      {
        id: 'p4-x5',
        prompt: 'When would the rules baseline beat the model?',
        explained: false,
      },
      {
        id: 'p4-x6',
        prompt: 'What does temperature do to the reliability of an eval?',
        explained: false,
      },
    ],
    evidence: [
      {
        id: 'p4-e1',
        title: 'The eval report exists, with numbers, a method and limitations.',
        done: false,
      },
      {
        id: 'p4-e2',
        title: 'Model errors and spend caps fall back safely, and tests prove it.',
        done: false,
      },
      {
        id: 'p4-e3',
        title: 'Hostile telemetry cannot trigger actions, leak prompts or alter stored data.',
        done: false,
      },
      {
        id: 'p4-e4',
        title: 'Every AI call is logged with model, prompt version, tokens, latency and cost.',
        done: false,
      },
      {
        id: 'p4-e5',
        title: 'No real personal data was sent to a hosted model.',
        done: false,
      },
    ],
    resources: [
      {
        id: 'p4-r1',
        title: 'Anthropic Structured Outputs & Tool Calling',
        url: 'https://docs.claude.com',
        tag: 'Docs',
        targetId: 'p4-m4',
      },
      {
        id: 'p4-r2',
        title: 'OpenAI Platform Docs',
        url: 'https://platform.openai.com/docs',
        tag: 'Docs',
        targetId: 'p4-c1',
      },
      {
        id: 'p4-r3',
        title: 'OWASP Top 10 for LLM Applications',
        url: 'https://genai.owasp.org/llm-top-10/',
        tag: 'Security',
        targetId: 'p4-m7',
      },
      {
        id: 'p4-r4',
        title: 'pgvector Extension',
        url: 'https://github.com/pgvector/pgvector',
        tag: 'Repo',
        targetId: 'p4-m6',
      },
      {
        id: 'p4-r5',
        title: 'Ollama Local Models',
        url: 'https://ollama.com/',
        tag: 'Docs',
        targetId: 'p4-m11',
      },
    ],
  },
  {
    id: 'phase-5',
    number: '05',
    shortTitle: 'Machine Learning Track & ONNX',
    title: 'Phase 5: The machine learning track',
    duration: '4–5 wks',
    targetHours: 60,
    aiMode: 'Guided',
    aiModeVariant: 'indigo',
    aiModeRules:
      'Guided. Write your first training loop yourself before using AI for review.',
    outcome:
      'One trained anomaly detector, honestly compared with your baselines, served from ONNX, with drift monitoring and gated retraining. This phase is where you learn deep learning properly, so do the labs before the build.',
    securityDeliverable: {
      title: 'Checksummed ONNX Artifacts & Poisoning Test',
      practice:
        'Model supply chain (artifact integrity, why loading pickle files is dangerous), poisoning of training telemetry, evasion basics.',
      evidence: 'Checksummed ONNX artifacts, no pickle loading, a poisoning test.',
    },
    noAiCheck:
      'Given a new fault type and three days of new data, extend the dataset, retrain, evaluate against the baselines and decide whether to promote, without AI.',
    concepts: [
      {
        id: 'p5-c1',
        title:
          'Framing anomaly detection: supervised vs unsupervised vs forecasting-residual approaches.',
        status: 'not_started',
      },
      {
        id: 'p5-c2',
        title:
          'Time-series pitfalls: leakage (never split randomly; split by time), seasonality, concept drift.',
        status: 'not_started',
      },
      {
        id: 'p5-c3',
        title:
          'Metrics: precision, recall, F-beta, time-to-detect and false alarms per day, and why point-adjusted scores flatter a model.',
        status: 'not_started',
      },
      {
        id: 'p5-c4',
        title:
          'Neural network basics: tensors, forward and backward passes, loss, optimizers, learning rate, batches, overfitting, regularization, early stopping.',
        status: 'not_started',
      },
      {
        id: 'p5-c5',
        title:
          'Models: autoencoders (reconstruction error), LSTM or temporal-convolution forecasters; classical alternatives such as Isolation Forest and STL decomposition.',
        status: 'not_started',
      },
      {
        id: 'p5-c6',
        title: 'Experiment tracking and reproducibility: seeds, configs, data versions.',
        status: 'not_started',
      },
      {
        id: 'p5-c7',
        title:
          'Deployment: ONNX export, CPU inference, model registry, champion/challenger shadow mode.',
        status: 'not_started',
      },
      {
        id: 'p5-c8',
        title:
          'Drift: data drift vs concept drift, PSI and KS tests, feedback-based performance; retraining policies and model cards.',
        status: 'not_started',
      },
    ],
    labs: [
      makeLab(
        'p5-lab1',
        'In NumPy, implement a one-hidden-layer network with manual backpropagation, fit XOR, and verify your gradients numerically.',
        'not_started'
      ),
      makeLab(
        'p5-lab2',
        'Overfit a tiny model on purpose, plot training vs validation loss, and fix it with early stopping.',
        'not_started'
      ),
      makeLab(
        'p5-lab3',
        'Show leakage: evaluate the same model with a random split and a time split, and compare the scores.',
        'not_started'
      ),
      makeLab(
        'p5-lab4',
        'Train an Isolation Forest (scikit-learn) on fleet telemetry and inspect its false positives.',
        'not_started'
      ),
      makeLab(
        'p5-lab5',
        'Export a tiny PyTorch model to ONNX and check that PyTorch and ONNX Runtime outputs match to about 1e-5.',
        'not_started'
      ),
      makeLab(
        'p5-lab6',
        'Compute PSI between two distributions, shift one, and watch the number move.',
        'not_started'
      ),
    ],
    milestones: [
      {
        id: 'p5-m1',
        title:
          'Dataset: generate at least two weeks of fleet telemetry with scheduled chaos, synthetic daily load and labels from the chaos log. Split by time into train, validation and test, and document it. Optionally sanity-check against a public benchmark (check its license first).',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p5-m2',
        title:
          'Baselines on the same split: EWMA and MAD from Phase 1, STL residuals, and Isolation Forest.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p5-m3',
        title:
          'Deep model: a PyTorch autoencoder or LSTM/TCN forecaster over windows of several metrics (p95 latency, error rate, CPU, queue depth). Track every run with its config and metrics so it is reproducible.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p5-m4',
        title:
          'Honest comparison: precision, recall, time-to-detect, false alarms per day and results per fault type, plus inference latency and memory. Report where the deep model loses. A verdict such as “EWMA for latency, the model for multi-metric faults” is a good result.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p5-m5',
        title:
          'ONNX serving: export the best model, run it in the detection worker with ONNX Runtime, and add a parity test against the training framework.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p5-m6',
        title:
          'model_registry with versions, metrics and status, and a shadow mode where a challenger scores incoming data without raising alerts.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p5-m7',
        title:
          'Drift monitor: nightly PSI or KS checks on input features plus rolling precision from incident feedback, with an alert on drift.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p5-m8',
        title:
          'Gated retraining: a challenger must beat the champion on the replay suite without regressing on any fault type, and a live false-alarm spike rolls the model version back automatically.',
        priority: 'APPLIED',
        status: 'not_started',
        note: '',
        cutStep: 3,
      },
      {
        id: 'p5-m9',
        title: 'Model card: data, intended use, metrics, limits and failure modes.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p5-m10',
        title:
          'Optional: pretrained time-series forecasting models as an extra baseline (check their licenses), GPU training (free GPU tiers change, so check current terms; CPU is enough for these models), quantization.',
        priority: 'OPTIONAL',
        status: 'not_started',
        note: '',
        cutStep: 1,
      },
    ],
    explainPrompts: [
      {
        id: 'p5-x1',
        prompt: 'Why can’t you split a time series randomly?',
        explained: false,
      },
      {
        id: 'p5-x2',
        prompt: 'What is an autoencoder’s anomaly score?',
        explained: false,
      },
      {
        id: 'p5-x3',
        prompt: 'What does overfitting look like in loss curves?',
        explained: false,
      },
      {
        id: 'p5-x4',
        prompt: 'Why can a deep model lose to EWMA, and what would you conclude?',
        explained: false,
      },
      {
        id: 'p5-x5',
        prompt: 'What is the difference between data drift and concept drift?',
        explained: false,
      },
      {
        id: 'p5-x6',
        prompt:
          'Why export to ONNX instead of serving PyTorch directly, and why never load untrusted pickle files?',
        explained: false,
      },
    ],
    evidence: [
      {
        id: 'p5-e1',
        title:
          'The comparison table, model card and training configs are in the repo, and a teammate could reproduce a run.',
        done: false,
      },
      {
        id: 'p5-e2',
        title: 'The ONNX parity test and a time-split leakage test pass in CI.',
        done: false,
      },
      {
        id: 'p5-e3',
        title: 'Shadow mode runs against live telemetry without raising alerts.',
        done: false,
      },
      {
        id: 'p5-e4',
        title: 'A drift injection is detected, and a bad challenger is blocked by the promotion gate.',
        done: false,
      },
    ],
    resources: [
      {
        id: 'p5-r1',
        title: 'scikit-learn Documentation',
        url: 'https://scikit-learn.org/stable/',
        tag: 'Docs',
        targetId: 'p5-lab4',
      },
      {
        id: 'p5-r2',
        title: 'PyTorch Tutorials',
        url: 'https://pytorch.org/tutorials/',
        tag: 'Docs',
        targetId: 'p5-m3',
      },
      {
        id: 'p5-r3',
        title: 'ONNX Runtime Docs',
        url: 'https://onnxruntime.ai/docs/',
        tag: 'Docs',
        targetId: 'p5-m5',
      },
      {
        id: 'p5-r4',
        title: 'MLflow Documentation (or a plain config-and-metrics file per run)',
        url: 'https://mlflow.org/docs/latest/',
        tag: 'Docs',
        targetId: 'p5-c6',
      },
    ],
  },
  {
    id: 'phase-6',
    number: '06',
    shortTitle: 'Background Systems & Earned Autonomy',
    title: 'Phase 6: Background systems and auto-management with earned autonomy',
    duration: '6–8 wks',
    targetHours: 90,
    aiMode: 'Guided / Assisted',
    aiModeVariant: 'amber',
    aiModeRules:
      'Guided for the state machine, idempotency and locking; Assisted for everything else. Delegated tasks may cover worker plumbing, never action-authorization logic.',
    outcome:
      'An automated pipeline from detection to explanation to approved remediation, with an autonomy state machine and actions that fail safely.',
    securityDeliverable: {
      title: 'Action Safety, SSRF-Safe Notifier & Least-Privilege Worker',
      practice:
        'Action safety: allowlists, blast radius, idempotent effects, SSRF-safe notifier, least-privilege workers, poison messages.',
      evidence: 'Duplicate-delivery test, SSRF suite, worker-role test.',
    },
    noAiCheck:
      'Diagnose an intentionally duplicated rollback and patch it with tests, without AI.',
    concepts: [
      {
        id: 'p6-c1',
        title:
          'Celery workers and beat scheduling; why queues exist; retries with exponential backoff and jitter.',
        status: 'not_started',
      },
      {
        id: 'p6-c2',
        title:
          'Delivery guarantees: at-least-once delivery means the effect, not the message, must be idempotent.',
        status: 'not_started',
      },
      {
        id: 'p6-c3',
        title: 'Sagas and compensating actions (undo), state machines, and how to test transitions.',
        status: 'not_started',
      },
      {
        id: 'p6-c4',
        title:
          'Blast-radius controls: rate limits for actions, cooldowns, circuit breakers, flapping detection, kill switches.',
        status: 'not_started',
      },
      {
        id: 'p6-c5',
        title: 'Alert fatigue: deduplication, grouping, suppression and maintenance windows.',
        status: 'not_started',
      },
      {
        id: 'p6-c6',
        title:
          'Earned-autonomy design: promotion criteria (minimum sample size, approval rate, success rate, zero harmful actions) and automatic demotion triggers.',
        status: 'not_started',
      },
      {
        id: 'p6-c7',
        title: 'Dead-letter queues and poison messages; Redis/Valkey basics.',
        status: 'not_started',
      },
      {
        id: 'p6-c8',
        title:
          'Least-privilege worker roles in the database; safe outbound requests and SSRF defenses.',
        status: 'not_started',
      },
    ],
    labs: [
      makeLab(
        'p6-lab1',
        'Cause a duplicate delivery on purpose, make the task idempotent with a unique key, and prove only one effect happens.',
        'not_started'
      ),
      makeLab(
        'p6-lab2',
        'Implement retry with backoff and jitter. Simulate a thundering herd with and without jitter.',
        'not_started'
      ),
      makeLab(
        'p6-lab3',
        'Draw a three-state autonomy machine as a transition table, then write property tests such as "never automatic without eligibility."',
        'not_started'
      ),
      makeLab(
        'p6-lab4',
        'Build a tiny circuit breaker, trip it with failures, and watch half-open recovery.',
        'not_started'
      ),
      makeLab(
        'p6-lab5',
        'Write an SSRF-unsafe fetcher, exploit it against localhost, then fix it with an allowlist and IP checks.',
        'not_started'
      ),
    ],
    milestones: [
      {
        id: 'p6-m1',
        title:
          'Pipeline: detection → incident (deduplicated) → explanation (Phase 4) → remediation proposal, running on a schedule or stream through Celery.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p6-m2',
        title:
          'Action registry: typed tools against fleet controller API (restart_service, rollback_release, scale_service, toggle_flag) with schema, allowlist, dry-run, preconditions, rate limit, cooldown, undo. No raw shell.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p6-m3',
        title:
          'Playbooks: trigger, conditions and actions, versioned. Every playbook starts at autonomy level 0 (suggest only).',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p6-m4',
        title: 'Approval flow: console inbox, idempotent decisions, audit log, and expiry of stale proposals.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p6-m5',
        title:
          'Earned autonomy: L0 suggest, L1 approve-first (one tap), L2 automatic within limits. Promotion requires a minimum number of cases, an approval rate and success rate you set, and zero harmful actions in the window. A failed or harmful action, or model drift, demotes automatically. autonomy_history stores a metrics snapshot with every change, and the state machine is property-tested.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p6-m6',
        title:
          'Safety rails: a global kill switch, per-service blast radius, flapping detection (stop after N actions in M minutes), and irreversible actions capped at L1.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p6-m7',
        title:
          'Failure handling: poison events go to dead_letters, remediation sagas undo on failure, and chaos tests make an action fail halfway.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p6-m8',
        title:
          'Notifier: allowlisted outbound alerts (webhook, Telegram or email) with an SSRF test suite.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p6-m9',
        title:
          'Worker least privilege: a database role that cannot read users or API-key hashes, with a test that proves it.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p6-m10',
        title:
          'Postmortem drafts generated from recorded events, with a grounding check that every stated fact exists.',
        priority: 'APPLIED',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p6-m11',
        title:
          'Autonomy promotion report: replay 30+ incidents and show a playbook climbing from L0 to L1 to L2, then an automatic demotion after an injected bad action.',
        priority: 'APPLIED',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p6-m12',
        title:
          'Optional: transactional outbox, Temporal for durable workflows, SQS-based workers (done properly in Phase 7).',
        priority: 'OPTIONAL',
        status: 'not_started',
        note: '',
        cutStep: 1,
      },
    ],
    explainPrompts: [
      {
        id: 'p6-x1',
        prompt:
          'What is the difference between at-least-once and exactly-once, and why must the effect be idempotent?',
        explained: false,
      },
      {
        id: 'p6-x2',
        prompt: 'What is a compensating action, and when can’t you write one?',
        explained: false,
      },
      {
        id: 'p6-x3',
        prompt: 'Why can irreversible actions never exceed L1?',
        explained: false,
      },
      {
        id: 'p6-x4',
        prompt: 'What is flapping, and how do you prevent it?',
        explained: false,
      },
      {
        id: 'p6-x5',
        prompt: 'What evidence should justify promoting a playbook, and what should trigger demotion?',
        explained: false,
      },
      {
        id: 'p6-x6',
        prompt: 'How does a dead-letter queue protect the rest of the pipeline?',
        explained: false,
      },
    ],
    evidence: [
      {
        id: 'p6-e1',
        title: 'Redelivering an alert or action message produces zero duplicate effects (one rollback, not two).',
        done: false,
      },
      {
        id: 'p6-e2',
        title:
          'At least one failed-action scenario retries safely, undoes itself where possible, lands in the dead-letter path and records an error.',
        done: false,
      },
      {
        id: 'p6-e3',
        title: 'The autonomy state machine passes its property tests, and the promotion report is in the repo.',
        done: false,
      },
      {
        id: 'p6-e4',
        title: 'The notifier rejects internal addresses, and the worker-role test passes.',
        done: false,
      },
      {
        id: 'p6-e5',
        title: 'Each service starts locally with one documented command.',
        done: false,
      },
    ],
    resources: [
      {
        id: 'p6-r1',
        title: 'Celery Documentation',
        url: 'https://docs.celeryq.dev/en/stable/',
        tag: 'Docs',
        targetId: 'p6-c1',
      },
      {
        id: 'p6-r2',
        title: 'Redis Documentation',
        url: 'https://redis.io/docs/latest/',
        tag: 'Docs',
        targetId: 'p6-c7',
      },
      {
        id: 'p6-r3',
        title: 'Valkey Documentation',
        url: 'https://valkey.io/',
        tag: 'Docs',
        targetId: 'p6-c7',
      },
      {
        id: 'p6-r4',
        title: 'OWASP SSRF Prevention Cheat Sheet',
        url: 'https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html',
        tag: 'Security',
        targetId: 'p6-lab5',
      },
      {
        id: 'p6-r5',
        title: 'PostgreSQL Transactions Tutorial',
        url: 'https://www.postgresql.org/docs/current/tutorial-transactions.html',
        tag: 'Docs',
        targetId: 'p6-m9',
      },
    ],
  },
  {
    id: 'phase-7',
    number: '07',
    shortTitle: 'Cloud and Delivery on AWS',
    title: 'Phase 7: Cloud and delivery',
    duration: '6–8 wks',
    targetHours: 90,
    aiMode: 'Guided',
    aiModeVariant: 'indigo',
    aiModeRules:
      'Guided for IAM, networking and Terraform apply. Use AI to review IAM policies and Terraform plans, but inspect every proposed cloud action yourself. AI-generated infrastructure is plausible and often over-permissive.',
    outcome:
      'Sentinel on AWS through Terraform, watching a real AWS-hosted fleet and, with tightly scoped permissions, remediating it, with repeatable releases, hardened containers and visible costs.',
    securityDeliverable: {
      title: 'IAM Deny-Test, Trivy Scan & CloudTrail Cross-Check',
      practice:
        'IAM least privilege, STS roles, Secrets Manager, GitHub OIDC to AWS, container hardening, image scanning, CloudTrail, no public database or bucket.',
      evidence: 'IAM review, deny-test, scan results documented.',
    },
    noAiCheck:
      'From a clean environment, troubleshoot a deliberately unhealthy container and explain the deploy and rollback sequence.',
    concepts: [
      {
        id: 'p7-c1',
        title:
          'IAM: users vs roles, policies, trust policies, STS assume-role, least privilege, permission boundaries, how policies are evaluated.',
        status: 'not_started',
      },
      {
        id: 'p7-c2',
        title: 'VPC, subnets and security groups; ECS/Fargate vs a single instance; load balancer basics.',
        status: 'not_started',
      },
      {
        id: 'p7-c3',
        title:
          'S3 (private buckets, lifecycle rules, presigned URLs), SQS with dead-letter queues, CloudWatch metrics, logs and alarms, CloudTrail.',
        status: 'not_started',
      },
      {
        id: 'p7-c4',
        title: 'Secrets Manager or SSM Parameter Store and rotation; managed Postgres or a cheaper alternative.',
        status: 'not_started',
      },
      {
        id: 'p7-c5',
        title:
          'Terraform: plan, variables, remote state with locking, lifecycle (OpenTofu is largely compatible).',
        status: 'not_started',
      },
      {
        id: 'p7-c6',
        title:
          'GitHub Actions with OIDC to AWS (no long-lived keys); container hardening (non-root, minimal base image, no secrets in layers) and image scanning (Trivy).',
        status: 'not_started',
      },
      {
        id: 'p7-c7',
        title:
          'Cost awareness: NAT gateways, load balancers, managed databases and LLM spend. Model access through a provider API key in Secrets Manager, or Amazon Bedrock with an IAM role limited to the models you need.',
        status: 'not_started',
      },
    ],
    labs: [
      makeLab(
        'p7-lab1',
        'Write an IAM policy that allows one action on one resource, and prove every other action is denied.',
        'not_started'
      ),
      makeLab(
        'p7-lab2',
        'Assume a role through STS from the CLI and list what you can and cannot do.',
        'not_started'
      ),
      makeLab(
        'p7-lab3',
        'Use Terraform to create a bucket with a lifecycle rule, destroy it, apply it again, and read each plan.',
        'not_started'
      ),
      makeLab(
        'p7-lab4',
        'Build the same image two ways (a fat root image and a slim non-root one) and compare size and Trivy findings.',
        'not_started'
      ),
      makeLab(
        'p7-lab5',
        'Estimate your monthly bill on paper before building anything, then compare with the real bill after a week.',
        'not_started'
      ),
    ],
    milestones: [
      {
        id: 'p7-m1',
        title:
          'Containerize Sentinel (API, worker, gateway) and the fleet, and run everything locally with Compose (Postgres, Redis, MinIO).',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p7-m2',
        title:
          'Set a spending budget and alerts BEFORE creating any cloud resource. Check current free-tier or credit terms for new AWS accounts, because they change. Watch for NAT gateways, load balancers, managed databases and model usage.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p7-m3',
        title:
          'Write Terraform for two separate stacks, sentinel and fleet, each with its own IAM. Review the plan line by line before every apply.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p7-m4',
        title:
          'Deploy the fleet on ECS/Fargate (or a simpler single-instance setup) with a private database. Sentinel receives telemetry from the agent SDK and pulls CloudWatch metrics through a read-only role.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
        cutStep: 5,
      },
      {
        id: 'p7-m5',
        title:
          'Scoped remediation on ECS: roll back a task-definition revision or change the desired count using a role limited to the fleet’s service ARNs with explicit denies on everything else. Prove it by trying to touch another service and failing.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
        cutStep: 5,
      },
      {
        id: 'p7-m6',
        title:
          'Event-driven pipeline: move telemetry events through SQS with a dead-letter queue. Decide between Celery’s SQS transport and a small custom consumer, and write down the tradeoffs.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p7-m7',
        title:
          'CI/CD: tests → gitleaks, pip-audit, npm audit and Trivy → image build → deploy through OIDC, with a smoke test and a rollback step.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p7-m8',
        title:
          'Put all secrets in Secrets Manager or SSM, and confirm none appear in Git history, images or frontend bundles.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p7-m9',
        title:
          'Store model artifacts and the log archive in S3, with the model version pinned and its checksum verified at load time.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p7-m10',
        title: 'Add an LLM spend alarm in AWS alongside the Phase 4 application cap, and test both.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p7-m11',
        title:
          'CloudTrail cross-check: every automated action has a matching CloudTrail event, and you can write a query that proves it.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p7-m12',
        title:
          'Write a runbook: environment, safe rollback, secret rotation, cost estimate and destroy instructions.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p7-m13',
        title:
          'Optional: multi-AZ databases, Kubernetes, multi-region design, full destroy/apply drills, an AWS certification (only if your market scan supports it).',
        priority: 'OPTIONAL',
        status: 'not_started',
        note: '',
        cutStep: 1,
      },
    ],
    explainPrompts: [
      {
        id: 'p7-x1',
        prompt: 'What is the difference between an IAM user and an IAM role?',
        explained: false,
      },
      {
        id: 'p7-x2',
        prompt: 'What does a trust policy say, and who evaluates it?',
        explained: false,
      },
      {
        id: 'p7-x3',
        prompt: 'How does least privilege limit the blast radius if Sentinel itself is compromised?',
        explained: false,
      },
      {
        id: 'p7-x4',
        prompt: 'Why do NAT gateways surprise people on the bill?',
        explained: false,
      },
      {
        id: 'p7-x5',
        prompt: 'How does GitHub OIDC remove long-lived keys?',
        explained: false,
      },
      {
        id: 'p7-x6',
        prompt: 'What is the difference between a Fargate task role and an execution role?',
        explained: false,
      },
    ],
    evidence: [
      {
        id: 'p7-e1',
        title: 'A reproducible deployment, or a documented safe equivalent, is demonstrated.',
        done: false,
      },
      {
        id: 'p7-e2',
        title: 'No credentials in Git, images or frontend code; secret scanning runs in CI.',
        done: false,
      },
      {
        id: 'p7-e3',
        title: 'CI fails on test failures and on high-severity image findings; deploys have a smoke test and a rollback.',
        done: false,
      },
      {
        id: 'p7-e4',
        title: 'The deny-test proves Sentinel cannot touch services outside its allowlist, and you can explain each permission.',
        done: false,
      },
      {
        id: 'p7-e5',
        title: 'A cost estimate and spending guardrails are visible in the README.',
        done: false,
      },
      {
        id: 'p7-e6',
        title: 'You can explain routing from browser to gateway to API to database, and from telemetry to queue to detector to action.',
        done: false,
      },
    ],
    resources: [
      {
        id: 'p7-r1',
        title: 'AWS Documentation',
        url: 'https://docs.aws.amazon.com/',
        tag: 'Docs',
        targetId: 'p7-c1',
      },
      {
        id: 'p7-r2',
        title: 'Amazon Bedrock Docs',
        url: 'https://docs.aws.amazon.com/bedrock/',
        tag: 'Docs',
        targetId: 'p7-c7',
      },
      {
        id: 'p7-r3',
        title: 'Terraform Tutorials',
        url: 'https://developer.hashicorp.com/terraform/tutorials',
        tag: 'Docs',
        targetId: 'p7-m3',
      },
      {
        id: 'p7-r4',
        title: 'GitHub Actions Docs',
        url: 'https://docs.github.com/en/actions',
        tag: 'Docs',
        targetId: 'p7-m7',
      },
      {
        id: 'p7-r5',
        title: 'Docker Compose Docs',
        url: 'https://docs.docker.com/compose/',
        tag: 'Docs',
        targetId: 'p7-m1',
      },
      {
        id: 'p7-r6',
        title: 'Trivy Image Scanner',
        url: 'https://trivy.dev/',
        tag: 'Security',
        targetId: 'p7-lab4',
      },
    ],
  },
  {
    id: 'phase-8',
    number: '08',
    shortTitle: 'Production, Security, MCP & Chaos Demo',
    title: 'Phase 8: Production, security, MCP and the live chaos demo',
    duration: '5–7 wks',
    targetHours: 80,
    aiMode: 'Red-Team',
    aiModeVariant: 'rose',
    aiModeRules:
      'Use AI as a skeptical reviewer and attacker against your own system: challenge claims, request evidence, propose attacks, not praise. Verify everything it says.',
    outcome:
      'Evidence of reliability, security, performance and judgment, a small MCP server, and the demo that makes the whole project legible in 90 seconds.',
    securityDeliverable: {
      title: 'STRIDE, ASVS L1, ZAP Scan & MCP Tool Abuse',
      practice:
        'STRIDE, ASVS Level 1 subset, ZAP scan, incident drills, Data Privacy Act checklist, MCP tool abuse.',
      evidence: 'SECURITY.md with findings, fixes and residual risks.',
    },
    noAiCheck:
      'Implement a small new feature (for example a new detector type end to end), respond to an injected production-like failure, and explain your fix.',
    concepts: [
      {
        id: 'p8-c1',
        title:
          'Observability of the observer: heartbeats and dead-man’s switches (who watches the watcher?), structured logs with request IDs, OpenTelemetry basics, LLM observability (tokens, latency, cost, prompt version, eval drift).',
        status: 'not_started',
      },
      {
        id: 'p8-c2',
        title: 'Load testing with k6, profiling, capacity, and cost per million data points.',
        status: 'not_started',
      },
      {
        id: 'p8-c3',
        title: 'Threat modeling with STRIDE, OWASP ASVS Level 1, ZAP scanning, dependency and image scanning.',
        status: 'not_started',
      },
      {
        id: 'p8-c4',
        title:
          'Incident response and blameless postmortems; backups and restore rehearsals; data retention and deletion; Data Privacy Act basics.',
        status: 'not_started',
      },
      {
        id: 'p8-c5',
        title: 'MCP (Model Context Protocol): exposing read-only tools safely, and gating writes behind human approval.',
        status: 'not_started',
      },
    ],
    labs: [
      makeLab(
        'p8-lab1',
        'Add a heartbeat to Sentinel, kill it, and see who notices and how fast.',
        'not_started'
      ),
      makeLab(
        'p8-lab2',
        'Write a k6 ramp test and find the "knee" where latency climbs.',
        'not_started'
      ),
      makeLab(
        'p8-lab3',
        'Run STRIDE on one component on paper.',
        'not_started'
      ),
      makeLab(
        'p8-lab4',
        'Restore a backup into a scratch database and verify row counts.',
        'not_started'
      ),
      makeLab(
        'p8-lab5',
        'Write a blameless postmortem for a past bug of your own.',
        'not_started'
      ),
    ],
    milestones: [
      {
        id: 'p8-m1',
        title:
          'Self-monitoring: Sentinel monitors itself, with an external heartbeat that alerts if Sentinel goes silent.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p8-m2',
        title:
          'Operations dashboard: ingest rate, detection latency, false-alarm rate, action success, autonomy levels, AI cost and drift.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p8-m3',
        title:
          'Load test with k6: push telemetry at increasing rates, find the bottleneck, fix it, and report before/after numbers plus cost per million points.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p8-m4',
        title:
          'Update the threat model (STRIDE) for the deployed system. Run ZAP against staging, work through an ASVS Level 1 subset, and fix or document every finding in SECURITY.md.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
        cutStep: 6,
      },
      {
        id: 'p8-m5',
        title:
          'Test invalid inputs, unauthorized access, duplicate submissions, hostile telemetry and data deletion (deleting a workspace removes its telemetry and embeddings).',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p8-m6',
        title: 'Restore a database backup in a safe environment and write down the steps.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p8-m7',
        title:
          'Five incident drills, each with a short postmortem: a leaked API key (rotate and verify), a model-provider outage (the rules fallback works), a model or prompt regression (caught by the eval suite and replay set), a runaway remediation loop (flapping guard and kill switch), and a bad automatic action (automatic demotion).',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p8-m8',
        title:
          'MCP capstone (about one week): a small server in TypeScript or Python with read-only get_incident, query_metrics and list_services tools. Workspace scope comes from the authenticated token, never from model arguments. Any write-capable tool only creates a proposal that needs explicit human approval. Test it against tool-description poisoning, prompt injection inside logs and cross-workspace access, and document its permissions.',
        priority: 'APPLIED',
        status: 'not_started',
        note: '',
        cutStep: 2,
      },
      {
        id: 'p8-m9',
        title:
          'The live chaos demo: record a 90-second video (break the fleet, detect, explain, approve, recover, postmortem). Publish the 30-incident replay suite with its numbers, and add a sandbox where a reviewer can trigger a fault themselves.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p8-m10',
        title:
          'Polish: README, architecture diagram, eval reports (explainer and detector), model card, autonomy report, SECURITY.md, and a short case-study writeup.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'p8-m11',
        title:
          'Optional: a deep OpenTelemetry pipeline, SLO burn-rate alerts, a RAG docs copilot, GuardDuty and Security Hub, an AWS or security certification.',
        priority: 'OPTIONAL',
        status: 'not_started',
        note: '',
        cutStep: 1,
      },
    ],
    explainPrompts: [
      {
        id: 'p8-x1',
        prompt: 'Who watches the watcher, and how do you know it is working?',
        explained: false,
      },
      {
        id: 'p8-x2',
        prompt: 'What is the "knee" of a load curve, and why does it matter for capacity?',
        explained: false,
      },
      {
        id: 'p8-x3',
        prompt: 'What do the six letters of STRIDE stand for?',
        explained: false,
      },
      {
        id: 'p8-x4',
        prompt: 'What goes into a blameless postmortem, and what stays out?',
        explained: false,
      },
      {
        id: 'p8-x5',
        prompt: 'Why must MCP write tools be approval-gated?',
        explained: false,
      },
      {
        id: 'p8-x6',
        prompt: 'What residual risks does Sentinel still have?',
        explained: false,
      },
    ],
    evidence: [
      {
        id: 'p8-e1',
        title: 'One real performance improvement is supported by before/after measurements.',
        done: false,
      },
      {
        id: 'p8-e2',
        title:
          'Security tests show workspaces stay separated and untrusted inputs, including model inputs, are handled safely.',
        done: false,
      },
      {
        id: 'p8-e3',
        title: 'SECURITY.md lists findings, fixes and residual risks honestly.',
        done: false,
      },
      {
        id: 'p8-e4',
        title: 'Backup restore and the five incident procedures are documented and repeatable.',
        done: false,
      },
      {
        id: 'p8-e5',
        title:
          'The README has a diagram, the demo video, deployment and cost information, and links to the eval reports.',
        done: false,
      },
      {
        id: 'p8-e6',
        title: 'You can demonstrate a feature, debug a failure and explain it without AI.',
        done: false,
      },
    ],
    resources: [
      {
        id: 'p8-r1',
        title: 'OpenTelemetry Documentation',
        url: 'https://opentelemetry.io/docs/',
        tag: 'Docs',
        targetId: 'p8-c1',
      },
      {
        id: 'p8-r2',
        title: 'Grafana k6 Load Testing',
        url: 'https://grafana.com/docs/k6/latest/',
        tag: 'Docs',
        targetId: 'p8-m3',
      },
      {
        id: 'p8-r3',
        title: 'OWASP Top 10',
        url: 'https://owasp.org/www-project-top-ten/',
        tag: 'Security',
        targetId: 'p8-c3',
      },
      {
        id: 'p8-r4',
        title: 'OWASP ASVS Standard',
        url: 'https://owasp.org/www-project-application-security-verification-standard/',
        tag: 'Security',
        targetId: 'p8-m4',
      },
      {
        id: 'p8-r5',
        title: 'OWASP ZAP Scanner',
        url: 'https://www.zaproxy.org/',
        tag: 'Security',
        targetId: 'p8-m4',
      },
      {
        id: 'p8-r6',
        title: 'Model Context Protocol (MCP)',
        url: 'https://modelcontextprotocol.io/',
        tag: 'Docs',
        targetId: 'p8-m8',
      },
      {
        id: 'p8-r7',
        title: 'AWS Well-Architected Framework',
        url: 'https://aws.amazon.com/architecture/well-architected/',
        tag: 'Book',
        targetId: '',
      },
      {
        id: 'p8-r8',
        title: 'National Privacy Commission (RA 10173)',
        url: 'https://privacy.gov.ph/',
        tag: 'Security',
        targetId: 'p8-c4',
      },
    ],
  },
  {
    id: 'ongoing',
    number: '∞',
    shortTitle: 'Ongoing Track: Real SWE Readiness',
    title: 'Ongoing track: get ready for real SWE work',
    duration: 'Ongoing',
    targetHours: 60,
    aiMode: 'Independent',
    aiModeVariant: 'emerald',
    aiModeRules:
      'DSA, 5-minute teach-backs, and Review Gauntlets (30 min, 3–5 seeded defects, ≥80% target) are strictly No-AI.',
    outcome:
      'Sustained spaced retrieval, peer/mentor code reviews, internship/OJT applications after Phase 2 & 3, and 5–8 real Sentinel interview stories.',
    securityDeliverable: {
      title: 'Monthly Review Gauntlet & PR Checklist',
      practice:
        'Every 4–6 weeks, find 3–5 seeded defects in 30 minutes with no AI reviewer (target ≥80%), and apply the PR checklist weekly.',
      evidence: 'Gauntlet scores logged in AI_LOG.md.',
    },
    noAiCheck:
      'Pass the 9-dimension Junior Interview Readiness Check (API+DB, SQL from prompt, debugging, tradeoffs, service ops, AI/ML evals, AI security, automation risk, reviewing AI code) without AI.',
    concepts: [
      {
        id: 'ong-c1',
        title:
          'Spaced retrieval: answer last week’s explain-it questions from memory, then teach one concept back in five minutes.',
        status: 'not_started',
      },
      {
        id: 'ong-c2',
        title:
          'Two interview formats: fully without AI, and AI-allowed (how you would use it, what you would verify, what you would not delegate).',
        status: 'not_started',
      },
      {
        id: 'ong-c3',
        title:
          'Depth ladder: use it → explain it → modify it → rebuild it. Aim for "explain" on everything and "rebuild" on CORE ideas.',
        status: 'not_started',
      },
    ],
    labs: [
      makeLab(
        'ong-lab1',
        'Every 4–6 weeks: Take a 30-minute Review Gauntlet (find 3–5 seeded defects in an AI PR with no AI; target ≥80%) and log in AI_LOG.md.',
        'not_started'
      ),
      makeLab(
        'ong-lab2',
        'Weekly: Answer last week’s explain-it questions from memory and record a 5-minute teach-back voice memo.',
        'not_started'
      ),
    ],
    milestones: [
      {
        id: 'ong-m1',
        title:
          'Every week: Solve 2–3 DSA problems by pattern with no AI; revisit failures after 1 week and 1 month.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'ong-m2',
        title:
          'Every week: Answer last week’s explain-it questions from memory, then teach one concept back in five minutes.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'ong-m3',
        title: 'Every week: Use the PR review checklist on your own pull requests.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'ong-m4',
        title:
          'Every week: Log one thing learned, one error diagnosed, one security observation and one next step in STUDY_LOG.md.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'ong-m5',
        title:
          'Every 4–6 weeks: Get one focused review from a peer, instructor or mentor (What is incorrect? What is insecure? What is hard to maintain? What should I learn next? Or record a labeled self-review).',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'ong-m6',
        title: 'Every 4–6 weeks: Write a short design note on one tradeoff in your own project.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'ong-m7',
        title: 'Every 4–6 weeks: Take a review gauntlet and log the score in AI_LOG.md.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'ong-m8',
        title: 'From month 4: Keep GitHub tidy: clear READMEs and commit history.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'ong-m9',
        title:
          'From month 4: Apply for internships, OJT and junior roles at the end of Phase 2 and again after Phase 3. Ask your school about OJT and capstone options early; Sentinel and its eval reports may qualify as capstone material if your program allows.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'ong-m10',
        title:
          'From month 4: Join local communities (AWS User Groups, GDG chapters, Python and security meetups) and attend or help at one event per quarter.',
        priority: 'APPLIED',
        status: 'not_started',
        note: '',
      },
      {
        id: 'ong-m11',
        title:
          'From month 4: Publish 2–3 short writeups, for example: how Sentinel decides when a playbook has earned autonomy; the detector eval (including where the deep model lost); an incident postmortem.',
        priority: 'APPLIED',
        status: 'not_started',
        note: '',
      },
      {
        id: 'ong-m12',
        title:
          'From month 4: Practice interviews in two formats: fully without AI, and AI-allowed (how you would use it, what you would verify, what you would not delegate).',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'ong-m13',
        title: 'From month 4: Prepare a one-page resume and 5–8 real Sentinel interview stories.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
      {
        id: 'ong-m14',
        title:
          'From month 4: Repeat the market scan every 8–12 weeks and compare it with your Week 1 baseline.',
        priority: 'APPLIED',
        status: 'not_started',
        note: '',
      },
      {
        id: 'ong-m15',
        title:
          'From month 4: Keep 2–3 real projects connected to Sentinel and write down what confuses their owners.',
        priority: 'CORE',
        status: 'not_started',
        note: '',
      },
    ],
    explainPrompts: [
      {
        id: 'ong-x1',
        prompt:
          'Story 1: A duplicate delivery that would have rolled back production twice, and the idempotency key that stopped it.',
        explained: false,
      },
      {
        id: 'ong-x2',
        prompt:
          'Story 2: A model that lost to EWMA on one fault type, and what you decided because of it.',
        explained: false,
      },
      {
        id: 'ong-x3',
        prompt:
          'Story 3: A hostile log line from your red-team set and what stopped it.',
        explained: false,
      },
      {
        id: 'ong-x4',
        prompt:
          'Story 4: A time the explainer cited something that did not exist, and the grounding check that caught it.',
        explained: false,
      },
      {
        id: 'ong-x5',
        prompt:
          'Story 5: A playbook that earned autonomy, and one that was demoted.',
        explained: false,
      },
      {
        id: 'ong-x6',
        prompt: 'Story 6: A cross-workspace access bug you found and fixed.',
        explained: false,
      },
      {
        id: 'ong-x7',
        prompt: 'Story 7: A time AI-generated code was wrong and you caught it (AI_LOG.md).',
        explained: false,
      },
      {
        id: 'ong-x8',
        prompt: 'Story 8: A cost or incident decision, such as the spend-cap kill switch.',
        explained: false,
      },
    ],
    evidence: [
      {
        id: 'ong-e1',
        title: 'One-page resume + 5–8 concrete Sentinel interview stories ready.',
        done: false,
      },
      {
        id: 'ong-e2',
        title: 'STUDY_LOG.md and AI_LOG.md are current and reviewed monthly.',
        done: false,
      },
    ],
    resources: [
      {
        id: 'ong-r1',
        title: 'AWS Well-Architected Framework',
        url: 'https://aws.amazon.com/architecture/well-architected/',
        tag: 'Book',
        targetId: 'ong-m5',
      },
      {
        id: 'ong-r2',
        title: 'OWASP Top 10',
        url: 'https://owasp.org/www-project-top-ten/',
        tag: 'Security',
        targetId: 'ong-lab1',
      },
    ],
  },
];

export const AIML_FEATURES_DATA: AimlFeatureItem[] = [
  {
    id: 'aiml-1',
    num: '1',
    name: 'Incident explainer: ranked root-cause hypotheses with cited evidence',
    baseline: 'Rule-based runbook matcher',
    measure: 'accuracy@1 and @3 on 30 seeded incidents; citation validity; cost and latency',
    rule: 'Read-only tools; every cited value must exist in recorded data; the model never triggers actions',
    phase: 'Phase 4',
    status: 'Not Started',
  },
  {
    id: 'aiml-2',
    num: '2',
    name: 'Similar-incident retrieval (RAG over past incidents and postmortems)',
    baseline: 'No retrieval',
    measure: 'Explainer accuracy with and without it',
    rule: 'Workspace-scoped; retrieved text is data, not instructions',
    phase: 'Phase 4',
    status: 'Not Started',
  },
  {
    id: 'aiml-3',
    num: '3',
    name: 'Learned anomaly detector (autoencoder or sequence model)',
    baseline: 'EWMA/MAD, STL residuals, Isolation Forest',
    measure: 'Precision, recall, time-to-detect, false alarms per day, per fault type',
    rule: 'Shadow mode first; promotion gate; ONNX parity test',
    phase: 'Phase 5',
    status: 'Not Started',
  },
  {
    id: 'aiml-4',
    num: '4',
    name: 'Drift monitor and gated retraining',
    baseline: 'Manual retraining',
    measure: 'Drift flagged on an injected shift; challenger vs champion on the replay suite',
    rule: 'Automatic rollback of a bad model version',
    phase: 'Phase 5',
    status: 'Not Started',
  },
  {
    id: 'aiml-5',
    num: '5',
    name: 'Remediation proposals (a playbook picks an action)',
    baseline: 'Static runbook mapping',
    measure: 'Approval rate, success rate, count of harmful actions',
    rule: 'Typed, allowlisted tools; humans approve until autonomy is earned',
    phase: 'Phase 6',
    status: 'Not Started',
  },
  {
    id: 'aiml-6',
    num: '6',
    name: 'Postmortem draft',
    baseline: 'Template with timeline',
    measure: 'Grounding check (every fact exists in recorded events); reviewer edits per draft',
    rule: 'Draft only, labeled AI-generated',
    phase: 'Phase 6',
    status: 'Not Started',
  },
  {
    id: 'aiml-7',
    num: '7',
    name: 'Ask Sentinel (MCP, read-only tools)',
    baseline: 'Dashboard filters',
    measure: 'Tool-call accuracy on 30 questions',
    rule: 'Scope comes from the token; write tools only create approval-gated drafts',
    phase: 'Phase 8 (optional)',
    status: 'Not Started',
  },
];

export const PR_CHECKLIST_ITEMS: { id: string; text: string }[] = [
  { id: 'pr-1', text: 'The change solves a stated need and the scope is small.' },
  { id: 'pr-2', text: 'Tests include a failure case and run in CI.' },
  {
    id: 'pr-3',
    text: 'Inputs, auth, secrets and logging are handled safely; no new package was added without checking it.',
  },
  {
    id: 'pr-4',
    text: 'Telemetry is treated as untrusted; workspace scope comes from the server, never from the request body or a model.',
  },
  {
    id: 'pr-5',
    text: 'Any action is typed, allowlisted, idempotent, rate-limited, audited and reversible or approval-gated.',
  },
  { id: 'pr-6', text: 'DB changes have a migration and a rollback consideration.' },
  { id: 'pr-7', text: 'Docs say how to run, test and reproduce key results.' },
  { id: 'pr-8', text: 'Every AI suggestion was reviewed and independently verified.' },
  {
    id: 'pr-9',
    text: 'If a model is involved: untrusted text is never treated as instructions, there is a baseline and a fallback, and results are evaluated on a time-based split.',
  },
];

export const PORTFOLIO_DELIVERABLES: PortfolioDeliverable[] = [
  {
    id: 'port-1',
    title: 'Live Deployment & Public URL',
    phase: 'Phase 2 & 7',
    proof: 'Authenticated multi-tenant ingest API, Postgres, HTTPS live link & Terraform AWS stacks.',
    done: false,
  },
  {
    id: 'port-2',
    title: '90-Second Live Chaos Demo & 30-Incident Replay Suite',
    phase: 'Phase 8',
    proof: 'Break fleet live → detect → cite evidence → 1-tap rollback → postmortem draft + public sandbox.',
    done: false,
  },
  {
    id: 'port-3',
    title: 'Explainer Eval Report',
    phase: 'Phase 4',
    proof: '1-page report comparing accuracy@1/@3 against rules baseline, citation validity, latency and cost.',
    done: false,
  },
  {
    id: 'port-4',
    title: 'Detector Model Card',
    phase: 'Phase 5',
    proof: 'EWMA/MAD/IsolationForest vs PyTorch autoencoder/TCN on time-based splits, ONNX parity, drift policy.',
    done: false,
  },
  {
    id: 'port-5',
    title: 'Autonomy Promotion Report',
    phase: 'Phase 6',
    proof: '30+ incident replay proving L0 → L1 → L2 promotion and automatic demotion on injected bad action.',
    done: false,
  },
  {
    id: 'port-6',
    title: 'SECURITY.md + STRIDE Threat Model',
    phase: 'Phases 0–8',
    proof: '20+ hostile telemetry red-team set, BOLA/IDOR tests, IAM deny-test, ZAP & ASVS L1 findings.',
    done: false,
  },
  {
    id: 'port-7',
    title: 'AI_LOG.md + Review Gauntlet Results',
    phase: 'Ongoing',
    proof: 'Delegated ticket reviews, rejected AI defects, and ≥80% Review Gauntlet scores.',
    done: false,
  },
  {
    id: 'port-8',
    title: 'Ask Sentinel MCP Server',
    phase: 'Phase 8 (Cut #2)',
    proof: 'Token-scoped read-only MCP tools + approval-gated write proposals with injection tests.',
    done: false,
  },
];

export const CUT_ORDER_STEPS: CutOrderStep[] = [
  {
    step: 1,
    label: 'Cut 1: Tier 3 Stretch & Optional Features',
    detail:
      'Skip log template mining, SLO burn-rate alerts, chat-based approvals, cloud-cost pack, and phase Optional tracks.',
    weeksSavedMin: 1.5,
    weeksSavedMax: 2.0,
  },
  {
    step: 2,
    label: 'Cut 2: The MCP Capstone (Phase 8)',
    detail: 'Defer the Ask Sentinel MCP server until after core chaos demo & job applications.',
    weeksSavedMin: 1.0,
    weeksSavedMax: 1.5,
  },
  {
    step: 3,
    label: 'Cut 3: Automated Retraining (Phase 5)',
    detail: 'Keep the ONNX model and the drift monitor, but drop automated gated retraining.',
    weeksSavedMin: 1.0,
    weeksSavedMax: 1.5,
  },
  {
    step: 4,
    label: 'Cut 4: Gateway Depth (Phase 3)',
    detail: 'Keep a thin Fastify + Zod proxy rather than expanding gateway middleware.',
    weeksSavedMin: 1.0,
    weeksSavedMax: 1.5,
  },
  {
    step: 5,
    label: 'Cut 5: ECS/Fargate Complexity (Phase 7)',
    detail: 'Deploy on a single instance with Docker Compose instead of full ECS/Fargate orchestration.',
    weeksSavedMin: 1.5,
    weeksSavedMax: 2.5,
  },
  {
    step: 6,
    label: 'Cut 6: Deeper OWASP ZAP & ASVS L1 Work (Phase 8)',
    detail: 'Keep core STRIDE & security regression suite while trimming extended ZAP/ASVS audits.',
    weeksSavedMin: 1.0,
    weeksSavedMax: 2.0,
  },
];

export const NEVER_CUT_ITEMS: string[] = [
  'Replay suite and AI/ML evals',
  'Cross-workspace authorization (BOLA/IDOR) tests',
  '20+ hostile telemetry red-team set',
  'Earned-autonomy state machine & property tests',
  'Live deploy & SECURITY.md',
  'No-AI Concept Labs & Explain-It Checkpoints',
];

export const WHAT_CHANGED_V7: { change: string; why: string }[] = [
  {
    change: 'Sentinel replaces Hatian as the core project',
    why: 'You want AI analytics, deep learning and automation in one portfolio piece. Sentinel puts all three in a system that visibly works: it detects faults, explains them and fixes them. Operations skill is rare in junior portfolios, which makes it stand out for backend and cloud roles.',
  },
  {
    change: 'A learning layer in every phase: concepts, concept labs, explain-it checkpoints',
    why: 'The roadmap now teaches instead of only listing tasks. Labs are small throwaway exercises that build understanding before you apply it to Sentinel.',
  },
  {
    change: 'A new machine learning phase (Phase 5)',
    why: 'A trained anomaly model compared honestly against statistical baselines, served from ONNX, monitored for drift and retrained only through a promotion gate.',
  },
  {
    change: 'Auto-management with earned autonomy (Phase 6)',
    why: 'Remediation actions start as suggestions, are promoted to automatic only on measured evidence, and are demoted automatically when they misbehave.',
  },
  {
    change: 'A lab fleet you break on purpose',
    why: 'A small target system gives you labeled incidents for free and a real system to practice backend skills on.',
  },
  {
    change: 'Cloud means operating and securing, not only deploying',
    why: 'Sentinel watches an AWS-hosted fleet through least-privilege IAM roles, and every automated action is cross-checked in CloudTrail.',
  },
  {
    change: 'Kept from v7',
    why: 'A live link after Phase 2, baselines before models, eval-driven AI, the security thread, the four AI modes, the review gauntlet and the no-AI transfer checks.',
  },
];

export const OLD_VS_SENTINEL: { oldProcess: string; withSentinel: string }[] = [
  {
    oldProcess: 'Someone notices a dashboard spike, or a user complains hours later',
    withSentinel: 'A learned detector plus rules flag the anomaly within minutes',
  },
  {
    oldProcess: 'Engineers grep logs and guess',
    withSentinel: 'An explainer ranks root-cause hypotheses and cites the exact metrics and log lines',
  },
  {
    oldProcess: 'The runbook sits in a wiki',
    withSentinel: 'Runbook steps become typed remediation actions with limits',
  },
  {
    oldProcess: 'Someone rolls back by hand at 2 a.m.',
    withSentinel: 'A proposed rollback waits for one-tap approval; playbooks that earned trust run themselves within limits',
  },
  {
    oldProcess: 'Postmortems are written from memory a week later',
    withSentinel: 'The timeline and a postmortem draft come from recorded events',
  },
  {
    oldProcess: 'Alert fatigue',
    withSentinel: 'Deduplication and noise suppression, tuned by your feedback',
  },
];

export const SENTINEL_NEVER_DOES: string[] = [
  'Act on a service that is not on its allowlist',
  'Take a destructive or irreversible action without a human',
  'Let a model trigger an action directly',
  'Follow instructions it finds inside logs or metrics',
];

export const FEATURE_TIERS: { tier: string; scope: string }[] = [
  {
    tier: 'Tier 1 (Phases 1–3)',
    scope: 'Telemetry ingest, service health, threshold and statistical detectors, incidents with deduplication, a live console.',
  },
  {
    tier: 'Tier 2 (Phases 4–6)',
    scope: 'AI explainer, trained detector, remediation with approvals, earned autonomy, postmortem drafts.',
  },
  {
    tier: 'Tier 3 (Stretch / Cut #1)',
    scope: 'Log template mining, SLO burn-rate alerts, chat-based approvals, a cloud-cost anomaly pack.',
  },
];

export const ARCHITECTURE_LAYERS: {
  layer: string;
  technology: string;
  responsibility: string;
}[] = [
  {
    layer: 'Fleet (lab targets)',
    technology: '3 small Python services (orders-api, orders-worker, payments-stub) + Postgres + Redis',
    responsibility: 'The systems Sentinel watches; also where you learn backend basics',
  },
  {
    layer: 'Chaos harness',
    technology: 'Python scripts and flags',
    responsibility:
      'Injects latency, errors, memory leaks, CPU saturation, dependency outages, queue backlogs, bad deploys, lock contention, config errors; its log is your ground truth',
  },
  {
    layer: 'Agent SDK',
    technology: 'Small Python (later TypeScript) library',
    responsibility: 'Emits metrics, logs and deploy markers with batching and retry',
  },
  {
    layer: 'Ingest API',
    technology: 'FastAPI + Pydantic',
    responsibility: 'API-key auth, idempotent batches, rate limits, backpressure',
  },
  {
    layer: 'Storage',
    technology: 'PostgreSQL (time-bucketed tables, retention jobs), pgvector, S3',
    responsibility: 'Telemetry, incidents, explanations, model registry; archives and model artifacts',
  },
  {
    layer: 'Detection',
    technology: 'Plain Python detectors + ONNX Runtime',
    responsibility: 'Statistical and learned anomaly detection, replayable',
  },
  {
    layer: 'AI layer',
    technology: 'Provider-agnostic client',
    responsibility: 'Incident explainer with read-only tool calling; schema validation, caching, cost caps, fallbacks',
  },
  {
    layer: 'Remediation engine',
    technology: 'Celery + Redis/Valkey (SQS in Phase 7)',
    responsibility: 'Pipeline, typed action registry, approvals, earned-autonomy state machine',
  },
  {
    layer: 'Console',
    technology: 'React + TypeScript PWA',
    responsibility: 'Health, charts, incident timeline, approval inbox',
  },
  {
    layer: 'Gateway (small)',
    technology: 'Node + Fastify + Zod',
    responsibility: 'Cookie session, validation, rate limits, SSE passthrough',
  },
  {
    layer: 'Infrastructure',
    technology: 'Docker, AWS (ECS/Fargate, S3, SQS, CloudWatch, IAM), Terraform, GitHub Actions',
    responsibility: 'Reproducible build, deploy, least-privilege operation',
  },
];

export const DATA_MODEL_TABLES: {
  table: string;
  keyColumns: string;
  addedIn: string;
}[] = [
  {
    table: 'workspaces, users, memberships',
    keyColumns: 'workspace_id, email, password_hash or google_sub, role',
    addedIn: 'Phase 2',
  },
  {
    table: 'api_keys',
    keyColumns: 'workspace_id, key_hash, scopes, last_used_at, revoked_at',
    addedIn: 'Phase 2',
  },
  {
    table: 'services',
    keyColumns: 'id, workspace_id, name, environment, allowlisted',
    addedIn: 'Phase 2',
  },
  {
    table: 'metric_points',
    keyColumns: 'workspace_id, service_id, name, ts, value, labels (jsonb)',
    addedIn: 'Phase 2',
  },
  {
    table: 'log_events',
    keyColumns: 'workspace_id, service_id, ts, level, message, fields (jsonb)',
    addedIn: 'Phase 2',
  },
  {
    table: 'deploy_events',
    keyColumns: 'service_id, version, ts, actor, status',
    addedIn: 'Phase 2',
  },
  {
    table: 'incidents',
    keyColumns: 'id, service_id, status, severity, opened_at, resolved_at, dedupe_key (unique)',
    addedIn: 'Phase 2',
  },
  {
    table: 'detections',
    keyColumns: 'incident_id, detector, score, window, model_version',
    addedIn: 'Phase 2 (model_version in 5)',
  },
  {
    table: 'audit_log',
    keyColumns: 'actor, action, entity, entity_id, before/after hash, at',
    addedIn: 'Phase 2',
  },
  {
    table: 'explanations, ai_calls',
    keyColumns:
      'incident_id, model, prompt_version, hypotheses_json, evidence_refs, validation_status, tokens, latency_ms, cost_estimate',
    addedIn: 'Phase 4',
  },
  {
    table: 'incident_embeddings, feedback',
    keyColumns: 'pgvector column; incident_id, user_id, label (true_positive, false_positive, missed), note',
    addedIn: 'Phase 4',
  },
  {
    table: 'model_registry',
    keyColumns: 'name, version, metrics_json, status (champion, challenger, retired), artifact_uri, trained_on_range',
    addedIn: 'Phase 5',
  },
  {
    table: 'playbooks, actions',
    keyColumns:
      'trigger, conditions, tool, args_hash, autonomy_level, limits_json; status, approver, idempotency_key (unique), dry_run_result, undo_ref',
    addedIn: 'Phase 6',
  },
  {
    table: 'autonomy_history, pipeline_runs, dead_letters',
    keyColumns:
      'from_level, to_level, reason, metrics_snapshot; counts and errors; task, payload_ref, error, attempts',
    addedIn: 'Phase 6',
  },
];

export const DESIGN_RULES: string[] = [
  'Telemetry is untrusted input. Logs and labels can carry hostile text: sanitize on display and never treat them as instructions for a model.',
  'Ingest is idempotent. Agents retry, so the same batch id never counts twice.',
  'Workspace scope always comes from the API key or session on the server, never from the request body and never from a model.',
  'Detectors are deterministic functions of (data window, config, model version), so any incident can be replayed.',
  'Every automated action is typed, allowlisted, rate-limited, audited, and either reversible or approval-gated.',
  'Models propose, code validates, humans approve until autonomy is earned.',
  'Store time in UTC, define windows explicitly, and plan for late and missing data.',
  'Logs may contain personal data: redact before any hosted model call, set retention, and apply the Philippine Data Privacy Act (RA 10173) if you store user data. This is general guidance, not legal advice.',
  'Agents and automation never get production-wide credentials. The fleet is a lab you own.',
];

export const PROGRESSIVE_ENDPOINTS: string[] = [
  'GET /health',
  'POST /auth/login',
  'POST /ingest/metrics, /ingest/logs, /ingest/deploys (API key, batch_id)',
  'GET /services',
  'GET /services/{id}/metrics',
  'GET /incidents',
  'GET /incidents/{id}',
  'POST /incidents/{id}/feedback',
  'GET /incidents/{id}/explanation (Phase 4)',
  'GET /incidents/{id}/stream (SSE)',
  'GET /playbooks',
  'POST /actions/{id}/approve and /reject (Phase 6)',
  'POST /internal/detect (protected)',
];

export const CONCEPT_MAP_AREAS: {
  skillArea: string;
  coreConcepts: string;
  taughtIn: string;
  provedBy: string;
}[] = [
  {
    skillArea: 'Backend and APIs',
    coreConcepts: 'HTTP, REST, validation, authentication, idempotency, rate limiting, pagination',
    taughtIn: 'Phases 1–2',
    provedBy: 'Ingest API tests, cross-workspace tests',
  },
  {
    skillArea: 'Data and SQL',
    coreConcepts: 'Schemas, indexes, window functions, transactions, isolation, locks, migrations',
    taughtIn: 'Phase 2',
    provedBy: 'Benchmark, concurrency tests',
  },
  {
    skillArea: 'Reliability and observability',
    coreConcepts: 'Golden signals, latency percentiles, SLI/SLO, backpressure, retries, circuit breakers, incident response',
    taughtIn: 'Phases 1, 2, 6, 8',
    provedBy: 'Fleet incidents, drills',
  },
  {
    skillArea: 'Statistics and time series',
    coreConcepts: 'Windows, z-score, EWMA, seasonality, leakage, precision/recall, time-to-detect',
    taughtIn: 'Phases 1, 5',
    provedBy: 'Detector evals',
  },
  {
    skillArea: 'Applied AI',
    coreConcepts: 'Structured output, tool calling, grounding, RAG, evals, cost control, LLM security',
    taughtIn: 'Phase 4',
    provedBy: 'Eval report, red-team set',
  },
  {
    skillArea: 'Machine and deep learning',
    coreConcepts: 'Backpropagation, overfitting, time-based splits, autoencoders, sequence models, ONNX, drift, retraining',
    taughtIn: 'Phase 5',
    provedBy: 'Model card, champion/challenger',
  },
  {
    skillArea: 'Automation and distributed systems',
    coreConcepts: 'Queues, workers, idempotent effects, sagas, state machines, blast radius, dead letters',
    taughtIn: 'Phase 6',
    provedBy: 'Duplicate-delivery and autonomy tests',
  },
  {
    skillArea: 'Cloud and delivery',
    coreConcepts: 'IAM, VPC, ECS, S3, SQS, Terraform, OIDC CI/CD, cost',
    taughtIn: 'Phase 7',
    provedBy: 'Live deploy, runbook',
  },
  {
    skillArea: 'Front end',
    coreConcepts: 'TypeScript, React, SSE, charting, XSS, CSP',
    taughtIn: 'Phase 3',
    provedBy: 'Console, Playwright',
  },
  {
    skillArea: 'Security',
    coreConcepts: 'Threat modeling, BOLA, SQL/log/prompt injection, SSRF, least privilege',
    taughtIn: 'Every phase',
    provedBy: 'SECURITY.md',
  },
  {
    skillArea: 'Engineering judgment',
    coreConcepts: 'Specs, reviewing AI code, tradeoffs, writing',
    taughtIn: 'Every phase',
    provedBy: 'AI_LOG.md, writeups',
  },
];

export const STUDY_HABITS: { title: string; detail: string }[] = [
  {
    title: 'Predict, then run',
    detail: 'Before you run a test, query, load test or training job, write down what you expect. A wrong prediction is the fastest teacher; log it.',
  },
  {
    title: 'Retrieve, don’t reread',
    detail: 'In your weekly review, answer last week’s explain-it questions from memory, then again after 1 week and 1 month (the same spacing as your DSA retries).',
  },
  {
    title: 'Teach back',
    detail: 'Once a week, explain one concept in five minutes to a classmate or a voice memo.',
  },
  {
    title: 'Keep an error log',
    detail: 'Record what failed and how you investigated it. Recurring errors become your personal checklist.',
  },
  {
    title: 'Climb the depth ladder',
    detail: 'use it → explain it → modify it → rebuild it. Aim for “explain” on everything and “rebuild” on the CORE ideas (sliding windows, idempotency, state machines, a tiny neural network).',
  },
  {
    title: 'Concept lab template',
    detail: 'question • prediction • experiment • result • what surprised me • explain it in three sentences.',
  },
];

export const LEARNING_LOOP_STEPS: string[] = [
  '(1) Understand: read the official docs, then ask AI for a short explanation if needed.',
  '(2) Attempt: write the plan, code and one test yourself.',
  '(3) Review: have AI find edge cases and security issues, and verify every claim.',
  '(4) Transfer: within 7–14 days, solve a different version with no AI.',
];

export const AI_MODES_TABLE: {
  mode: string;
  when: string;
  allowed: string;
}[] = [
  {
    mode: 'Independent',
    when: 'Diagnostics, interviews, concept-lab checks, transfer checks',
    allowed: 'No AI',
  },
  {
    mode: 'Guided',
    when: 'New or confusing concepts; all of Phases 0–1',
    allowed: 'Explanations, questions, hints, tiny unrelated examples',
  },
  {
    mode: 'Assisted',
    when: 'Normal development',
    allowed: 'Review, test suggestions and boilerplate you inspect and can explain',
  },
  {
    mode: 'Delegated',
    when: 'Scoped tickets from Phase 2, in areas where you passed the no-AI check',
    allowed: 'An agent implements a ticket you wrote, against tests you defined, on a branch in a sandbox; you review every line',
  },
];

export const DELEGATED_MODE_RULES: string[] = [
  'Write the ticket first: goal, constraints, files in scope, and the failing tests that define done. Write at least the first test yourself.',
  'Work on a branch in a sandbox (devcontainer or Docker) with no production credentials, no AWS admin keys and no real user data.',
  'Keep diffs reviewable in 20–30 minutes. Add one test the agent did not write. Reject anything you cannot explain.',
  'Keep an AGENTS.md (or CLAUDE.md) with how to run tests, code style and off-limits areas.',
  'Gated areas stay Guided or Assisted until you pass the no-AI check for them: authentication, migrations, IAM, Terraform apply, detector math, idempotency and concurrency code, the autonomy state machine, and anything that authorizes an action.',
  'Anything an agent reads from outside your repo (web pages, issues, logs, tool output) is untrusted and may carry hijacking instructions.',
  'Log every delegated task in AI_LOG.md: date, task, what the AI got wrong, what you caught and how, what you changed, what you learned. Review it monthly.',
];

export const SECURITY_LEARNING_RULES: { id: string; text: string }[] = [
  { id: 'slr-1', text: 'Never keep code you cannot explain line by line.' },
  { id: 'slr-2', text: 'Never paste credentials, personal data or private code into unapproved tools.' },
  { id: 'slr-3', text: 'Run tests and read the official docs before accepting an AI claim.' },
  {
    id: 'slr-4',
    text: 'Verify every suggested package exists, is maintained and is the one you meant (AI tools invent package names, and attackers register them). Use lockfiles, pip-audit and npm audit.',
  },
  { id: 'slr-5', text: 'Review all AI-generated diffs, shell commands and infrastructure changes yourself.' },
  { id: 'slr-6', text: 'Treat MCP servers, agent plugins and model files as code you are executing; load only from sources you trust.' },
  { id: 'slr-7', text: 'Retake failed independent tasks with a new scenario, not the old answer.' },
];

export const JUNIOR_READINESS_CHECK: {
  id: string;
  canYou: string;
  evidence: string;
}[] = [
  {
    id: 'jrc-1',
    canYou: 'Explain an API + DB feature',
    evidence: 'Walk through one ingest request, its idempotency key and its tests',
  },
  {
    id: 'jrc-2',
    canYou: 'Write SQL from a prompt',
    evidence: 'A join, a window function and an index decision without AI',
  },
  {
    id: 'jrc-3',
    canYou: 'Debug an unexpected error',
    evidence: 'Reproduce, isolate and fix using logs and tests',
  },
  {
    id: 'jrc-4',
    canYou: 'Discuss design tradeoffs',
    evidence: 'Why an idempotent ingest, why a queue, why a gateway, why ONNX',
  },
  {
    id: 'jrc-5',
    canYou: 'Operate your service',
    evidence: 'Explain build, deploy, health checks, rollback and basic cost',
  },
  {
    id: 'jrc-6',
    canYou: 'Evaluate an AI or ML feature',
    evidence: 'Show your golden set, metrics, baseline comparison and a case where the model lost',
  },
  {
    id: 'jrc-7',
    canYou: 'Secure an AI feature',
    evidence: 'Explain prompt injection with an example from your red-team set',
  },
  {
    id: 'jrc-8',
    canYou: 'Reason about automation risk',
    evidence: 'Explain earned autonomy, blast radius and why irreversible actions need a human',
  },
  {
    id: 'jrc-9',
    canYou: 'Review AI-generated code',
    evidence: 'Show your gauntlet score and AI_LOG.md entries of what you rejected',
  },
];

export const NICHE_GUIDANCE = {
  postpone:
    'Several primary backend frameworks at once; Kubernetes and advanced microservices; Rust or Go as a first language; agent frameworks and LLM fine-tuning before you have raw tool calling and an eval harness; large autonomous-agent projects beyond Sentinel’s scope.',
  avoid:
    'Shipping a vibe-coded system you cannot explain, debug or secure; complex frontends before the backend is correct; collecting certifications before you have hands-on evidence.',
  smallExperiments:
    'ML engineering (a second model family or a pretrained forecaster as a baseline), site reliability (a full chaos-and-recovery drill with alerts), application and AI security (a web security lab write-up, or a permissioned test of a friend’s project), data engineering (a telemetry-to-warehouse ETL with dbt or Airflow), distributed systems (improve ingest throughput or queue semantics).',
};

export const DEFINITION_OF_DONE: { id: string; text: string }[] = [
  { id: 'dod-1', text: 'It runs from a fresh setup.' },
  { id: 'dod-2', text: 'There are success and failure tests, including a security test where relevant.' },
  { id: 'dod-3', text: 'You can describe design tradeoffs and common failure modes.' },
  { id: 'dod-4', text: 'Your concept labs are done and your explain-it questions are answered aloud without notes.' },
  { id: 'dod-5', text: 'Work is documented and visible in Git; SECURITY.md and AI_LOG.md are current.' },
  { id: 'dod-6', text: 'You can complete a related new task without AI after 7–14 days.' },
];

export const PDF_OUTLINES = {
  agentTicket: `goal in one sentence • context, files in scope, files off-limits • acceptance tests I wrote (failing first) • security considerations (inputs, auth, data) • definition of done (tests and lint pass, diff reviewable line by line) • after: review notes and an AI_LOG.md entry.`,
  securityMd: `scope and assets • threat model summary (STRIDE table) • tests performed (date, method, tool, result) • findings and fixes • residual risks • data handled and retention (Data Privacy Act notes) • how to report a vulnerability.`,
  evalReport: `question and hypothesis • dataset (size, source, how labeled, known biases) • approaches compared, including the baseline • metrics, latency and cost • failures with examples • recommendation and limits.`,
  modelCard: `purpose and intended use • training data and time range • evaluation split and metrics per fault type • known failure modes • drift and retraining policy • owner and version.`,
  portfolioReadme: `the problem and the 90-second demo • architecture diagram and stack in plain language • five-minute local setup with the fleet and sample data • screenshots or API examples, tests and a few real metrics • links to the eval reports, model card, autonomy report and SECURITY.md • known limitations • a live demo or sandbox if safely deployable.`,
};

export const NEXT_7_DAYS_ITEMS: { id: string; text: string }[] = [
  { id: 'n7-1', text: 'Create or clean the sentinel repository and write the five-sentence problem statement.' },
  { id: 'n7-2', text: 'Enable 2FA on GitHub and install a gitleaks pre-commit hook.' },
  { id: 'n7-3', text: 'Ask two people who run something that can break how they found out last time, and write five lines about each answer.' },
  { id: 'n7-4', text: 'Start the market scan: record at least 10 postings in a spreadsheet.' },
  { id: 'n7-5', text: 'Do Phase 0 concept labs 1 and 2 (process and signals, then a log-tailing error counter). Write your prediction before you run each one.' },
  { id: 'n7-6', text: 'Build a tiny FastAPI service with /health and a script that makes it fail on purpose for 30 seconds while logging the start and stop times.' },
  { id: 'n7-7', text: 'Write a function that counts errors per minute from its log with four tests: two successes, and two failures (empty log, malformed line).' },
  { id: 'n7-8', text: 'Ask AI to critique your test gaps, then verify its suggestions yourself.' },
  { id: 'n7-9', text: 'At the end of the week, answer the Phase 0 explain-it questions aloud without notes, and explain your function from memory.' },
];

export const PDF_REMINDER =
  'This document is a learning framework, not a promise of employment. Adjust pacing to school responsibilities and your results. Keep the core engineering habits; change optional tools and your niche based on your experience and verified job requirements. Tool names, prices, free-tier terms, model licenses and resource links change quickly, so check current documentation before relying on them. Security testing should only target systems you own or have written permission to test. Do not run chaos experiments or automated remediation against anything you do not own. The Data Privacy Act notes are general guidance, not legal advice.';

export function createInitialState(): RoadmapState {
  return {
    theme: 'dark',
    activeView: 'graph',
    activePhaseId: 'phase-0',
    phaseFilter: 'all',
    diagramFilter: 'all',
    logsSubTab: 'study',
    selectedLabKey: { phaseId: 'phase-0', labId: 'p0-lab1' },
    selectedScorerPhaseId: 'phase-0',
    phases: JSON.parse(JSON.stringify(PHASES_V8)) as PhaseData[],
    noAiPassed: {
      'phase-0': false,
      'phase-1': false,
      'phase-2': false,
      'phase-3': false,
      'phase-4': false,
      'phase-5': false,
      'phase-6': false,
      'phase-7': false,
      'phase-8': false,
      ongoing: false,
    },
    securityVerified: {
      'phase-0': false,
      'phase-1': false,
      'phase-2': false,
      'phase-3': false,
      'phase-4': false,
      'phase-5': false,
      'phase-6': false,
      'phase-7': false,
      'phase-8': false,
      ongoing: false,
    },
    hoursLogged: {
      'phase-0': 0,
      'phase-1': 0,
      'phase-2': 0,
      'phase-3': 0,
      'phase-4': 0,
      'phase-5': 0,
      'phase-6': 0,
      'phase-7': 0,
      'phase-8': 0,
      ongoing: 0,
    },
    aimlStatuses: {
      'aiml-1': 'Not Started',
      'aiml-2': 'Not Started',
      'aiml-3': 'Not Started',
      'aiml-4': 'Not Started',
      'aiml-5': 'Not Started',
      'aiml-6': 'Not Started',
      'aiml-7': 'Not Started',
    },
    prChecklist: {},
    portfolioDone: {},
    cutStepsEnabled: {
      1: false,
      2: false,
      3: false,
      4: false,
      5: false,
      6: false,
    },
    studyLogs: [],
    aiLogs: [],
    gauntlets: [],
    transferScores: {},
    next7DaysDone: {},
    securityRulesDone: {},
    definitionOfDone: {},
    readinessDone: {},
    openNotes: {},
    openLabs: {},
  };
}

export function mergeRoadmapState(
  parsed: Partial<RoadmapState> | null | undefined
): RoadmapState {
  const base = createInitialState();
  if (!parsed || typeof parsed !== 'object') {
    return base;
  }

  return {
    ...base,
    ...parsed,
    phases:
      Array.isArray(parsed.phases) && parsed.phases.length >= 9
        ? parsed.phases
        : base.phases,
    noAiPassed: { ...base.noAiPassed, ...(parsed.noAiPassed ?? {}) },
    securityVerified: { ...base.securityVerified, ...(parsed.securityVerified ?? {}) },
    hoursLogged: { ...base.hoursLogged, ...(parsed.hoursLogged ?? {}) },
    aimlStatuses: { ...base.aimlStatuses, ...(parsed.aimlStatuses ?? {}) },
    prChecklist: { ...base.prChecklist, ...(parsed.prChecklist ?? {}) },
    portfolioDone: { ...base.portfolioDone, ...(parsed.portfolioDone ?? {}) },
    cutStepsEnabled: { ...base.cutStepsEnabled, ...(parsed.cutStepsEnabled ?? {}) },
    studyLogs: Array.isArray(parsed.studyLogs) ? parsed.studyLogs : base.studyLogs,
    aiLogs: Array.isArray(parsed.aiLogs) ? parsed.aiLogs : base.aiLogs,
    gauntlets: Array.isArray(parsed.gauntlets) ? parsed.gauntlets : base.gauntlets,
    transferScores: { ...base.transferScores, ...(parsed.transferScores ?? {}) },
    next7DaysDone: { ...base.next7DaysDone, ...(parsed.next7DaysDone ?? {}) },
    securityRulesDone: { ...base.securityRulesDone, ...(parsed.securityRulesDone ?? {}) },
    definitionOfDone: { ...base.definitionOfDone, ...(parsed.definitionOfDone ?? {}) },
    readinessDone: { ...base.readinessDone, ...(parsed.readinessDone ?? {}) },
    openNotes: { ...base.openNotes, ...(parsed.openNotes ?? {}) },
    openLabs: { ...base.openLabs, ...(parsed.openLabs ?? {}) },
  };
}

export function hasLocalProgress(state: RoadmapState): boolean {
  const base = createInitialState();

  for (let i = 0; i < state.phases.length; i += 1) {
    const phase = state.phases[i];
    const basePhase = base.phases.find((p) => p.id === phase.id);
    if (
      phase.concepts.some((c) => c.status !== 'not_started') ||
      phase.labs.some(
        (l) =>
          l.status !== 'not_started' ||
          Boolean(
            l.question ||
              l.prediction ||
              l.experiment ||
              l.result ||
              l.surprised ||
              l.threeSentences
          )
      ) ||
      phase.milestones.some(
        (m) => m.status !== 'not_started' || Boolean(m.note)
      ) ||
      phase.explainPrompts.some((x) => x.explained) ||
      phase.evidence.some((e) => e.done)
    ) {
      return true;
    }
    if (basePhase && phase.resources.length !== basePhase.resources.length) {
      return true;
    }
  }

  const hasTruthy = (record: Record<string, boolean>) =>
    Object.values(record).some(Boolean);

  if (
    hasTruthy(state.noAiPassed) ||
    hasTruthy(state.securityVerified) ||
    Object.values(state.hoursLogged).some((h) => Number(h) > 0) ||
    Object.values(state.aimlStatuses).some((s) => s !== 'Not Started') ||
    hasTruthy(state.prChecklist) ||
    hasTruthy(state.portfolioDone) ||
    hasTruthy(state.cutStepsEnabled) ||
    hasTruthy(state.next7DaysDone) ||
    hasTruthy(state.securityRulesDone) ||
    hasTruthy(state.definitionOfDone) ||
    hasTruthy(state.readinessDone) ||
    state.studyLogs.length > 0 ||
    state.aiLogs.length > 0 ||
    state.gauntlets.length > 0 ||
    Object.keys(state.transferScores).length > 0
  ) {
    return true;
  }

  return false;
}

export function loadRoadmapState(): RoadmapState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<RoadmapState>;
      return mergeRoadmapState(parsed);
    }
  } catch {
    // Ignore parse errors
  }
  return createInitialState();
}

export function cycleStatus(status: ItemStatus): ItemStatus {
  if (status === 'not_started') return 'in_progress';
  if (status === 'in_progress') return 'completed';
  return 'not_started';
}

export function getPhaseStats(
  phase: PhaseData,
  cutStepsEnabled?: Record<number, boolean>
): PhaseStats {
  const activeMilestones = cutStepsEnabled
    ? phase.milestones.filter((m) => !(m.cutStep && cutStepsEnabled[m.cutStep]))
    : phase.milestones;

  const statuses: ItemStatus[] = [
    ...phase.concepts.map((c) => c.status),
    ...phase.labs.map((l) => l.status),
    ...activeMilestones.map((m) => m.status),
    ...phase.explainPrompts.map((x) => (x.explained ? 'completed' : 'not_started')),
    ...phase.evidence.map((e) => (e.done ? 'completed' : 'not_started')),
  ];

  const total = statuses.length;
  const done = statuses.filter((s) => s === 'completed').length;
  const inProgress = statuses.filter((s) => s === 'in_progress').length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  return { total, done, inProgress, pct };
}

export function getGlobalStats(state: RoadmapState): GlobalStats {
  let total = 0;
  let done = 0;
  let inProgress = 0;
  let hours = 0;
  state.phases.forEach((p) => {
    const s = getPhaseStats(p, state.cutStepsEnabled);
    total += s.total;
    done += s.done;
    inProgress += s.inProgress;
    hours += Number(state.hoursLogged[p.id] || 0);
  });

  let savedMin = 0;
  let savedMax = 0;
  CUT_ORDER_STEPS.forEach((step) => {
    if (state.cutStepsEnabled[step.step]) {
      savedMin += step.weeksSavedMin;
      savedMax += step.weeksSavedMax;
    }
  });

  const minWeeksTarget = Math.max(38, Math.round(45 - savedMin));
  const maxWeeksTarget = Math.max(50, Math.round(61 - savedMax));
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  const weeksEst = Math.round(hours / 12);
  return {
    total,
    done,
    inProgress,
    pct,
    hours,
    weeksEst,
    minWeeksTarget,
    maxWeeksTarget,
  };
}

export function getDomain(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

export function getAiBadgeClasses(variant: AiModeVariant): string {
  if (variant === 'emerald') {
    return 'bg-secondary-tint text-secondary border-secondary-border';
  }
  if (variant === 'amber') {
    return 'bg-amber-tint text-amber border-amber-border';
  }
  if (variant === 'violet') {
    return 'bg-violet-tint text-violet-accent border-violet-border';
  }
  if (variant === 'rose') {
    return 'bg-error-tint text-error border-error-border';
  }
  return 'bg-primary-tint text-primary border-primary-border';
}

export function getPriorityBadgeClasses(priority: string): string {
  if (priority === 'CORE') {
    return 'bg-primary-tint text-primary border-primary-border';
  }
  if (priority === 'APPLIED') {
    return 'bg-secondary-tint text-secondary border-secondary-border';
  }
  return 'bg-surface-container-high text-on-surface-variant border-zinc-border';
}

export function getTagBadgeClasses(tag: string): string {
  if (tag === 'Security') {
    return 'bg-error-tint text-error border-error-border';
  }
  if (tag === 'Docs') {
    return 'bg-primary-tint text-primary border-primary-border';
  }
  if (tag === 'Book') {
    return 'bg-amber-tint text-amber border-amber-border';
  }
  if (tag === 'Lab') {
    return 'bg-secondary-tint text-secondary border-secondary-border';
  }
  if (tag === 'Video' || tag === 'Repo') {
    return 'bg-violet-tint text-violet-accent border-violet-border';
  }
  return 'bg-surface-container-high text-on-surface-variant border-zinc-border';
}
