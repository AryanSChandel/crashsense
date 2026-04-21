/**
 * Realistic mixed-source log generator. Returns a multi-line string
 * suitable for the /api/parse endpoint — spans a 24h window with
 * critical / error / warning / info variety.
 */

type Line = { offsetMin: number; text: string };

const APP_LINES: Line[] = [
  { offsetMin: 12, text: "2024-01-15T00:12:04 ERROR [pool-3-thread-2] c.acme.OrderService - java.lang.NullPointerException: Cannot invoke \"User.getId()\" because \"user\" is null at c.acme.OrderService.create(OrderService.java:142)" },
  { offsetMin: 47, text: "2024-01-15T00:47:11 WARN  [http-nio-8080-exec-4] o.h.e.j.s.SqlExceptionHelper - SQL Warning Code: 0, SQLState: 01000" },
  { offsetMin: 84, text: "2024-01-15T01:24:32 ERROR [reporting-worker-1] c.acme.Reports - java.lang.OutOfMemoryError: Java heap space" },
  { offsetMin: 122, text: "2024-01-15T02:02:15 FATAL [main] c.acme.boot.Bootstrap - java.lang.ClassNotFoundException: com.acme.legacy.LegacyAdapter" },
  { offsetMin: 175, text: "2024-01-15T02:55:41 WARN  [GC-thread-1] Long GC pause detected: 2143 ms (G1 Young Generation)" },
  { offsetMin: 230, text: "2024-01-15T03:50:09 ERROR [scheduler] java.util.ConcurrentModificationException at java.util.ArrayList$Itr.checkForComodification(ArrayList.java:978)" },
  { offsetMin: 310, text: "2024-01-15T05:10:44 ERROR [py-worker-7] Traceback (most recent call last): ModuleNotFoundError: No module named 'pandas'" },
  { offsetMin: 355, text: "2024-01-15T05:55:22 ERROR [ingest-py] TypeError: process_batch() takes 2 positional arguments but 3 were given" },
  { offsetMin: 402, text: "2024-01-15T06:42:18 CRITICAL [py-worker-3] MemoryError during dataframe.concat(shape=(84000000, 42))" },
  { offsetMin: 455, text: "2024-01-15T07:35:02 ERROR [api-node] Error: ECONNREFUSED 10.0.4.17:6379 (redis-primary) at TCPConnectWrap.afterConnect [as oncomplete]" },
  { offsetMin: 498, text: "2024-01-15T08:18:44 FATAL ERROR: Reached heap limit Allocation failed - JavaScript heap out of memory" },
  { offsetMin: 520, text: "2024-01-15T08:40:17 ERROR [api-node] UnhandledPromiseRejection: Error: invoice 94a1 already finalized" },
  { offsetMin: 565, text: "2024-01-15T09:25:03 WARN  [api-node] write EPIPE: downstream closed while streaming /v1/exports/a3b2" },
  { offsetMin: 612, text: "2024-01-15T10:12:48 ERROR [api-node] Error: Cannot find module '@acme/billing' Require stack: /app/server.js" },
];

const SYS_LINES: Line[] = [
  { offsetMin: 5, text: "Jan 15 00:05:12 web-prod-1 kernel: [1029384.2] Out of memory: Killed process 8412 (node) total-vm:8429384kB" },
  { offsetMin: 68, text: "Jan 15 01:08:44 web-prod-1 sshd[12034]: Failed password for invalid user admin from 185.220.101.17 port 41212 ssh2" },
  { offsetMin: 110, text: "Jan 15 01:50:33 web-prod-1 sshd[12099]: Did not receive identification string from 185.220.101.17" },
  { offsetMin: 190, text: "Jan 15 03:10:21 web-prod-1 kernel: [1036411.9] traps: worker[8812] general protection fault ip:7f3c4a SIGSEGV" },
  { offsetMin: 264, text: "Jan 15 04:24:57 web-prod-1 systemd[1]: postgres.service: Main process exited, code=exited, status=1/FAILURE" },
  { offsetMin: 345, text: "Jan 15 05:45:11 web-prod-1 systemd[1]: postgres.service: Failed with result 'exit-code'." },
  { offsetMin: 415, text: "Jan 15 06:55:02 web-prod-1 cron[1120]: backup.sh: No space left on device (write to /mnt/backups)" },
  { offsetMin: 480, text: "Jan 15 08:00:39 web-prod-1 audit[900]: Permission denied while writing /var/lib/acme/cache/tmp.2841" },
  { offsetMin: 566, text: "Jan 15 09:26:14 web-prod-1 sshd[13344]: Authentication failure for root from 45.9.148.204 port 56611" },
  { offsetMin: 618, text: "Jan 15 10:18:42 web-prod-1 kernel: [1049221.3] TCP: out of memory - consider tuning tcp_mem" },
  { offsetMin: 700, text: "Jan 15 11:40:12 web-prod-1 systemd[1]: Started Acme Metrics Exporter." },
  { offsetMin: 780, text: "Jan 15 13:00:01 web-prod-1 CRON[14088]: pam_unix(cron:session): session opened for user acme" },
];

