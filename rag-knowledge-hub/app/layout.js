import "../style/globals.css";

export const metadata = {
  title: "Knowledge Hub",
  description: "面向学习与研究的 AI 知识工作台",
};

export default function RootLayout({ children }) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
