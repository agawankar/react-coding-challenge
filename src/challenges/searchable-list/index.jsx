import { useEffect, useState } from "react";

const API = "https://dummyjson.com/users";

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
  searchBox: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    marginBottom: "16px",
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
};

export default function SearchableList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [value, setValue] = useState("");
  const [debounceSearch, setDebounceSearch] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounceSearch(value);
    }, 500);

    return () => clearTimeout(timer);
  }, [value]);

  useEffect(() => {
    const controller = new AbortController();
    const url =
      debounceSearch.trim().length > 0
        ? `${API}/search?q=${encodeURIComponent(debounceSearch.trim())}`
        : API;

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
  }, [debounceSearch]);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Users</h1>
        {!loading && !error && (
          <span style={styles.count}>
            {users.length} {users.length === 1 ? "result" : "results"}
          </span>
        )}
      </div>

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

      {loading && <div style={styles.status}>Loading users...</div>}
      {error && <div style={styles.error}>Error: {error}</div>}

      {!loading && !error && users.length === 0 && (
        <div style={styles.status}>
          No users match &ldquo;{debounceSearch.trim()}&rdquo;.
        </div>
      )}

      {!loading && !error && users.length > 0 && (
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
              {user.email && <span style={styles.userMeta}>{user.email}</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
