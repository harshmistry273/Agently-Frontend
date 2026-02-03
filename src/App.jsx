import { Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import ChatWindow from './components/ChatWindow';

// ── tiny 404 page ────────────────────────────────────
function NotFound() {
  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#eef0f4', fontFamily: "'DM Sans', sans-serif", background: '#0c0e12' }}>
      <span style={{ fontSize: '72px', fontWeight: 300, color: '#4f7fff' }}>404</span>
      <p style={{ color: '#6b7280', marginTop: '8px' }}>Page not found</p>
      <a href="/chat-agent" style={{ marginTop: '18px', color: '#4f7fff', textDecoration: 'none', fontSize: '14px', borderBottom: '1px solid #4f7fff', paddingBottom: '2px' }}>
        → go to chat
      </a>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      {/* root redirects straight to /chat-agent */}
      <Route path="/" element={<Navigate to="/chat-agent" replace />} />

      {/* the chat UI */}
      <Route path="/chat-agent" element={<ChatWindow />} />

      {/* catch-all 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}