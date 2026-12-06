import { useCallback, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { adminRequest, setCsrf } from "../services/admin";
import type { Content, Message } from "../services/admin";

const screens = [
  "profile",
  "education",
  "projects",
  "skills",
  "activities",
  "achievements",
  "translations",
  "messages",
  "settings",
];
const kindMap: Record<string, string[]> = {
  profile: ["profile", "about", "interest", "future", "privacy", "social_link"],
  education: ["education", "subject"],
  projects: ["project"],
  skills: ["skill"],
  activities: ["activity"],
  achievements: ["achievement"],
  settings: ["social_link", "profile", "privacy"],
};
const locales = ["en", "kk", "ru", "nl"];
function blank(kind: string): Content {
  return {
    kind,
    slug: "",
    status: "draft",
    sort_order: 0,
    translations: Object.fromEntries(
      locales.map((l) => [
        l,
        { title: "", summary: "", body: "", contribution: "" },
      ]),
    ),
  };
}
export function AdminApp() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const screen = pathname.split("/")[2] || "dashboard";
  const [auth, setAuth] = useState<"loading" | "guest" | "member">("loading");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [records, setRecords] = useState<Content[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [stats, setStats] = useState<Record<string, number>>({});
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<Content | null>(null);
  const [language, setLanguage] = useState("en");
  const [current, setCurrent] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [skills, setSkills] = useState<Content[]>([]);
  const [assets, setAssets] = useState<
    { id: number; source: string; review_status: string }[]
  >([]);
  const [mediaJSON, setMediaJSON] = useState("");
  const [mediaId, setMediaId] = useState("");
  const refresh = useCallback(async () => {
    const [content, inbox, summary, media] = await Promise.all([
      adminRequest<Content[]>("admin/content"),
      adminRequest<Message[]>("admin/messages"),
      adminRequest<Record<string, number>>("admin/dashboard"),
      adminRequest<typeof assets>("admin/media"),
    ]);
    setRecords(content);
    setMessages(inbox);
    setStats(summary);
    setAssets(media);
    setSkills(content.filter((c) => c.kind === "skill"));
    setLoaded(true);
  }, []);
  useEffect(() => {
    adminRequest<{ email: string; csrfToken: string }>("auth/me")
      .then((result) => {
        setCsrf(result.csrfToken);
        setEmail(result.email);
        setAuth("member");
      })
      .catch(() => setAuth("guest"));
  }, []);
  useEffect(() => {
    if (auth === "member") {
      const controller = new AbortController();
      void Promise.resolve()
        .then(() => {
          if (!controller.signal.aborted) return refresh();
        })
        .catch((error) => setNotice(error.message));
      return () => controller.abort();
    }
    if (auth === "guest" && screen !== "login")
      void navigate("/admin/login", { replace: true });
  }, [auth, refresh, screen, navigate]);
  async function action(task: () => Promise<void>) {
    setBusy(true);
    setNotice("");
    try {
      await task();
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Request failed");
    } finally {
      setBusy(false);
    }
  }
  if (auth === "loading")
    return (
      <main className="shell section">
        <p role="status">Checking session…</p>
      </main>
    );
  if (auth === "guest")
    return (
      <main className="admin-login shell section">
        <Link to="/en">Public portfolio</Link>
        <h1>Administrator sign in</h1>
        <p role="status">{notice}</p>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            void action(async () => {
              const token = await adminRequest<{ csrfToken: string }>(
                "auth/csrf",
              );
              setCsrf(token.csrfToken);
              const result = await adminRequest<{ csrfToken: string }>(
                "auth/login",
                "POST",
                { email, password },
              );
              setCsrf(result.csrfToken);
              setPassword("");
              setAuth("member");
              navigate("/admin");
            });
          }}
        >
          <label>
            Email
            <input
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <label>
            Password
            <input
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          <button className="action" disabled={busy}>
            Sign in
          </button>
        </form>
      </main>
    );
  const filtered = records.filter(
    (c) =>
      (screen === "translations" || (kindMap[screen] ?? []).includes(c.kind)) &&
      JSON.stringify(c.translations)
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  const tr = editing?.translations[language] ?? {
    title: "",
    summary: "",
    body: "",
    contribution: "",
  };
  const update = (key: string, value: unknown) =>
    setEditing((previous) => (previous ? { ...previous, [key]: value } : null));
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Link to="/admin">Portfolio administration</Link>
        <nav>
          <Link to="/admin">Dashboard</Link>
          {screens.map((s) => (
            <Link
              key={s}
              aria-current={screen === s ? "page" : undefined}
              to={"/admin/" + s}
              onClick={() => {
                setEditing(null);
                setNotice("");
              }}
            >
              {s}
            </Link>
          ))}
        </nav>
        <Link to="/en">Public website</Link>
        <button
          className="action"
          disabled={busy}
          onClick={() =>
            void action(async () => {
              await adminRequest("auth/logout", "POST");
              setCsrf("");
              setAuth("guest");
              navigate("/admin/login");
            })
          }
        >
          Log out
        </button>
      </aside>
      <main className="admin-main">
        <h1>{screen}</h1>
        <p role="status" className="admin-notice">
          {notice || (!loaded ? "Loading administrator data…" : "")}
        </p>
        {screen === "dashboard" && (
          <dl className="admin-stats">
            {Object.entries(stats).map(([name, value]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        )}
        {screen === "messages" ? (
          <>
            <label>
              Search messages
              <input value={query} onChange={(e) => setQuery(e.target.value)} />
            </label>
            {messages
              .filter((m) =>
                (m.subject + m.email + m.message)
                  .toLowerCase()
                  .includes(query.toLowerCase()),
              )
              .map((m) => (
                <article className="admin-message" key={m.id}>
                  <h2>{m.subject}</h2>
                  <p>
                    {m.name} · {m.email} · {m.is_read ? "Read" : "Unread"}
                  </p>
                  <p className="message-body">{m.message}</p>
                  <div className="actions">
                    <button
                      disabled={busy}
                      className="action action--quiet"
                      onClick={() =>
                        void action(async () => {
                          await adminRequest(
                            "admin/messages/" + m.id,
                            "PATCH",
                            { is_read: !m.is_read },
                          );
                          await refresh();
                        })
                      }
                    >
                      {m.is_read ? "Mark unread" : "Mark read"}
                    </button>
                    <button
                      disabled={busy}
                      className="action action--quiet"
                      onClick={() => {
                        if (confirm("Permanently delete this message?"))
                          void action(async () => {
                            await adminRequest(
                              "admin/messages/" + m.id,
                              "DELETE",
                            );
                            await refresh();
                          });
                      }}
                    >
                      Delete message
                    </button>
                  </div>
                </article>
              ))}
            {!messages.length && <p>No messages received.</p>}
          </>
        ) : (
          screen !== "dashboard" && (
            <>
              <div className="admin-toolbar">
                <label>
                  Search content
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </label>
                <label>
                  New content type
                  <select
                    id="new-kind"
                    defaultValue={(kindMap[screen] ?? ["project"])[0]}
                  >
                    {(
                      kindMap[screen] ?? [
                        "profile",
                        "about",
                        "education",
                        "subject",
                        "project",
                        "skill",
                        "activity",
                        "achievement",
                        "social_link",
                        "interest",
                        "future",
                        "privacy",
                      ]
                    ).map((k) => (
                      <option key={k}>{k}</option>
                    ))}
                  </select>
                </label>
                <button
                  className="action"
                  onClick={() => {
                    const value = (
                      document.getElementById("new-kind") as HTMLSelectElement
                    ).value;
                    setEditing(blank(value));
                  }}
                >
                  Add content
                </button>
              </div>
              <div className="admin-table">
                <table>
                  <thead>
                    <tr>
                      <th>Content</th>
                      <th>Type</th>
                      <th>Status</th>
                      <th>Translations</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((c) => (
                      <tr key={c.id}>
                        <td>{c.translations.en?.title || c.slug}</td>
                        <td>{c.kind}</td>
                        <td>
                          <span className="status-badge">{c.status}</span>
                        </td>
                        <td>
                          {locales
                            .filter(
                              (l) =>
                                c.translations[l]?.title &&
                                c.translations[l]?.body,
                            )
                            .join(", ") || "Missing"}
                        </td>
                        <td>
                          <button
                            className="action action--quiet"
                            disabled={busy}
                            onClick={() => {
                              setEditing(structuredClone(c));
                              setLanguage("en");
                            }}
                          >
                            Edit
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {!filtered.length && <p>No content found.</p>}
              {editing && (
                <form
                  className="cms-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    void action(async () => {
                      await adminRequest(
                        "admin/content" + (editing.id ? "/" + editing.id : ""),
                        editing.id ? "PUT" : "POST",
                        editing,
                      );
                      setEditing(null);
                      await refresh();
                      setNotice("Content saved.");
                    });
                  }}
                >
                  <h2>Edit {editing.kind}</h2>
                  <label>
                    Stable slug
                    <input
                      required
                      value={editing.slug}
                      onChange={(e) => update("slug", e.target.value)}
                    />
                  </label>
                  <label>
                    Publication status
                    <select
                      value={editing.status}
                      onChange={(e) => update("status", e.target.value)}
                    >
                      <option value="draft">Draft</option>
                      <option value="published">Published</option>
                    </select>
                  </label>
                  <label>
                    Display order
                    <input
                      type="number"
                      min="0"
                      value={editing.sort_order}
                      onChange={(e) =>
                        update("sort_order", Number(e.target.value))
                      }
                    />
                  </label>
                  <label htmlFor="editing-language">Editing language</label>
                  <select
                    id="editing-language"
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                  >
                    {locales.map((l) => (
                      <option key={l}>{l}</option>
                    ))}
                  </select>
                  {(["title", "summary", "body", "contribution"] as const).map(
                    (key) => (
                      <div key={key}>
                        <label htmlFor={"cms-" + key}>
                          {editing.kind === "profile"
                            ? {
                                title: "Display name",
                                summary: "Professional title",
                                body: "Display name (public text)",
                                contribution: "Additional profile notes",
                              }[key]
                            : key}
                        </label>
                        <textarea
                          id={"cms-" + key}
                          rows={key === "body" ? 6 : 2}
                          value={tr[key]}
                          onChange={(e) =>
                            setEditing({
                              ...editing,
                              translations: {
                                ...editing.translations,
                                [language]: { ...tr, [key]: e.target.value },
                              },
                            })
                          }
                        />
                      </div>
                    ),
                  )}
                  <label>
                    Category
                    <input
                      value={editing.category ?? ""}
                      onChange={(e) => update("category", e.target.value)}
                    />
                  </label>
                  {editing.kind === "subject" && (
                    <>
                      <label>
                        Semester
                        <input
                          type="number"
                          min="1"
                          value={editing.semester ?? ""}
                          onChange={(e) =>
                            update(
                              "semester",
                              e.target.value ? Number(e.target.value) : null,
                            )
                          }
                        />
                      </label>
                      <label>
                        Education record
                        <select
                          value={editing.parent_id ?? ""}
                          onChange={(e) =>
                            update(
                              "parent_id",
                              e.target.value ? Number(e.target.value) : null,
                            )
                          }
                        >
                          <option value="">No parent</option>
                          {records
                            .filter((c) => c.kind === "education")
                            .map((c) => (
                              <option value={c.id} key={c.id}>
                                {c.slug}
                              </option>
                            ))}
                        </select>
                      </label>
                      <label>
                        Completion
                        <select
                          value={editing.course_completion ?? ""}
                          onChange={(e) =>
                            update("course_completion", e.target.value || null)
                          }
                        >
                          <option value="">Unknown</option>
                          <option value="completed">Completed</option>
                          <option value="in_progress">In progress</option>
                        </select>
                      </label>
                    </>
                  )}
                  {editing.kind === "skill" && (
                    <label>
                      Evidence
                      <select
                        value={editing.skill_evidence ?? "suggested"}
                        onChange={(e) =>
                          update("skill_evidence", e.target.value)
                        }
                      >
                        <option value="suggested">
                          Suggested — private draft
                        </option>
                        <option value="owner_reported_learning">
                          Owner-reported learning
                        </option>
                        <option value="verified_practice">
                          Verified practice
                        </option>
                      </select>
                    </label>
                  )}
                  {["project", "social_link"].includes(editing.kind) && (
                    <label>
                      {editing.kind === "project" ? "GitHub URL" : "Public URL"}
                      <input
                        value={editing.source_url ?? ""}
                        onChange={(e) => update("source_url", e.target.value)}
                      />
                    </label>
                  )}
                  {editing.kind === "project" && (
                    <>
                      <label>
                        Live demo URL
                        <input
                          value={editing.demo_url ?? ""}
                          onChange={(e) => update("demo_url", e.target.value)}
                        />
                      </label>
                      <label>
                        Development status
                        <input
                          value={editing.development_status ?? ""}
                          onChange={(e) =>
                            update("development_status", e.target.value)
                          }
                        />
                      </label>
                      <fieldset>
                        <legend>Technologies — skill records</legend>
                        {skills.map((skill) => (
                          <label className="checkbox" key={skill.id}>
                            <input
                              type="checkbox"
                              checked={(editing.skill_ids ?? []).includes(
                                skill.id!,
                              )}
                              onChange={(e) =>
                                update(
                                  "skill_ids",
                                  e.target.checked
                                    ? [...(editing.skill_ids ?? []), skill.id]
                                    : (editing.skill_ids ?? []).filter(
                                        (id) => id !== skill.id,
                                      ),
                                )
                              }
                            />
                            {skill.translations.en?.title || skill.slug}
                          </label>
                        ))}
                      </fieldset>
                    </>
                  )}
                  {["activity", "achievement"].includes(editing.kind) && (
                    <>
                      <label>
                        Date (optional)
                        <input
                          type="date"
                          value={editing.event_date ?? ""}
                          onChange={(e) =>
                            update("event_date", e.target.value || null)
                          }
                        />
                      </label>
                      <label>
                        Issuing organization
                        <input
                          value={editing.issuer ?? ""}
                          onChange={(e) => update("issuer", e.target.value)}
                        />
                      </label>
                    </>
                  )}
                  <fieldset>
                    <legend>Approved image references</legend>
                    {assets
                      .filter((a) => a.review_status === "approved")
                      .map((asset) => (
                        <label key={asset.id} className="checkbox">
                          <input
                            type="checkbox"
                            checked={(editing.media ?? []).some(
                              (m) => m.media_id === asset.id,
                            )}
                            onChange={(e) =>
                              update(
                                "media",
                                e.target.checked
                                  ? [
                                      ...(editing.media ?? []),
                                      {
                                        media_id: asset.id,
                                        role:
                                          editing.kind === "profile"
                                            ? "portrait"
                                            : "gallery",
                                      },
                                    ]
                                  : (editing.media ?? []).filter(
                                      (m) => m.media_id !== asset.id,
                                    ),
                              )
                            }
                          />
                          {asset.source}
                        </label>
                      ))}
                    {(editing.media ?? []).map((m, index) => (
                      <label key={m.media_id}>
                        Image {m.media_id} role
                        <select
                          value={m.role}
                          onChange={(e) =>
                            update(
                              "media",
                              (editing.media ?? []).map((x, i) =>
                                i === index
                                  ? { ...x, role: e.target.value }
                                  : x,
                              ),
                            )
                          }
                        >
                          <option value="gallery">Gallery</option>
                          <option value="cover">Cover</option>
                          <option value="portrait">Portrait</option>
                        </select>
                      </label>
                    ))}
                    {!assets.length && (
                      <p>Register reviewed image metadata in Settings first.</p>
                    )}
                  </fieldset>
                  <div className="actions">
                    <button className="action" disabled={busy}>
                      Save content
                    </button>
                    <button
                      type="button"
                      className="action action--quiet"
                      onClick={() => setEditing(null)}
                    >
                      Cancel
                    </button>
                    {editing.id && (
                      <button
                        type="button"
                        className="action action--quiet"
                        disabled={busy}
                        onClick={() => {
                          if (confirm("Permanently delete content?"))
                            void action(async () => {
                              await adminRequest(
                                "admin/content/" + editing.id,
                                "DELETE",
                              );
                              setEditing(null);
                              await refresh();
                            });
                        }}
                      >
                        Delete content
                      </button>
                    )}
                  </div>
                </form>
              )}
            </>
          )
        )}
        {screen === "settings" && (
          <section className="cms-form">
            <h2>Account password</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void action(async () => {
                  await adminRequest("auth/password", "POST", {
                    current_password: current,
                    new_password: newPassword,
                    confirmation,
                  });
                  setAuth("guest");
                  navigate("/admin/login");
                });
              }}
            >
              <label>
                Current password
                <input
                  type="password"
                  autoComplete="current-password"
                  required
                  value={current}
                  onChange={(e) => setCurrent(e.target.value)}
                />
              </label>
              <label>
                New password
                <input
                  type="password"
                  autoComplete="new-password"
                  minLength={12}
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
              </label>
              <label>
                Confirm new password
                <input
                  type="password"
                  autoComplete="new-password"
                  required
                  value={confirmation}
                  onChange={(e) => setConfirmation(e.target.value)}
                />
              </label>
              <button className="action" disabled={busy}>
                Change password
              </button>
            </form>
            <h2>Image references & translations</h2>
            <label>Edit existing image
              <select aria-label="Edit existing image" value={mediaId} onChange={e => {
                setMediaId(e.target.value);
                const asset = assets.find(asset => asset.id === Number(e.target.value));
                setMediaJSON(asset ? JSON.stringify(asset, null, 2) : "");
              }}><option value="">Register a new reference</option>{assets.map(asset => <option key={asset.id} value={asset.id}>{asset.source}</option>)}</select>
            </label>
            <p>
              Only register images you have permission to publish. Supply
              source, mime, bytes, width, height, rights_basis, review_status
              and four locale alt-text translations. Uploads are not accepted.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void action(async () => {
                  await adminRequest(
                    mediaId ? "admin/media/" + mediaId : "admin/media",
                    mediaId ? "PUT" : "POST",
                    JSON.parse(mediaJSON),
                  );
                  setMediaJSON("");
                  await refresh();
                  setMediaId("");
                  setNotice("Media saved.");
                });
              }}
            >
              <label>
                Image metadata JSON
                <textarea
                  aria-label="Image metadata JSON"
                  rows={10}
                  required
                  value={mediaJSON}
                  onChange={(e) => setMediaJSON(e.target.value)}
                />
              </label>
              <button className="action" disabled={busy}>
                Save image reference
              </button>
            </form>
          </section>
        )}
      </main>
    </div>
  );
}
