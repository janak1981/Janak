"use client";

import { useEffect, useState } from "react";
import { DesignEditor } from "./design-editor";
import { HomeEditor } from "./home-editor";
import { RichEditor } from "./rich-editor";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  Check,
  CircleHelp,
  FilePlus2,
  FileText,
  LayoutDashboard,
  LogOut,
  Palette,
  Plus,
  Search,
  Save,
  Trash2,
  UserRound,
} from "lucide-react";
import {
  normalizeSlug,
  type CompletePortfolioContent,
  type PortfolioContent,
  type PortfolioEntry,
  type PortfolioHome,
  type PortfolioPage,
} from "@/lib/content";

type Section = "design" | "overview" | "pages" | "profile";

export function AdminApp({
  initialContent,
  storageConfigured,
}: {
  initialContent: CompletePortfolioContent;
  storageConfigured: boolean;
}) {
  const [content, setContent] = useState(initialContent);
  const [savedContent, setSavedContent] = useState(initialContent);
  const [section, setSection] = useState<Section>("overview");
  const [selectedPageId, setSelectedPageId] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [notice, setNotice] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [busy, setBusy] = useState(false);
  // Remounts the entry editors when entries are moved or deleted.
  const [editorVersion, setEditorVersion] = useState(0);
  const unsaved = content !== savedContent;

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
      if (event.key === "Escape") setSearchOpen(false);
    }
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  useEffect(() => {
    if (!unsaved) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [unsaved]);

  async function signOut() {
    try {
      const response = await fetch("/api/admin/session", { method: "DELETE" });
      if (!response.ok) throw new Error("Sign-out failed.");
      window.location.assign("/admin");
    } catch {
      setErrorMessage("Sign-out didn’t work. Check your connection and try again.");
    }
  }

  async function saveContent(next: CompletePortfolioContent) {
    const slugs = next.pages.map((page) => page.slug);
    if (slugs.some((slug) => !slug || slug === "admin" || slug === "api")) {
      setErrorMessage("Each page needs an address, and “admin” and “api” are reserved.");
      return;
    }
    if (new Set(slugs).size !== slugs.length) {
      setErrorMessage("Two pages have the same address. Give each page its own.");
      return;
    }
    setBusy(true);
    setErrorMessage("");
    setNotice("");
    try {
      const response = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(next),
      });
      if (response.ok) {
        setSavedContent(next);
        setNotice("Changes saved and published.");
        window.setTimeout(() => setNotice(""), 4000);
      } else {
        setErrorMessage(((await response.json()) as { error: string }).error);
      }
    } catch {
      setErrorMessage("The site didn’t answer, so nothing was saved. Check your connection and try again.");
    }
    setBusy(false);
  }

  function updateSettings(field: keyof PortfolioContent["settings"], value: string) {
    setContent((current) => ({
      ...current,
      settings: {
        ...current.settings,
        [field]: value,
      },
    }));
  }

  function updateHome(updates: Partial<PortfolioHome>) {
    setContent((current) => ({ ...current, home: { ...current.home, ...updates } }));
  }

  function updateSocial(index: number, field: "label" | "href", value: string) {
    setContent((current) => ({
      ...current,
      settings: {
        ...current.settings,
        social: current.settings.social.map((item, itemIndex) =>
          itemIndex === index ? { ...item, [field]: value } : item,
        ),
      },
    }));
  }

  function addSocial() {
    setContent((current) => ({
      ...current,
      settings: {
        ...current.settings,
        social: [...current.settings.social, { label: "", href: "" }],
      },
    }));
  }

  function removeSocial(index: number) {
    setContent((current) => ({
      ...current,
      settings: {
        ...current.settings,
        social: current.settings.social.filter((_item, itemIndex) => itemIndex !== index),
      },
    }));
  }

  function updatePage(pageId: string, updates: Partial<PortfolioPage>) {
    setContent((current) => ({
      ...current,
      pages: current.pages.map((page) => page.id === pageId ? { ...page, ...updates } : page),
    }));
  }

  function addPage() {
    const page: PortfolioPage = {
      id: crypto.randomUUID(),
      slug: "new-page",
      title: "New page",
      navLabel: "New page",
      eyebrow: "",
      description: "A short introduction to this page.",
      kind: "cards",
      entries: [],
    };
    setContent((current) => ({ ...current, pages: [...current.pages, page] }));
    setSelectedPageId(page.id);
    setSection("pages");
  }

  function deletePage(pageId: string) {
    const page = content.pages.find((item) => item.id === pageId);
    if (!page || !window.confirm(`Delete “${page.title}” and all its entries?`)) return;
    setContent((current) => ({ ...current, pages: current.pages.filter((item) => item.id !== pageId) }));
    setSelectedPageId(null);
  }

  function updateEntry(pageId: string, index: number, field: keyof PortfolioEntry, value: string) {
    const page = content.pages.find((item) => item.id === pageId);
    if (!page) return;
    const entries = page.entries.map((entry, itemIndex) =>
      itemIndex === index ? { ...entry, [field]: value } : entry,
    );
    updatePage(pageId, { entries });
  }

  function addEntry(pageId: string) {
    const page = content.pages.find((item) => item.id === pageId);
    if (!page) return;
    updatePage(pageId, {
      entries: [...page.entries, { title: "", meta: "", description: "", href: "" }],
    });
  }

  function moveEntryUp(pageId: string, index: number) {
    const page = content.pages.find((item) => item.id === pageId);
    if (!page || index === 0) return;
    const entries = [...page.entries];
    [entries[index - 1], entries[index]] = [entries[index], entries[index - 1]];
    setEditorVersion((version) => version + 1);
    updatePage(pageId, { entries });
  }

  function removeEntry(pageId: string, index: number) {
    const page = content.pages.find((item) => item.id === pageId);
    if (!page) return;
    setEditorVersion((version) => version + 1);
    updatePage(pageId, { entries: page.entries.filter((_entry, itemIndex) => itemIndex !== index) });
  }

  const activePage = content.pages.find((page) => page.id === selectedPageId);

  return (
    <main className="admin-layout">
      <aside className="admin-sidebar">
        <Link className="studio-brand" href="/">
          <span className="studio-brand-mark">J</span>
          <span className="studio-brand-name">JANAK<small>WEBSITE STUDIO</small></span>
        </Link>
        <nav className="studio-navigation" aria-label="Admin navigation">
          <div className="studio-nav-group">
            <span className="sidebar-label">WORKSPACE</span>
            <button className={`sidebar-item ${section === "overview" ? "selected" : ""}`} onClick={() => { setSection("overview"); setSelectedPageId(null); }}><LayoutDashboard size={17} /> Overview</button>
          </div>
          <div className="studio-nav-group">
            <span className="sidebar-label">WEBSITE</span>
            <button className={`sidebar-item ${section === "profile" ? "selected" : ""}`} onClick={() => { setSection("profile"); setSelectedPageId(null); }}><UserRound size={17} /> Home</button>
            <button className={`sidebar-item ${section === "design" ? "selected" : ""}`} onClick={() => { setSection("design"); setSelectedPageId(null); }}><Palette size={17} /> Design</button>
            <button className={`sidebar-item ${section === "pages" && !activePage ? "selected" : ""}`} onClick={() => { setSection("pages"); setSelectedPageId(null); }}><FileText size={17} /> Pages <span className="sidebar-count">{content.pages.length}</span></button>
          </div>
          <div className="studio-nav-group">
            <span className="sidebar-label">CONTENT</span>
            {content.pages.map((page) => (
              <button
                className={`sidebar-item ${activePage?.id === page.id ? "selected" : ""}`}
                key={page.id}
                onClick={() => { setSection("pages"); setSelectedPageId(page.id); }}
              >
                <BookOpen size={16} /> <span className="studio-nav-text">{page.navLabel}</span>
              </button>
            ))}
          </div>
        </nav>
        <div className="sidebar-bottom">
          <Link className="sidebar-preview" href="/" target="_blank">View website <ArrowUpRight size={14} /></Link>
          <button className="sidebar-item signout" onClick={signOut}><LogOut size={16} /> Sign out</button>
        </div>
      </aside>

      <section className="admin-main">
        <header className="admin-topbar">
          <div><span>JANAK STUDIO</span><span className="crumb-divider">/</span><strong>{activePage ? activePage.title : section === "overview" ? "Dashboard" : section === "design" ? "Design" : section === "pages" ? "Pages" : "Homepage"}</strong></div>
          <button className="studio-search-trigger" onClick={() => { setSearchQuery(""); setSearchOpen(true); }} aria-label="Search portfolio content">
            <Search size={14} /><span>Search</span><kbd>⌘K</kbd>
          </button>
          <span className={`studio-status ${unsaved ? "preview" : ""}`}><i />{unsaved ? "Unsaved changes" : "All changes saved"}</span>
          {notice && <span className="save-notice"><Check size={14} /> {notice}</span>}
          <Link href="/" target="_blank" className="topbar-link">View website <ArrowUpRight size={14} /></Link>
        </header>
        <div className="admin-content">
          {!storageConfigured && (
            <div className="preview-banner"><CircleHelp size={16} /><span><strong>Connect storage to save.</strong> In Vercel, open this project, then Storage. Create a Blob store, choose Private, connect it to this project, and redeploy.</span></div>
          )}
          {errorMessage && <div className="admin-error banner">{errorMessage}</div>}
          {section === "overview" && (
            <Overview
              content={content}
              onPages={() => { setSection("pages"); setSelectedPageId(null); }}
              onProfile={() => { setSection("profile"); setSelectedPageId(null); }}
              onAddPage={addPage}
              onSelectPage={(pageId) => { setSection("pages"); setSelectedPageId(pageId); }}
            />
          )}
          {section === "design" && (
            <section className="editor-view wide">
              <div className="editor-title"><div><h1>Design</h1><p>Choose how the whole site looks. The preview changes straight away; visitors see it after you save.</p></div><button className="button button-dark" onClick={() => void saveContent(content)} disabled={busy || !storageConfigured}><Save size={15} /> Save changes</button></div>
              <DesignEditor design={content.design} onChange={(design) => setContent((current) => ({ ...current, design }))} />
            </section>
          )}
          {section === "profile" && (
            <section className="editor-view">
              <div className="editor-title"><div><h1>Home page</h1><p>Everything on your home page, in the order visitors see it. Press Save changes to publish.</p></div><button className="button button-dark" onClick={() => void saveContent(content)} disabled={busy || !storageConfigured}><Save size={15} /> Save changes</button></div>
              <HomeEditor home={content.home} onChange={updateHome} />
              <div className="editor-panel">
                <div className="panel-heading"><UserRound size={17} /><div><strong>Your details</strong><span>Name, biography, and contact details.</span></div></div>
                <div className="form-grid">
                  <label>Display name<input value={content.settings.name} onChange={(event) => updateSettings("name", event.target.value)} /></label>
                  <label>Location<input value={content.settings.location} onChange={(event) => updateSettings("location", event.target.value)} /></label>
                  <label>Email address<input type="email" value={content.settings.email} onChange={(event) => updateSettings("email", event.target.value)} /></label>
                  <label>Availability<input value={content.settings.availability} onChange={(event) => updateSettings("availability", event.target.value)} /></label>
                  <RichEditor label="Full biography" value={content.settings.introduction} onChange={(value) => updateSettings("introduction", value)} />
                  <RichEditor label="Teaching and approach" value={content.settings.about} onChange={(value) => updateSettings("about", value)} />
                </div>
                <div className="social-editor">
                  <div className="social-editor-heading"><div><strong>Social links</strong><span>Add links to your academic profiles or other websites.</span></div><button className="small-add" onClick={addSocial}><Plus size={14} /> Add link</button></div>
                  {content.settings.social.map((item, index) => (
                    <div className="social-edit-row" key={`social-${index}`}>
                      <label>Label<input value={item.label} onChange={(event) => updateSocial(index, "label", event.target.value)} placeholder="e.g. Google Scholar" /></label>
                      <label>URL<input value={item.href} onChange={(event) => updateSocial(index, "href", event.target.value)} placeholder="https://…" /></label>
                      <button onClick={() => removeSocial(index)} aria-label="Remove social link"><Trash2 size={15} /></button>
                    </div>
                  ))}
                  {content.settings.social.length === 0 && <p className="social-empty">No social links yet. Add any profiles you’d like visitors to find.</p>}
                </div>
              </div>
            </section>
          )}
          {section === "pages" && !activePage && (
            <section className="editor-view">
              <div className="editor-title"><div><span className="admin-kicker">YOUR CONTENT</span><h1>Pages</h1><p>Create and manage the chapters of your portfolio.</p></div><button className="button button-dark" onClick={addPage}><Plus size={16} /> Add a page</button></div>
              <div className="page-manager">
                {content.pages.map((page, index) => (
                  <button className="managed-page" key={page.id} onClick={() => setSelectedPageId(page.id)}>
                    <span className="managed-page-icon">{page.kind === "timeline" ? <BookOpen size={18} /> : <FileText size={18} />}</span>
                    <span className="managed-page-name"><strong>{page.title}</strong><small>/{page.slug} · {page.entries.length} {page.entries.length === 1 ? "entry" : "entries"}</small></span>
                    <span className="managed-page-number">{String(index + 1).padStart(2, "0")}</span>
                    <ArrowUpRight size={16} />
                  </button>
                ))}
                <button className="add-page-row" onClick={addPage}><FilePlus2 size={17} /> Add another page <Plus size={15} /></button>
              </div>
            </section>
          )}
          {section === "pages" && activePage && (
            <section className="editor-view">
              <button className="back-to-pages" onClick={() => setSelectedPageId(null)}><ArrowLeft size={14} /> All pages</button>
              <div className="editor-title"><div><span className="admin-kicker">EDIT PAGE</span><h1>{activePage.title}</h1><p>Changes appear on your site when you save.</p></div><button className="button button-dark" onClick={() => void saveContent(content)} disabled={busy || !storageConfigured}><Save size={15} /> Save changes</button></div>
              <div className="editor-panel">
                <div className="panel-heading"><FileText size={17} /><div><strong>Page details</strong><span>Title, link, and introduction.</span></div></div>
                <div className="form-grid">
                  <label>Page title<input value={activePage.title} onChange={(event) => updatePage(activePage.id, { title: event.target.value })} /></label>
                  <label>Navigation label<input value={activePage.navLabel} onChange={(event) => updatePage(activePage.id, { navLabel: event.target.value })} /></label>
                  <label>Page address<input value={activePage.slug} onChange={(event) => updatePage(activePage.id, { slug: normalizeSlug(event.target.value) })} /><small className="field-hint">Your page will be at /{activePage.slug || "your-page"}</small></label>
                  <label>Page style<select value={activePage.kind} onChange={(event) => updatePage(activePage.id, { kind: event.target.value as PortfolioPage["kind"] })}><option value="cards">Cards</option><option value="timeline">Timeline</option><option value="prose">Editorial</option><option value="links">Links</option></select></label>
                  <label>In the site menu<select value={activePage.inMenu ?? activePage.entries.length > 0 ? "yes" : "no"} onChange={(event) => updatePage(activePage.id, { inMenu: event.target.value === "yes" })}><option value="yes">Shown</option><option value="no">Hidden</option></select></label>
                  <label>Short introduction<input value={activePage.description} onChange={(event) => updatePage(activePage.id, { description: event.target.value })} /></label>
                </div>
              </div>
              <div className="editor-panel entries-panel">
                <div className="panel-heading"><BookOpen size={17} /><div><strong>Page entries</strong><span>{activePage.id === "introduction" ? "This page shows the full biography from Home. Entries added here appear below it." : "Newest first."}</span></div><button className="small-add" onClick={() => addEntry(activePage.id)}><Plus size={14} /> Add entry</button></div>
                {activePage.entries.map((entry, index) => (
                  <div className="entry-editor" key={`${activePage.id}-${index}`}>
                    <div className="entry-editor-title"><span>ENTRY {String(index + 1).padStart(2, "0")}</span><span className="entry-editor-actions">{index > 0 && <button onClick={() => moveEntryUp(activePage.id, index)} aria-label={`Move ${entry.title || "entry"} up`}><ArrowUp size={16} /></button>}<button onClick={() => removeEntry(activePage.id, index)} aria-label={`Delete ${entry.title || "entry"}`}><Trash2 size={15} /></button></span></div>
                    <div className="form-grid">
                      {activePage.slug === "cv" && <label className="full-field">Section heading (optional)<input value={entry.section ?? ""} onChange={(event) => updateEntry(activePage.id, index, "section", event.target.value)} /><small className="field-hint">Leave blank to stay in the same section as the entry above.</small></label>}
                      <label>Title<input value={entry.title} onChange={(event) => updateEntry(activePage.id, index, "title", event.target.value)} /></label>
                      <label>Date, type, or context<input value={entry.meta} onChange={(event) => updateEntry(activePage.id, index, "meta", event.target.value)} /></label>
                      <RichEditor key={`${activePage.id}-${index}-${editorVersion}`} label="Description" value={entry.description} onChange={(value) => updateEntry(activePage.id, index, "description", value)} />
                      <label className="full-field">Link (optional)<input type="url" placeholder="https://" value={entry.href} onChange={(event) => updateEntry(activePage.id, index, "href", event.target.value)} /></label>
                    </div>
                  </div>
                ))}
                {activePage.entries.length === 0 && <div className="entries-empty"><BookOpen size={21} /><p>This page is ready for its first entry.</p><button onClick={() => addEntry(activePage.id)}>Add an entry <Plus size={14} /></button></div>}
              </div>
              <button className="delete-page" onClick={() => deletePage(activePage.id)}><Trash2 size={15} /> Delete this page</button>
            </section>
          )}
        </div>
      </section>
      {searchOpen && (
        <CommandPalette
          content={content}
          query={searchQuery}
          onQueryChange={setSearchQuery}
          onClose={() => setSearchOpen(false)}
          onOpenProfile={() => {
            setSection("profile");
            setSelectedPageId(null);
            setSearchOpen(false);
          }}
          onOpenPages={() => {
            setSection("pages");
            setSelectedPageId(null);
            setSearchOpen(false);
          }}
          onOpenPage={(pageId) => {
            setSection("pages");
            setSelectedPageId(pageId);
            setSearchOpen(false);
          }}
          onAddPage={() => {
            setSearchOpen(false);
            addPage();
          }}
        />
      )}
    </main>
  );
}

