import type { ErrorPattern } from "./types";

/**
 * Pattern database — ordered from most-specific to most-generic.
 * First match wins. Every pattern has an actionable 2-3 sentence fix.
 */
export const PATTERNS: ErrorPattern[] = [
  // ───────────────────────── Java / JVM ─────────────────────────
  {
    regex: /java\.lang\.OutOfMemoryError.*(Java heap space|GC overhead limit exceeded)/i,
    category: "Memory",
    severity: "critical",
    fix: "The JVM exhausted its heap. Increase maximum heap with `-Xmx4g` (or higher), profile for leaks using VisualVM or a heap dump (`-XX:+HeapDumpOnOutOfMemoryError`), and look for unbounded caches or collections holding references after use.",
    tag: "Java",
  },
  {
    regex: /java\.lang\.OutOfMemoryError.*Metaspace/i,
    category: "Memory",
    severity: "critical",
    fix: "Metaspace is full — usually caused by classloader leaks (common in hot-reload frameworks). Raise `-XX:MaxMetaspaceSize=512m` and audit for code that dynamically loads classes without discarding the loader.",
    tag: "Java",
  },
  {
    regex: /java\.lang\.OutOfMemoryError/i,
    category: "Memory",
    severity: "critical",
    fix: "The JVM ran out of memory. Increase heap with `-Xmx`, capture a heap dump with `-XX:+HeapDumpOnOutOfMemoryError`, and analyze it in Eclipse MAT to find the retention path of the largest objects.",
    tag: "Java",
  },
  {
    regex: /java\.lang\.StackOverflowError/,
    category: "Code Error",
    severity: "critical",
    fix: "Unbounded recursion blew the call stack. Find the recursive method in the trace and add a base case or convert to iteration. If the recursion is legitimate, bump the stack size with `-Xss2m`.",
    tag: "Java",
  },
  {
    regex: /java\.lang\.NullPointerException/,
    category: "Code Error",
    severity: "error",
    fix: "A null reference was dereferenced. Use the line number in the stack trace to find the call, add a null guard or use `Optional`, and trace upstream to understand why null was propagated in the first place.",
    tag: "Java",
  },
  {
    regex: /java\.lang\.(ClassNotFoundException|NoClassDefFoundError)/,
    category: "Dependency",
    severity: "critical",
    fix: "A required class is missing from the runtime classpath. Verify the dependency is in your build (Maven/Gradle), confirm it's included in the final jar/war, and check for version mismatches between compile-time and runtime classpaths.",
    tag: "Java",
  },
  {
    regex: /java\.util\.ConcurrentModificationException/,
    category: "Concurrency",
    severity: "error",
    fix: "A collection was modified while being iterated. Either use an iterator's own `remove()` method, switch to a `CopyOnWriteArrayList`/`ConcurrentHashMap`, or take a snapshot copy before iterating.",
    tag: "Java",
  },
  {
    regex: /java\.lang\.IllegalStateException/,
    category: "Code Error",
    severity: "error",
    fix: "An object was used in an invalid state. Read the exception message for the specific invariant that was broken; common causes are double-closing resources, using builders after `build()`, or calling methods out of lifecycle order.",
    tag: "Java",
  },
  {
    regex: /java\.net\.ConnectException|Connection refused/i,
    category: "Network",
    severity: "error",
    fix: "The target service refused the connection — it's either down or the port/host is wrong. Confirm the service is running (`ss -tlnp`), verify the DNS name resolves, and check firewall rules allow the port.",
    tag: "Network",
  },
  {
    regex: /java\.net\.SocketTimeoutException|Read timed out/i,
    category: "Network",
    severity: "warning",
    fix: "A network call exceeded its timeout. Increase the read timeout on the HTTP/socket client if the endpoint is legitimately slow, add retries with exponential backoff, or investigate why the upstream is slow.",
    tag: "Network",
  },
  {
    regex: /java\.io\.FileNotFoundException/,
    category: "File I/O",
    severity: "error",
    fix: "The file path does not exist or is unreadable. Verify the path is correct (relative paths resolve against the working dir), check file permissions, and make sure the file isn't being deleted by another process.",
    tag: "Java",
  },
  {
    regex: /\[GC.*\]\s+(\d{4,})\s*ms|GC pause.*(\d{4,})ms/i,
    category: "Performance",
    severity: "warning",
    fix: "A garbage-collection pause exceeded one second — this causes user-visible latency. Consider switching to G1GC or ZGC, tuning heap sizing, or reducing allocation rate in hot paths.",
    tag: "Java",
  },

  // ───────────────────────── Python ─────────────────────────
  {
    regex: /(ModuleNotFoundError|ImportError):\s*No module named/i,
    category: "Dependency",
    severity: "critical",
    fix: "A Python package is missing from the environment. Install it with `pip install <name>` (or add it to `requirements.txt` / `pyproject.toml`), and verify you're running in the correct virtual environment.",
    tag: "Python",
  },
  {
    regex: /(IndentationError|TabError)/,
    category: "Syntax",
    severity: "critical",
    fix: "Python detected inconsistent indentation. Configure your editor to insert 4 spaces on tab and run `python -m reindent` or `black` to normalize. Never mix tabs and spaces in the same block.",
    tag: "Python",
  },
  {
    regex: /RecursionError/,
    category: "Code Error",
    severity: "critical",
    fix: "Python's recursion limit (default 1000) was hit. Either refactor to an iterative algorithm or raise the limit with `sys.setrecursionlimit(5000)` — but only if the recursion is genuinely bounded.",
    tag: "Python",
  },
  {
    regex: /MemoryError/,
    category: "Memory",
    severity: "critical",
    fix: "Python ran out of memory. Stream large datasets with generators instead of lists, use `numpy`/`pandas` with appropriate dtypes, and inspect memory usage with `tracemalloc` or `memory_profiler`.",
    tag: "Python",
  },
  {
    regex: /TypeError:.*(takes.*positional argument|got an unexpected keyword argument)/,
    category: "Code Error",
    severity: "error",
    fix: "A function was called with the wrong argument signature. Check the function definition for the expected parameters; this usually happens after an API change where not all callers were updated.",
    tag: "Python",
  },
  {
    regex: /(KeyError|IndexError):/,
    category: "Code Error",
    severity: "error",
    fix: "A dict key or list index didn't exist. Use `.get(key, default)` for dicts, bounds-check lists before indexing, and add logging to understand why the expected data isn't present.",
    tag: "Python",
  },
  {
    regex: /ConnectionRefusedError|\[Errno 111\]/,
    category: "Network",
    severity: "error",
    fix: "Python couldn't reach the target service. Check that the service is listening on the expected port, verify the address isn't localhost-only when connecting from another host, and confirm firewall rules.",
    tag: "Network",
  },
  {
    regex: /PermissionError|\[Errno 13\]/,
    category: "Permissions",
    severity: "error",
    fix: "The process doesn't have permission for this file/socket. Check ownership and mode with `ls -l`, run as the correct user, or `chmod`/`chown` the target. Avoid running as root as a workaround.",
    tag: "Python",
  },

  // ───────────────────────── Node.js ─────────────────────────
  {
    regex: /Error:\s*ECONNREFUSED/,
    category: "Network",
    severity: "error",
    fix: "Node couldn't connect — the downstream is down, wrong port, or blocked. Confirm the service is up (`curl localhost:PORT`), double-check the config host/port, and ensure Docker network names match.",
    tag: "Node.js",
  },
  {
    regex: /Error:\s*EADDRINUSE/,
    category: "Network",
    severity: "error",
    fix: "Another process is already bound to this port. Find and stop it with `lsof -i :PORT` (or `netstat -ano | findstr PORT` on Windows), or change the port your app listens on.",
    tag: "Node.js",
  },
  {
    regex: /FATAL ERROR:.*(heap out of memory|Allocation failed)/i,
    category: "Memory",
    severity: "critical",
    fix: "V8 ran out of heap. Increase with `NODE_OPTIONS=--max-old-space-size=4096`, but also profile memory — this is often an unbounded array or event-listener leak rather than a true need for more memory.",
    tag: "Node.js",
  },
  {
    regex: /UnhandledPromiseRejection|Unhandled promise rejection/i,
    category: "Code Error",
    severity: "error",
    fix: "A promise rejected and nothing caught it. Add `.catch()` on the promise chain, wrap awaits in try/catch, and register a `process.on('unhandledRejection')` handler as a safety net that logs with full context.",
    tag: "Node.js",
  },
  {
    regex: /Error:\s*Cannot find module/,
    category: "Dependency",
    severity: "critical",
    fix: "A Node module is missing or the path is wrong. Run `npm install` (or `npm ci` in CI), verify the import path's casing matches on case-sensitive filesystems, and check that `node_modules` wasn't accidentally gitignored from a deploy.",
    tag: "Node.js",
  },
  {
    regex: /Error:\s*EACCES/,
    category: "Permissions",
    severity: "error",
    fix: "Node doesn't have permission for this file or port. Ports below 1024 need elevated privileges — use a higher port behind a reverse proxy instead of running node as root, and check file ownership for local writes.",
    tag: "Node.js",
  },
  {
    regex: /Error:\s*EPIPE|write EPIPE/,
    category: "Network",
    severity: "warning",
    fix: "The peer closed the connection while you were still writing. This is usually benign for HTTP clients that disconnect early — listen for `error` events on your streams and downgrade to a debug-level log if expected.",
    tag: "Node.js",
  },
  {
    regex: /ERR_HTTP_HEADERS_SENT/,
    category: "Code Error",
    severity: "error",
    fix: "Response headers were sent twice — typically from calling `res.send()` or `next()` after an early return. Audit the handler for missing `return` statements after `res.send()`.",
    tag: "Node.js",
  },

  // ───────────────────────── Web Server ─────────────────────────
  {
    regex: /\s5\d{2}\s|HTTP\/1\.[01]"\s+502|\bBad Gateway\b/,
    category: "HTTP 5xx",
    severity: "critical",
    fix: "The upstream returned a 5xx. Check the upstream app's logs first (it's almost always the real cause), verify timeouts aren't too short in the proxy, and confirm the upstream is healthy via its `/healthz` endpoint.",
    tag: "Web Server",
  },
  {
    regex: /\b429\b.*Too Many Requests|rate.?limit(ed)?/i,
    category: "Rate Limiting",
    severity: "warning",
    fix: "Requests are hitting a rate limit. On the client, add exponential-backoff retries and respect the `Retry-After` header. On the server, make sure limits match your real traffic shape and return 429 with a sensible window.",
    tag: "Web Server",
  },
  {
    regex: /\b503\b.*Service Unavailable|upstream\s+prematurely\s+closed/i,
    category: "HTTP 5xx",
    severity: "critical",
    fix: "The upstream is unavailable — often during restart or scale-up. Add a readiness probe before routing traffic, increase connection pool/timeouts on the proxy, and confirm at least one upstream passes its health check.",
    tag: "Web Server",
  },
  {
    regex: /\b404\b.*Not Found|File does not exist/i,
    category: "HTTP 4xx",
    severity: "warning",
    fix: "A 404 means the route didn't match any handler. Check your routing table for typos, ensure static assets are actually deployed to the expected path, and confirm redirects haven't been broken by a trailing-slash change.",
    tag: "Web Server",
  },
  {
    regex: /SSL_ERROR|ssl handshake|TLS alert|certificate verify failed/i,
    category: "Security",
    severity: "error",
    fix: "TLS negotiation failed. Check cert expiry with `openssl s_client -connect host:443`, verify the full chain is served (not just the leaf), and confirm the client's trust store is up to date.",
    tag: "Security",
  },
  {
    regex: /worker_connections are not enough|too many open files/i,
    category: "Performance",
    severity: "critical",
    fix: "The web server hit its connection/fd limit. Raise `worker_connections` in nginx, bump `ulimit -n` (and the systemd `LimitNOFILE`), and investigate whether connections are being held open too long.",
    tag: "Web Server",
  },

  // ───────────────────────── System / Linux ─────────────────────────
  {
    regex: /segfault|segmentation fault|SIGSEGV/i,
    category: "System",
    severity: "critical",
    fix: "A process crashed with a segfault — corrupt memory or a native-library bug. Grab a core dump (`ulimit -c unlimited`), open it in gdb to see the failing frame, and look for recent changes to native dependencies.",
    tag: "System",
  },
  {
    regex: /Out of memory: Kill(ed)? process|oom[-_]?kill(er)?/i,
    category: "Memory",
    severity: "critical",
    fix: "The Linux OOM killer terminated a process because the host ran out of RAM. Check `dmesg` for which process was killed, right-size the container/host memory, and set explicit limits so the right process is chosen.",
    tag: "System",
  },
  {
    regex: /Permission denied/i,
    category: "Permissions",
    severity: "error",
    fix: "The process can't access a resource. Check ownership/mode with `ls -l`, verify the user the process runs as, and prefer narrowing permissions on the target over running as root.",
    tag: "System",
  },
  {
    regex: /No space left on device|disk full|ENOSPC/i,
    category: "Storage",
    severity: "critical",
    fix: "The filesystem is full. Run `df -h` to find the full volume and `du -sh *` to find large directories — common culprits are log files, Docker overlayfs layers, and old database backups. Set up rotation/retention to prevent recurrence.",
    tag: "System",
  },
  {
    regex: /Connection timed out|ETIMEDOUT/i,
    category: "Network",
    severity: "warning",
    fix: "A network call didn't get a response within the timeout. Confirm the destination is reachable (`mtr host`), check for firewall rules silently dropping packets, and raise the timeout only after ruling out a real problem.",
    tag: "Network",
  },
  {
    regex: /kernel panic|BUG: unable to handle/i,
    category: "System",
    severity: "critical",
    fix: "The kernel itself faulted — the host will need a reboot. Capture the full panic message from the console or `/var/log/kern.log`, check hardware health (RAM especially), and consider updating the kernel if this is a known regression.",
    tag: "System",
  },
  {
    regex: /failed to start|Failed with result 'exit-code'|systemd.*Failed/i,
    category: "System",
    severity: "error",
    fix: "A systemd unit failed to start. Run `systemctl status <unit>` and `journalctl -u <unit> -n 100` to see the actual error, then fix the underlying service before retrying the unit.",
    tag: "System",
  },

  // ───────────────────────── Database ─────────────────────────
  {
    regex: /deadlock detected|Lock wait timeout exceeded/i,
    category: "Database",
    severity: "error",
    fix: "Two transactions are waiting on each other's locks. Identify the conflicting queries from the DB's lock log, enforce a consistent lock-ordering in your code, and keep transactions as short as possible.",
    tag: "Database",
  },
  {
    regex: /too many connections|remaining connection slots are reserved/i,
    category: "Database",
    severity: "critical",
    fix: "The DB hit its connection limit. Use a connection pool (PgBouncer for Postgres), cap your app's pool size below the DB's `max_connections`, and look for code leaking connections without closing them.",
    tag: "Database",
  },
  {
    regex: /slow query|duration: \d{4,}\.\d+ ms|execution took \d{4,}/i,
    category: "Performance",
    severity: "warning",
    fix: "A query is unusually slow. Run `EXPLAIN ANALYZE` on it, add an index for the filter/join columns, and check statistics are up-to-date. If the plan looks fine, the bottleneck may be locking or disk I/O.",
    tag: "Database",
  },
  {
    regex: /Connection pool exhausted|pool is at capacity/i,
    category: "Database",
    severity: "error",
    fix: "The app's DB pool is saturated. Raise the pool size if the DB can handle more, shorten query times (they hold connections), and confirm connections are released in `finally` blocks / try-with-resources.",
    tag: "Database",
  },

  // ───────────────────────── Security ─────────────────────────
  {
    regex: /Failed password|Authentication fail(ed|ure)|authentication failure/i,
    category: "Security",
    severity: "warning",
    fix: "An authentication attempt failed. A few is normal; repeated failures from one IP is a brute-force attempt — block with fail2ban, enforce MFA, and alert on unusual patterns (new geos, service accounts).",
    tag: "Security",
  },
  {
    regex: /certificate.*expired|cert has expired/i,
    category: "Security",
    severity: "critical",
    fix: "A TLS certificate has expired. Renew immediately (Let's Encrypt/certbot or your CA), and automate renewal so this can't happen again. Set calendar alerts 30 days before expiry as a backstop.",
    tag: "Security",
  },
  {
    regex: /401\s+Unauthorized|403\s+Forbidden|unauthorized access attempt/i,
    category: "Security",
    severity: "warning",
    fix: "A request was rejected by authorization. If this is your legitimate traffic, verify the token/scope the caller is sending. If it's unexpected, investigate the source — it may be a probe or misconfigured client.",
    tag: "Security",
  },
  {
    regex: /Invalid user|user does not exist|Did not receive identification string/i,
    category: "Security",
    severity: "warning",
    fix: "SSH-style probing — someone's trying usernames that don't exist. Ensure SSH only allows key-based auth, restrict to trusted IPs with a firewall, and consider moving SSH off port 22 to reduce noise.",
    tag: "Security",
  },
];

