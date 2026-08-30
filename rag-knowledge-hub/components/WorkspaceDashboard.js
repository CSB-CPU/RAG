"use client";

import { useState } from "react";
import { activities, documents } from "../data/mock";
import { documentCopy, workspaceCopy } from "../content/copy";

function DocumentRow({ document }) {
  return <div className="doc-row"><span className={`file-icon ${document.type}`}>{documentCopy.typeLabels[document.type]}</span><div className="doc-info"><strong>{document.title}</strong><span>{document.size} · {document.updatedAt}{document.chunks ? ` · ${document.chunks} 个片段` : ""}</span></div><span className={`status ${document.status}`}>{documentCopy.status[document.status]}</span></div>;
}

export default function WorkspaceDashboard() {
  const [question, setQuestion] = useState("");
  const [message, setMessage] = useState("");
  const [uploading, setUploading] = useState(false);

  const submitQuestion = (event) => {
    event.preventDefault();
    if (!question.trim()) return;
    setMessage(workspaceCopy.askStatus);
    setQuestion("");
    window.setTimeout(() => setMessage(""), 3200);
  };

  const chooseDocument = () => {
    setUploading(true);
    window.setTimeout(() => setUploading(false), 1400);
  };

  return <div className="workspace-content">
    <div className="welcome-row"><div><h1>{workspaceCopy.greeting}</h1><p>{workspaceCopy.subtitle}</p></div><button className="upload-button" type="button" onClick={chooseDocument}><span aria-hidden="true">＋</span>{uploading ? workspaceCopy.uploading : workspaceCopy.upload}</button></div>
    <section className="stats-grid" aria-label={workspaceCopy.statsLabel}>{workspaceCopy.stats.map((stat) => <article className="stat-card" key={stat.label}><span className="stat-label">{stat.label}</span><div className="stat-value-row"><strong className="stat-value">{stat.value}</strong><span className={`stat-change ${stat.tone}`}>{stat.change}</span></div></article>)}</section>
    <div className="dashboard-grid">
      <section className="panel" id="documents"><div className="panel-header"><h2>{workspaceCopy.recentTitle}</h2><button className="text-link" type="button">{workspaceCopy.allDocuments} <span aria-hidden="true">↗</span></button></div><div className="doc-list">{documents.map((document) => <DocumentRow key={document.id} document={document} />)}</div></section>
      <section className="panel activity-panel"><div className="panel-header"><h2>{workspaceCopy.activityTitle}</h2><button className="icon-button" type="button" aria-label={workspaceCopy.moreActivityLabel}>•••</button></div><div className="activity-list">{activities.map((activity) => <div className="activity-item" key={activity.id}><span className="activity-icon" aria-hidden="true">{activity.icon === "check" ? "✓" : activity.icon === "upload" ? "↑" : "○"}</span><div><strong>{activity.action}</strong><p>{activity.target}</p><span className="activity-time">{activity.time}</span></div></div>)}</div></section>
      <section className="panel ask-panel" id="ask"><div className="ask-copy"><h2>{workspaceCopy.askTitle}</h2><p>{workspaceCopy.askDescription}</p><div className="quick-prompts">{workspaceCopy.quickPrompts.map((prompt) => <button key={prompt} type="button" onClick={() => setQuestion(prompt)}>{prompt}</button>)}</div></div><form className="ask-form" onSubmit={submitQuestion}><textarea className="ask-input" value={question} onChange={(event) => setQuestion(event.target.value)} placeholder={workspaceCopy.askPlaceholder} rows="3" /><button className="ask-submit" type="submit" disabled={!question.trim()} aria-label={workspaceCopy.askButton}>↑</button></form></section>
    </div>
    {message && <div className="toast" role="status">{message}</div>}
  </div>;
}