function CommandPalette({
  content,
  query,
  onQueryChange,
  onClose,
  onOpenProfile,
  onOpenPages,
  onOpenPage,
  onAddPage,
}: {
  content: PortfolioContent;
  query: string;
  onQueryChange: (value: string) => void;
  onClose: () => void;
  onOpenProfile: () => void;
  onOpenPages: () => void;
  onOpenPage: (pageId: string) => void;
  onAddPage: () => void;
}) {
  const normalizedQuery = query.trim().toLowerCase();
  const actions = [
    { id: "profile", label: "Edit homepage profile", detail: "Introduction, contact, and social links", group: "Actions", run: onOpenProfile },
    { id: "pages", label: "Manage all pages", detail: "Browse and edit portfolio pages", group: "Actions", run: onOpenPages },
    { id: "new-page", label: "Create a page", detail: "Add a new portfolio section", group: "Actions", run: onAddPage },
  ];
  const pageResults = content.pages.flatMap((page) => [
    {
      id: `page-${page.id}`,
      label: page.title,
      detail: `/${page.slug}`,
      group: "Pages",
      run: () => onOpenPage(page.id),
    },
    ...page.entries.map((entry, index) => ({
      id: `entry-${page.id}-${index}`,
      label: entry.title || "Untitled entry",
      detail: `In ${page.title}${entry.meta ? ` · ${entry.meta}` : ""}`,
      group: "Entries",
      run: () => onOpenPage(page.id),
    })),
  ]);
  const results = [...actions, ...pageResults]
    .filter((item) => !normalizedQuery || `${item.label} ${item.detail} ${item.group}`.toLowerCase().includes(normalizedQuery))
    .slice(0, 12);

  return (
    <div
      className="studio-command-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section className="studio-command" role="dialog" aria-modal="true" aria-label="Search portfolio">
        <div className="studio-command-input">
          <Search size={17} />
          <input
            autoFocus
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Search pages, entries, or actions…"
            aria-label="Search pages, entries, or actions"
          />
          <kbd>ESC</kbd>
        </div>
        <div className="studio-command-results">
          {results.length === 0 ? (
            <p className="studio-command-empty">No pages or entries match “{query}”.</p>
          ) : results.map((item) => (
            <button key={item.id} onClick={item.run}>
              <span className="studio-command-result-copy"><strong>{item.label}</strong><small>{item.detail}</small></span>
              <span className="studio-command-group">{item.group}</span>
            </button>
          ))}
        </div>
        <footer><span>Navigate your workspace</span><span><kbd>⌘</kbd> <kbd>K</kbd> to open <span className="studio-command-separator">·</span> Esc to close</span></footer>
      </section>
    </div>
  );
}

