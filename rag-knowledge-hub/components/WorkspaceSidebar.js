"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { workspaceCopy } from "../content/copy";
import { clearAuth } from "../lib/api";

export default function WorkspaceSidebar({ active = "overview" }) {
  const [user, setUser] = useState(workspaceCopy.user);
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem("knowledge_hub_user");
      if (stored) {
        const parsed = JSON.parse(stored);
        setUser({ ...workspaceCopy.user, ...parsed, initials: (parsed.name || "").slice(0, 2).toUpperCase() });
      }
    } catch {}
  }, []);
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
      <div className="sidebar-bottom"><div className="profile-mini"><span className="avatar">{user.initials}</span><div><strong>{user.name}</strong><span>{user.role}</span></div></div><button className="demo-button" type="button" onClick={() => { clearAuth(); window.location.href = "/"; }}>退出登录</button></div>
    </aside>
  );
}