const WEB_LINES: Line[] = [
  { offsetMin: 95, text: "185.220.101.17 - - [15/Jan/2024:01:35:22 +0000] \"POST /login HTTP/1.1\" 401 89 \"-\" \"curl/7.88.1\"" },
  { offsetMin: 205, text: "45.9.148.204 - - [15/Jan/2024:03:25:09 +0000] \"GET /admin HTTP/1.1\" 403 128 \"-\" \"Go-http-client/1.1\"" },
  { offsetMin: 295, text: "2024/01/15 04:55:18 [error] 1082#0: *22104 upstream prematurely closed connection while reading response header from upstream, client: 52.12.9.3, server: api.acme.com, request: \"GET /v1/reports HTTP/1.1\", upstream: \"http://10.0.4.12:3000/v1/reports\"" },
  { offsetMin: 360, text: "2024/01/15 06:00:42 [warn] 1082#0: *22199 an upstream response is buffered to a temporary file /var/cache/nginx/proxy_temp/2/00/0000000002 while reading upstream" },
  { offsetMin: 420, text: "52.12.9.3 - - [15/Jan/2024:07:00:11 +0000] \"GET /v1/reports HTTP/1.1\" 502 166 \"-\" \"acme-sdk/1.4\"" },
  { offsetMin: 500, text: "2024/01/15 08:20:04 [crit] 1082#0: SSL_do_handshake() failed (SSL: error:0A000438:SSL routines::tlsv1 alert internal error) while SSL handshaking, client: 34.77.8.12" },
  { offsetMin: 555, text: "2024/01/15 09:15:28 [error] 1082#0: *22501 open() \"/var/www/html/wp-admin/setup-config.php\" failed (2: No such file or directory)" },
  { offsetMin: 640, text: "2024/01/15 10:40:11 [alert] 1082#0: 8192 worker_connections are not enough" },
  { offsetMin: 720, text: "77.88.8.8 - - [15/Jan/2024:12:00:22 +0000] \"GET /api/v1/stats HTTP/1.1\" 429 56 \"-\" \"Python-urllib/3.11\"" },
  { offsetMin: 810, text: "2024/01/15 13:30:02 [error] 1082#0: *22870 connect() to 10.0.4.44:5432 failed (111: Connection refused) while connecting to upstream, client: 10.0.4.12, server: db-proxy" },
];

const DB_LINES: Line[] = [
  { offsetMin: 150, text: "2024-01-15 02:30:14 UTC [11234] ERROR:  deadlock detected" },
  { offsetMin: 150, text: "2024-01-15 02:30:14 UTC [11234] DETAIL:  Process 11234 waits for ShareLock on transaction 9821; blocked by process 11890." },
  { offsetMin: 475, text: "2024-01-15 07:55:21 UTC [11892] FATAL:  remaining connection slots are reserved for non-replication superuser connections" },
  { offsetMin: 540, text: "2024-01-15 09:00:04 UTC [11993] LOG:  duration: 12842.517 ms  statement: SELECT * FROM orders o LEFT JOIN line_items l ON l.order_id = o.id WHERE o.created_at > now() - interval '30 days'" },
  { offsetMin: 680, text: "2024-01-15 11:20:33 UTC [12201] WARN:  checkpoints are occurring too frequently (18 seconds apart)" },
];

const INFO_LINES: Line[] = [
  { offsetMin: 2, text: "2024-01-15T00:02:18 INFO  [main] c.acme.boot.Bootstrap - Application started in 6.412s (JVM running for 6.812)" },
  { offsetMin: 390, text: "2024-01-15T06:30:00 INFO  [scheduler] DailyReport job completed in 842ms (rows=12,482)" },
  { offsetMin: 750, text: "2024-01-15T12:30:15 INFO  [api-node] Health check passed (redis=ok, db=ok, ollama=ok, uptime=12h)" },
];

/**
 * Produce a shuffled log dump. The output is deterministic given the same `seed`,
 * so demo runs look consistent between reloads.
 */
export function generateSampleLog(seed = 7): string {
  const all: Line[] = [...APP_LINES, ...SYS_LINES, ...WEB_LINES, ...DB_LINES, ...INFO_LINES];

  // Seeded shuffle (mulberry32)
  let s = seed >>> 0;
  const rand = () => {
    s = (s + 0x6D2B79F5) | 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  const arr = [...all];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.map((l) => l.text).join("\n");
}