/**
 * Match a single log line against the pattern database.
 * Returns the first matching pattern, or null if the line looks clean.
 */
export function matchLine(line: string): ErrorPattern | null {
  for (const p of PATTERNS) {
    if (p.regex.test(line)) return p;
  }
  // Generic severity-only catches for lines nothing else matched
  if (/\b(FATAL|CRITICAL|EMERG)\b/i.test(line)) {
    return {
      regex: /.*/,
      category: "General",
      severity: "critical",
      fix: "This line is marked critical but doesn't match a known pattern. Read the surrounding log context for cause, and consider adding a specific pattern for this signature.",
      tag: "General",
    };
  }
  if (/\b(ERROR|ERR)\b[:\s]/i.test(line) || /\bexception\b/i.test(line)) {
    return {
      regex: /.*/,
      category: "General",
      severity: "error",
      fix: "This line is tagged as an error but doesn't match a known pattern. Read the preceding lines for context and search for the exact message to find related issues.",
      tag: "General",
    };
  }
  if (/\b(WARN|WARNING)\b/i.test(line)) {
    return {
      regex: /.*/,
      category: "General",
      severity: "warning",
      fix: "A warning that isn't a known pattern. Warnings often precede errors — check whether this correlates with later failures and decide if it should be promoted or suppressed.",
      tag: "General",
    };
  }
  return null;
}
