import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { FiArrowRight, FiSearch, FiTarget, FiZap, FiTrendingUp, FiCheck, FiEye, FiEyeOff } from 'react-icons/fi';
import { Navbar, Footer, LoadingSpinner, AlertMessage, ProjectCard } from '../components/Shared';
import GoogleSignInButton from '../components/GoogleSignInButton';
import { useAuth } from '../context/AuthContext';
import api, { messageOf } from '../services/api';

export function HomePage() { const { user } = useAuth(); const [featured, setFeatured] = useState([]); useEffect(() => { api.get('/projects?limit=3').then(r => setFeatured(r.data.projects)).catch(() => {}); }, []); return <><Navbar/><main><section className="hero-section"><div className="container hero-grid"><div className="hero-copy"><div className="eyebrow"><span className="pulse-dot"/>YOUR NEXT BIG IDEA STARTS HERE</div><h1>Discover your perfect <span>college project.</span></h1><p>Turn what you love learning into something you’ll love building. Find ideas that fit your skills, goals, and the future you have in mind.</p><div className="hero-actions"><Link to={user ? '/recommendations' : '/register'} className="btn btn-primary-soft btn-lg">Find my project <FiArrowRight/></Link><Link to="/projects" className="btn btn-plain btn-lg"><FiSearch/> Explore projects</Link></div><div className="hero-proof"><div className="proof-avatars"><i>✦</i><i>◈</i><i>✿</i></div><span><b>Ideas worth building.</b><br/>Made for students like you</span></div></div><div className="hero-art"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-core"><FiTarget/></div><div className="float-card float-match"><span className="float-icon violet"><FiTarget/></span><span><b>Great fit!</b><small>AI matched your skills</small></span><b className="match-number">92%</b></div><div className="float-card float-tech"><span className="float-icon peach"><FiZap/></span><span><b>Built around you</b><small>Skills meet big ideas</small></span></div><div className="float-card float-trend"><FiTrendingUp/><b>Let’s make it real</b></div></div></div><div className="hero-wash"/></section><section className="section-pad"><div className="container"><div className="section-heading"><div><div className="eyebrow">A LITTLE MORE CLARITY, A LOT MORE MOMENTUM</div><h2>Your next project, <span>with a plan.</span></h2></div><p>From “I have no idea” to “I know what to build next.” We help you take that first step.</p></div><div className="feature-grid"><div className="feature-tile"><span className="feature-icon icon-purple"><FiTarget/></span><h3>A match that makes sense</h3><p>Get ideas based on your skills, interests, course, and the difficulty you’re ready for.</p><span className="feature-count">01 — MADE FOR YOU</span></div><div className="feature-tile"><span className="feature-icon icon-blue"><FiZap/></span><h3>A little help from AI</h3><p>Get clear suggestions for your project abstract, modules, and a practical roadmap.</p><span className="feature-count">02 — THINK IT THROUGH</span></div><div className="feature-tile"><span className="feature-icon icon-peach"><FiTrendingUp/></span><h3>Build with confidence</h3><p>See the skills and tools you’ll use, plus the new ones you can grow along the way.</p><span className="feature-count">03 — KEEP MOVING</span></div></div></div></section><section className="how-section"><div className="container how-grid"><div><div className="eyebrow">THREE STEPS. ONE GREAT START.</div><h2>Good ideas don’t need to start <span>fully formed.</span></h2><p>Begin with what you know. We’ll help you find a direction, shape the idea, and make a plan you can actually follow.</p><Link className="text-link" to={user ? '/recommendations' : '/register'}>Let’s find your starting point <FiArrowRight/></Link></div><div className="steps-list"><div className="step-row"><span className="step-no">01</span><div><h3>Tell us what you’re into</h3><p>Your skills, interests, course, and the tools you’d like to learn.</p></div><span className="step-check"><FiCheck/></span></div><div className="step-row"><span className="step-no">02</span><div><h3>Find a project that fits</h3><p>Explore ideas ranked by how closely they match what you shared.</p></div><span className="step-check"><FiCheck/></span></div><div className="step-row"><span className="step-no">03</span><div><h3>Make a plan to build it</h3><p>Use your roadmap, modules, and AI assistant to keep things moving.</p></div><span className="step-check"><FiCheck/></span></div></div></div></section><section className="section-pad"><div className="container"><div className="section-heading"><div><div className="eyebrow">A FEW PLACES TO START</div><h2>Ideas across <span>every interest.</span></h2></div><Link to="/projects" className="text-link">Browse all projects <FiArrowRight/></Link></div><div className="category-grid">{[['✦','Artificial Intelligence','A smarter way to solve problems'],['◉','Web Development','Build something people can use'],['⌁','Data Science','Turn data into a new perspective'],['⌘','Cybersecurity','Help keep the digital world safer'],['◌','Internet of Things','Connect the world around you'],['✿','Healthcare Technology','Make everyday care a little better']].map(([icon,name,desc]) => <Link key={name} to={`/projects?category=${encodeURIComponent(name)}`} className="category-card"><span>{icon}</span><div><b>{name}</b><small>{desc}</small></div><FiArrowRight/></Link>)}</div></div></section><section className="cta-section"><div className="container cta-inner"><div><div className="eyebrow">YOUR NEXT PROJECT IS OUT THERE</div><h2>Make your next semester <span>count.</span></h2><p>Start with a project that feels like you.</p></div><Link className="btn btn-white btn-lg" to={user ? '/recommendations' : '/register'}>Find my project <FiArrowRight/></Link></div></section><section className="section-pad featured-section"><div className="container"><div className="section-heading"><div><div className="eyebrow">FRESH IDEAS TO EXPLORE</div><h2>A few projects to <span>get you thinking.</span></h2></div><Link to="/projects" className="text-link">See the project library <FiArrowRight/></Link></div><div className="project-grid">{featured.map(project => <ProjectCard key={project._id} project={project}/>)}</div></div></section></main><Footer/></>; }

function AuthLayout({ title, subtitle, children, mode }) { return <div className="auth-page"><div className="auth-aside"><Link to="/"><span className="brand-mark"><FiTarget/></span><strong>SmartProject <span>AI</span></strong></Link><div className="auth-aside-copy"><div className="eyebrow">YOUR NEXT BIG IDEA</div><h2>Build something<br/><span>that matters to you.</span></h2><p>Find your direction, see what’s possible, and make a plan to get there.</p><div className="auth-aside-note"><FiCheck/> Project ideas that fit your journey</div><div className="auth-aside-note"><FiCheck/> A roadmap to help you get started</div></div><small>Thoughtful ideas. Real progress.</small></div><div className="auth-main"><Link className="auth-mobile-brand" to="/"><span className="brand-mark"><FiTarget/></span>SmartProject AI</Link><div className="auth-box"><span className="auth-welcome">{mode === 'login' ? 'WELCOME BACK' : 'A GREAT PLACE TO START'}</span><h1>{title}</h1><p className="auth-subtitle">{subtitle}</p>{children}</div></div></div>; }
async function completeGoogleSignIn(credential, { signIn, navigate, setBusy, setError }) { setBusy(true); setError(''); try { const { data } = await api.post('/auth/google', { credential }); signIn(data); navigate(data.user.role === 'admin' ? '/admin' : '/dashboard'); } catch (error) { setError(messageOf(error)); } finally { setBusy(false); } }
export function LoginPage() {
  const { user, signIn } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [show, setShow] = useState(false);
  const onGoogleCredential = credential => completeGoogleSignIn(credential, { signIn, navigate, setBusy, setError });

  if (user) return <Navigate to="/dashboard" replace/>;

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const { data } = await api.post('/auth/login', form);
      signIn(data);
      navigate(data.user.role === 'admin' ? '/admin' : '/dashboard');
    } catch (err) {
      setError(messageOf(err));
    } finally {
      setBusy(false);
    }
  }

  return <AuthLayout mode="login" title="Welcome back." subtitle="Your next idea is waiting right where you left it.">
    <GoogleSignInButton onCredential={onGoogleCredential}/>
    <div className="auth-divider"><span>or continue with email</span></div>
    <AlertMessage error={error}/>
    <form onSubmit={submit} className="auth-form">
      <label>Email address<input autoComplete="email" type="email" className="form-control" placeholder="you@college.edu" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}/></label>
      <label>Password<div className="password-wrap"><input autoComplete="current-password" type={show ? 'text' : 'password'} className="form-control" placeholder="Enter your password" required value={form.password} onChange={e => setForm({ ...form, password: e.target.value })}/><button type="button" onClick={() => setShow(!show)} aria-label="Toggle password visibility">{show ? <FiEyeOff/> : <FiEye/>}</button></div></label>
      <button disabled={busy} className="btn btn-primary-soft w-100 btn-lg">{busy ? 'Signing you in...' : 'Log in'} <FiArrowRight/></button>
    </form>
    <div className="auth-switch">New to SmartProject AI? <Link to="/register">Create your account</Link></div>
  </AuthLayout>;
}
export function RegisterPage() {
  const { user, signIn } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '', course: '', academicYear: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [show, setShow] = useState(false);
  const onGoogleCredential = credential => completeGoogleSignIn(credential, { signIn, navigate, setBusy, setError });

  if (user) return <Navigate to="/dashboard" replace/>;

  async function submit(e) {
    e.preventDefault();
    setError('');
    if (form.password.length < 8 || !/[A-Za-z]/.test(form.password) || !/\d/.test(form.password)) {
      setError('Use at least 8 characters with a letter and a number.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Your passwords do not match.');
      return;
    }

    setBusy(true);
    try {
      const { data } = await api.post('/auth/register', form);
      signIn(data);
      navigate('/dashboard');
    } catch (err) {
      setError(messageOf(err));
    } finally {
      setBusy(false);
    }
  }

  return <AuthLayout mode="register" title="Let's get you started." subtitle="A few details, then we will find project ideas that feel like you.">
    <GoogleSignInButton onCredential={onGoogleCredential}/>
    <div className="auth-divider"><span>or continue with email</span></div>
    <AlertMessage error={error}/>
    <form onSubmit={submit} className="auth-form register-form">
      <label>Your name<input autoComplete="name" className="form-control" placeholder="What should we call you?" required maxLength="80" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}/></label>
      <label>Email address<input autoComplete="email" type="email" className="form-control" placeholder="you@college.edu" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}/></label>
      <div className="form-row">
        <label>Course<input className="form-control" placeholder="e.g. Computer Science" required value={form.course} onChange={e => setForm({ ...form, course: e.target.value })}/></label>
        <label>Academic year<select className="form-select" required value={form.academicYear} onChange={e => setForm({ ...form, academicYear: e.target.value })}><option value="">Choose year</option>{['1st year', '2nd year', '3rd year', '4th year', 'Other'].map(x => <option key={x}>{x}</option>)}</select></label>
      </div>
      <label>Password<div className="password-wrap"><input autoComplete="new-password" type={show ? 'text' : 'password'} className="form-control" placeholder="At least 8 characters" required value={form.password} onChange={e => setForm({ ...form, password: e.target.value })}/><button type="button" onClick={() => setShow(!show)} aria-label="Toggle password visibility">{show ? <FiEyeOff/> : <FiEye/>}</button></div><small>Use 8+ characters with a letter and a number.</small></label>
      <label>Confirm password<input autoComplete="new-password" type={show ? 'text' : 'password'} className="form-control" placeholder="Type it again" required value={form.confirmPassword} onChange={e => setForm({ ...form, confirmPassword: e.target.value })}/></label>
      <button disabled={busy} className="btn btn-primary-soft w-100 btn-lg">{busy ? 'Creating your account...' : 'Create account'} <FiArrowRight/></button>
    </form>
    <div className="auth-switch">Already have an account? <Link to="/login">Log in</Link></div>
  </AuthLayout>;
}