function Overview({
  content,
  onPages,
  onProfile,
  onAddPage,
  onSelectPage,
}: {
  content: PortfolioContent;
  onPages: () => void;
  onProfile: () => void;
  onAddPage: () => void;
  onSelectPage: (pageId: string) => void;
}) {
  return (
    <section className="studio-dashboard">
      <div className="studio-dashboard-heading">
        <div>
          <span className="admin-kicker">YOUR DIGITAL WORKSPACE</span>
          <h1>Welcome back, {content.settings.name}.</h1>
          <p>Your website is ready for its next chapter.</p>
        </div>
        <div className="studio-dashboard-actions">
          <button className="button button-dark" onClick={onAddPage}><Plus size={15} /> Create page</button>
          <Link href="/" target="_blank" className="button button-light">View website <ArrowUpRight size={15} /></Link>
        </div>
      </div>

      <div className="studio-stats">
        <div className="studio-stat"><span>CONTENT PAGES</span><strong>{String(content.pages.length).padStart(2, "0")}</strong><small>in your website</small></div>
        <div className="studio-stat"><span>PORTFOLIO ENTRIES</span><strong>{String(content.pages.reduce((total, page) => total + page.entries.length, 0)).padStart(2, "0")}</strong><small>across all pages</small></div>
        <div className="studio-stat"><span>SOCIAL PROFILES</span><strong>{String(content.settings.social.length).padStart(2, "0")}</strong><small>linked from your profile</small></div>
      </div>

      <div className="studio-dashboard-grid">
        <section className="studio-card studio-quick-card">
          <div className="studio-card-heading"><div><span className="admin-kicker">GET SOMETHING DONE</span><h2>Quick actions</h2></div></div>
          <button onClick={onAddPage}><span className="studio-action-icon"><Plus size={16} /></span><span><strong>Create a page</strong><small>Add a new section to your portfolio</small></span><ArrowUpRight size={15} /></button>
          <button onClick={onProfile}><span className="studio-action-icon"><UserRound size={16} /></span><span><strong>Update homepage</strong><small>Edit your introduction and contact details</small></span><ArrowUpRight size={15} /></button>
          <button onClick={onPages}><span className="studio-action-icon"><FileText size={16} /></span><span><strong>Manage pages</strong><small>Organize your portfolio sections</small></span><ArrowUpRight size={15} /></button>
        </section>
        <section className="studio-card studio-pages-card">
          <div className="studio-card-heading">
            <div><span className="admin-kicker">YOUR WEBSITE</span><h2>Content pages</h2></div>
            <button className="studio-text-action" onClick={onPages}>Manage <ArrowUpRight size={13} /></button>
          </div>
          <div className="studio-page-list">
            {content.pages.map((page) => (
              <button key={page.id} onClick={() => onSelectPage(page.id)}>
                <span className="studio-page-icon"><BookOpen size={16} /></span>
                <span><strong>{page.navLabel}</strong><small>/{page.slug}</small></span>
                <span className="studio-page-count">{page.entries.length} {page.entries.length === 1 ? "entry" : "entries"}</span>
                <ArrowUpRight size={14} />
              </button>
            ))}
            {content.pages.length === 0 && <p className="studio-empty">Create your first page to start shaping your website.</p>}
          </div>
        </section>
      </div>
    </section>
  );
}
