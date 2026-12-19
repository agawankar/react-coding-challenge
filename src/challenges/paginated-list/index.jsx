import { useEffect, useState } from "react";

const API = "https://dummyjson.com/users";
const DEFAULT_PAGE_SIZE = 10;
const MIN_LIMIT = 1;
const MAX_LIMIT = 100;

const styles = {
  container: {
    maxWidth: "540px",
    margin: "0 auto",
    padding: "24px",
    fontFamily: "system-ui, -apple-system, sans-serif",
    color: "#0f172a",
  },
  header: {
    display: "flex",
    alignItems: "baseline",
    justifyContent: "space-between",
    marginBottom: "14px",
  },
  title: {
    margin: 0,
    fontSize: "22px",
    fontWeight: 600,
    letterSpacing: "-0.01em",
  },
  count: {
    fontSize: "13px",
    color: "#64748b",
  },
  controls: {
    display: "flex",
    gap: "10px",
    alignItems: "center",
    marginBottom: "16px",
  },
  searchBox: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    flex: 1,
  },
  input: {
    width: "100%",
    padding: "10px 36px 10px 14px",
    fontSize: "14px",
    color: "#0f172a",
    backgroundColor: "#ffffff",
    border: "1px solid #cbd5e1",
    borderRadius: "8px",
    outline: "none",
    boxSizing: "border-box",
    boxShadow: "0 1px 2px rgba(15, 23, 42, 0.04)",
  },
  clearBtn: {
    position: "absolute",
    right: "8px",
    padding: "2px 6px",
    fontSize: "13px",
    color: "#64748b",
    background: "transparent",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  limitGroup: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    flexShrink: 0,
  },
  limitLabel: {
    fontSize: "13px",
    color: "#475569",
    whiteSpace: "nowrap",
  },
  limitInput: {
    width: "72px",
    padding: "10px 8px",
    fontSize: "14px",
    color: "#0f172a",
    backgroundColor: "#ffffff",
    border: "1px solid #cbd5e1",
    borderRadius: "8px",
    outline: "none",
    boxSizing: "border-box",
    textAlign: "center",
    boxShadow: "0 1px 2px rgba(15, 23, 42, 0.04)",
  },
  status: {
    padding: "14px 16px",
    fontSize: "14px",
    borderRadius: "8px",
    backgroundColor: "#f8fafc",
    border: "1px solid #e2e8f0",
    color: "#475569",
  },
  error: {
    padding: "14px 16px",
    fontSize: "14px",
    borderRadius: "8px",
    backgroundColor: "#fef2f2",
    border: "1px solid #fecaca",
    color: "#b91c1c",
  },
  list: {
    listStyle: "none",
    margin: 0,
    padding: 0,
    border: "1px solid #e2e8f0",
    borderRadius: "10px",
    overflow: "hidden",
    backgroundColor: "#ffffff",
  },
  item: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
    padding: "12px 16px",
    borderBottom: "1px solid #f1f5f9",
  },
  userName: {
    fontSize: "14px",
    fontWeight: 500,
    color: "#0f172a",
  },
  userMeta: {
    fontSize: "12px",
    color: "#64748b",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  pagination: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: "14px",
    gap: "12px",
  },
  pageBtn: {
    padding: "8px 14px",
    fontSize: "13px",
    fontWeight: 500,
    color: "#334155",
    backgroundColor: "#ffffff",
    border: "1px solid #cbd5e1",
    borderRadius: "8px",
    cursor: "pointer",
  },
  pageBtnDisabled: {
    opacity: 0.45,
    cursor: "not-allowed",
  },
  pageInfo: {
    fontSize: "13px",
    color: "#475569",
  },
};

function clampLimit(rawValue) {
  const parsed = Number.parseInt(rawValue, 10);
  if (Number.isNaN(parsed)) return DEFAULT_PAGE_SIZE;
  return Math.min(MAX_LIMIT, Math.max(MIN_LIMIT, parsed));
}

