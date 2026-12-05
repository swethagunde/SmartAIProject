import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiBookOpen, FiCheck, FiMessageCircle, FiSend, FiStar, FiUser, FiZap } from 'react-icons/fi';
import api, { messageOf } from '../services/api';

const starterPrompts = [
  'Help me choose a project topic',
  'Break my idea into simple steps',
  'What can I build with Python?',
  'Help me plan my project week by week'
];

const openingMessage = {
  role: 'assistant',
  message: 'Hi! Tell me what you are studying or what you would like to build. We can figure out the next step together.'
};

export function AssistantPage() {
  const [messages, setMessages] = useState([openingMessage]);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [backendStatus, setBackendStatus] = useState('checking');
  const [aiReady, setAiReady] = useState(false);
  const [demoMode, setDemoMode] = useState(false);
  const messageList = useRef(null);

  useEffect(() => {
    let active = true;
    api.get('/health')
      .then(({ data }) => {
        if (!active) return;
        setBackendStatus('online');
        setAiReady(data.ai === 'configured');
        setDemoMode(data.ai !== 'configured');
      })
      .catch(() => {
        if (active) setBackendStatus('offline');
      });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (messageList.current) messageList.current.scrollTop = messageList.current.scrollHeight;
  }, [messages, busy]);

  async function send(event) {
    event?.preventDefault();
    const message = text.trim();
    if (!message || busy) return;

    const history = messages.slice(-10).map(({ role, message: content }) => ({ role, message: content }));
    setMessages(current => [...current, { role: 'user', message }]);
    setText('');
    setBusy(true);
    setError('');

    try {
      const { data } = await api.post('/ai/chat', { message, history });
      if (data.demo) {
        setAiReady(false);
        setDemoMode(true);
      }
      setMessages(current => [...current, { role: 'assistant', message: data.reply }]);
    } catch (requestError) {
      setError(messageOf(requestError));
    } finally {
      setBusy(false);
    }
  }

  function usePrompt(prompt) {
    setText(prompt);
    document.querySelector('.assistant-composer textarea')?.focus();
  }

  const statusLabel = backendStatus === 'checking'
    ? 'Checking connection'
    : backendStatus === 'offline'
      ? 'Backend offline'
      : aiReady && !demoMode ? 'Ready to chat' : 'Demo mode';

  return (
    <main className="assistant-page redesigned-page">
      <div className="assistant-shell">
        <div className="assistant-topbar">
          <Link to="/" className="assistant-back"><FiArrowRight/> SmartProject</Link>
          <span className={`assistant-status ${backendStatus === 'online' && aiReady ? 'is-ready' : ''}`}>
            <i/>{statusLabel}
          </span>
        </div>

        <header className="assistant-heading">
          <div>
            <span className="eyebrow">YOUR PROJECT, ONE STEP AT A TIME</span>
            <h1>Let’s make it <span>clear.</span></h1>
            <p>Ask about ideas, tools, project plans, or anything you’re stuck on.</p>
          </div>
          <div className="assistant-persona">
            <span className="assistant-persona-icon"><FiStar/></span>
            <span><b>Project assistant</b><small>Friendly help for your next step</small></span>
          </div>
        </header>

        <div className="assistant-layout">
          <aside className="assistant-ideas-card">
            <div className="assistant-ideas-icon"><FiZap/></div>
            <span className="assistant-card-kicker">A GOOD PLACE TO START</span>
            <h2>Small questions can lead to big ideas.</h2>
            <p>Pick a prompt, or type what’s on your mind. You don’t need to have the whole project figured out.</p>
            <div className="assistant-prompt-list">
              {starterPrompts.map(prompt => (
                <button key={prompt} type="button" onClick={() => usePrompt(prompt)}>
                  <span>{prompt}</span><FiArrowRight/>
                </button>
              ))}
            </div>
            <Link to="/projects" className="assistant-browse-link"><FiBookOpen/> Browse project ideas</Link>
          </aside>

          <section className="assistant-chat-card" aria-label="Chat with the project assistant">
            <div className="assistant-chat-header">
              <span className="assistant-chat-avatar"><FiStar/></span>
              <span><b>SmartProject AI</b><small>Project ideas and simple guidance</small></span>
              <span className={`assistant-chat-live ${backendStatus === 'online' && aiReady && !demoMode ? 'is-ready' : ''}`}><i/>{backendStatus === 'online' ? (aiReady && !demoMode ? 'Connected' : 'Demo mode') : 'Connecting'}</span>
            </div>

            {backendStatus === 'online' && (!aiReady || demoMode) && (
              <div className="assistant-setup-note"><FiCheck/><span>Temporary demo replies are on. Add a valid, authorized <code>OPENAI_API_KEY</code> to the project root <code>.env</code> for full AI answers.</span></div>
            )}
            {backendStatus === 'offline' && (
              <div className="assistant-setup-note is-error"><FiMessageCircle/><span>Start the app with <code>npm run dev</code> to connect the assistant to its backend.</span></div>
            )}

            <div className="assistant-messages" ref={messageList} aria-live="polite">
              {messages.map((item, index) => (
                <div className={`assistant-message ${item.role}`} key={`${index}-${item.role}`}>
                  <span className="assistant-message-avatar">{item.role === 'assistant' ? <FiStar/> : <FiUser/>}</span>
                  <div className="assistant-bubble"><small>{item.role === 'assistant' ? 'PROJECT ASSISTANT' : 'YOU'}</small><p>{item.message}</p></div>
                </div>
              ))}
              {busy && <div className="assistant-message"><span className="assistant-message-avatar"><FiStar/></span><div className="assistant-bubble assistant-typing"><i/><i/><i/></div></div>}
            </div>

            {error && <div className="assistant-error" role="alert">{error}</div>}
            <form className="assistant-composer" onSubmit={send}>
              <textarea
                aria-label="Your message"
                placeholder="Ask a question or describe your project idea…"
                rows="1"
                maxLength="2000"
                value={text}
                onChange={event => setText(event.target.value)}
                onKeyDown={event => { if (event.key === 'Enter' && !event.shiftKey) send(event); }}
              />
              <button type="submit" aria-label="Send message" disabled={!text.trim() || busy}><FiSend/></button>
            </form>
            <div className="assistant-chat-foot"><span><FiCheck/> Use AI ideas as a starting point and make them your own.</span><small>{text.length}/2000</small></div>
          </section>
        </div>
      </div>
    </main>
  );
}
