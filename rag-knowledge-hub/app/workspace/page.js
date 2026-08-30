import Link from "next/link";
import WorkspaceSidebar from "../../components/WorkspaceSidebar";
import WorkspaceDashboard from "../../components/WorkspaceDashboard";
import { workspaceCopy } from "../../content/copy";

export default function WorkspacePage() {
  return <main className="workspace-shell"><WorkspaceSidebar /><section className="workspace-main"><header className="workspace-topbar"><div className="breadcrumbs">{workspaceCopy.workspaceLabel} <span aria-hidden="true">/</span> <strong>{workspaceCopy.nav.overview}</strong></div><div className="top-actions"><button className="icon-button" type="button" aria-label={workspaceCopy.notificationLabel}>♢</button><Link href="/" className="icon-button" aria-label={workspaceCopy.logoutLabel}>↪</Link></div></header><WorkspaceDashboard /></section></main>;
}