export default function PaginatedSearchableList() {
  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [limitInput, setLimitInput] = useState(String(DEFAULT_PAGE_SIZE));
  const [limit, setLimit] = useState(DEFAULT_PAGE_SIZE);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [value, setValue] = useState("");
  const [debounceSearch, setDebounceSearch] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounceSearch(value);
      setPage(1);
    }, 400);

    return () => clearTimeout(timer);
  }, [value]);

  useEffect(() => {
    const timer = setTimeout(() => {
      const nextLimit = clampLimit(limitInput);
      setLimit((prev) => {
        if (prev !== nextLimit) {
          setPage(1);
        }
        return nextLimit;
      });
    }, 400);

    return () => clearTimeout(timer);
  }, [limitInput]);

  useEffect(() => {
    const controller = new AbortController();
    const query = debounceSearch.trim();
    const skip = (page - 1) * limit;

    const params = new URLSearchParams({
      limit: String(limit),
      skip: String(skip),
    });
    if (query) {
      params.set("q", query);
    }

    const url = query ? `${API}/search?${params}` : `${API}?${params}`;

    async function loadUsers() {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`Request failed (${response.status})`);
        }
        const data = await response.json();
        setUsers(data?.users || []);
        setTotal(data?.total ?? 0);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Failed to load users");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadUsers();

    return () => controller.abort();
  }, [debounceSearch, page, limit]);

  const handleLimitBlur = () => {
    const clamped = clampLimit(limitInput);
    setLimitInput(String(clamped));
    if (clamped !== limit) {
      setLimit(clamped);
      setPage(1);
    }
  };

  const totalPages = Math.max(1, Math.ceil(total / limit));

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Users</h1>
        {!loading && !error && (
          <span style={styles.count}>
            {total} {total === 1 ? "result" : "results"}
          </span>
        )}
      </div>

      <div style={styles.controls}>
        <div style={styles.searchBox}>
          <input
            placeholder="Search user..."
            value={value}
            onChange={(e) => setValue(e.target.value)}
            style={styles.input}
          />
          {value && (
            <button
              type="button"
              onClick={() => setValue("")}
              aria-label="Clear search"
              style={styles.clearBtn}
            >
              ✕
            </button>
          )}
        </div>

        <label style={styles.limitGroup}>
          <span style={styles.limitLabel}>Limit</span>
          <input
            type="number"
            min={MIN_LIMIT}
            max={MAX_LIMIT}
            value={limitInput}
            onChange={(e) => setLimitInput(e.target.value)}
            onBlur={handleLimitBlur}
            aria-label="Items per page limit"
            style={styles.limitInput}
          />
        </label>
      </div>

      {loading && <div style={styles.status}>Loading users...</div>}
      {error && <div style={styles.error}>Error: {error}</div>}

      {!loading && !error && users.length === 0 && (
        <div style={styles.status}>
          No users match &ldquo;{debounceSearch.trim()}&rdquo;.
        </div>
      )}

      {!loading && !error && users.length > 0 && (
        <>
          <ul style={styles.list}>
            {users.map((user, index) => (
              <li
                key={user.id}
                style={{
                  ...styles.item,
                  borderBottom:
                    index === users.length - 1
                      ? "none"
                      : styles.item.borderBottom,
                }}
              >
                <span style={styles.userName}>
                  {user.firstName} {user.lastName}
                </span>
                {user.email && (
                  <span style={styles.userMeta}>{user.email}</span>
                )}
              </li>
            ))}
          </ul>

          <div style={styles.pagination}>
            <button
              type="button"
              disabled={page <= 1 || loading}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              style={{
                ...styles.pageBtn,
                ...(page <= 1 || loading ? styles.pageBtnDisabled : {}),
              }}
            >
              Previous
            </button>

            <span style={styles.pageInfo}>
              Page {page} of {totalPages}
            </span>

            <button
              type="button"
              disabled={page >= totalPages || loading}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              style={{
                ...styles.pageBtn,
                ...(page >= totalPages || loading
                  ? styles.pageBtnDisabled
                  : {}),
              }}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}
