import Link from "next/link";
import { workspaceCopy } from "../content/copy";

export default function WorkspaceSidebar({ active = "overview" }) {
  const items = [
    { id: "overview", href: "/workspace", icon: "⌂", label: workspaceCopy.nav.overview },
    { id: "documents", href: "/workspace#documents", icon: "▤", label: workspaceCopy.nav.documents },
    { id: "conversations", href: "/workspace#ask", icon: "◌", label: workspaceCopy.nav.conversations },
  ];
  return (
    <aside className="workspace-sidebar">
      <Link href="/workspace" className="workspace-brand"><span className="brand-mark">✦</span><span className="brand-text">{workspaceCopy.brand}</span></Link>
      <nav className="workspace-nav" aria-label={workspaceCopy.workspaceLabel}>
        <div className="nav-label">{workspaceCopy.workspaceSection}</div>
        {items.map((item) => <Link key={item.id} href={item.href} className={`nav-item ${active === item.id ? "active" : ""}`}><span className="nav-icon" aria-hidden="true">{item.icon}</span><span>{item.label}</span></Link>)}
      </nav>
      <div className="sidebar-bottom"><div className="profile-mini"><span className="avatar">{workspaceCopy.user.initials}</span><div><strong>{workspaceCopy.user.name}</strong><span>{workspaceCopy.user.role}</span></div></div></div>
    </aside>
  );
}
