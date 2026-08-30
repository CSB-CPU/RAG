import Link from "next/link";
import LoginForm from "../components/LoginForm";
import { loginCopy } from "../content/copy";

export default function LoginPage() {
  return <main className="auth-shell"><section className="auth-aside"><Link href="/" className="auth-brand"><span className="brand-mark">✦</span>Knowledge Hub</Link><div className="auth-hero"><div className="eyebrow">{loginCopy.eyebrow}</div><h1>{loginCopy.title}</h1><p>{loginCopy.description}</p></div><div className="aside-note">{loginCopy.footer} · v0.1</div></section><section className="auth-main"><div className="auth-card"><h2>{loginCopy.welcome}</h2><p className="auth-card-intro">{loginCopy.cardIntro}</p><LoginForm /></div></section></main>;
}
