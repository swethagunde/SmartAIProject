import { useEffect, useRef, useState } from 'react';

let googleScriptPromise;

function loadGoogleIdentityScript() {
  if (window.google?.accounts?.id) return Promise.resolve();
  if (googleScriptPromise) return googleScriptPromise;

  googleScriptPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.id = 'google-identity-services';
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = resolve;
    script.onerror = () => reject(new Error('Could not load Google sign-in.'));
    document.head.appendChild(script);
  }).catch(error => {
    googleScriptPromise = undefined;
    throw error;
  });

  return googleScriptPromise;
}

export default function GoogleSignInButton({ onCredential }) {
  const buttonHost = useRef(null);
  const callbackRef = useRef(onCredential);
  const [message, setMessage] = useState('');
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID?.trim();
  const hasClientId = Boolean(clientId && !/^(your_|replace_|add_)/i.test(clientId));
  callbackRef.current = onCredential;

  useEffect(() => {
    let active = true;
    if (!hasClientId) {
      setMessage('Google sign-in needs VITE_GOOGLE_CLIENT_ID in the project root .env file.');
      return () => { active = false; };
    }

    loadGoogleIdentityScript()
      .then(() => {
        if (!active || !buttonHost.current) return;
        window.google.accounts.id.initialize({
          client_id: clientId,
          auto_select: false,
          context: 'signin',
          callback: response => {
            if (response.credential) callbackRef.current?.(response.credential);
            else setMessage('Google did not return a sign-in credential. Please try again.');
          }
        });
        const width = Math.min(360, Math.floor(buttonHost.current.getBoundingClientRect().width || 360));
        window.google.accounts.id.renderButton(buttonHost.current, {
          theme: 'outline',
          size: 'large',
          text: 'signin_with',
          shape: 'rectangular',
          logo_alignment: 'left',
          width
        });
      })
      .catch(() => {
        if (active) setMessage('Google sign-in could not load. Check your connection and try again.');
      });

    return () => {
      active = false;
      buttonHost.current?.replaceChildren();
    };
  }, [clientId, hasClientId]);

  return (
    <div className="google-signin-wrap">
      {!hasClientId && <button type="button" className="google-signin-pending" disabled>Sign in with Google</button>}
      <div ref={buttonHost} className="google-signin-button" />
      {message && <small className="google-signin-message" role="status">{message}</small>}
    </div>
  );
}
