import { validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { OAuth2Client } from 'google-auth-library';
import User from '../models/User.js';
import StudentProfile from '../models/StudentProfile.js';

const googleClient = new OAuth2Client({
  transporterOptions: {
    fetchImplementation: globalThis.fetch,
    noProxy: ['www.googleapis.com']
  }
});

const tokenFor = user => {
  if (!process.env.JWT_SECRET) {
    const error = new Error('JWT_SECRET is not configured. Add it to the project root .env file and restart the server.');
    error.status = 503;
    throw error;
  }
  return jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

export async function register(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: 'Please check your details.', errors: errors.array() });
  }

  const { name, email, password, course, academicYear } = req.body;
  const normalizedEmail = String(email).trim().toLowerCase();
  const existing = await User.findOne({ email: normalizedEmail });
  if (existing) return res.status(409).json({ message: 'An account with that email already exists.' });

  const user = await User.create({ name, email: normalizedEmail, password });
  await StudentProfile.create({
    userId: user._id,
    course: course || '',
    academicYear: academicYear || ''
  });

  res.status(201).json({
    token: tokenFor(user),
    user: { id: user._id, name: user.name, email: user.email, role: user.role }
  });
}

export async function login(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: 'Enter a valid email and password.', errors: errors.array() });
  }

  const user = await User.findOne({ email: String(req.body.email).toLowerCase() }).select('+password');
  if (!user || !(await user.comparePassword(req.body.password))) {
    return res.status(401).json({ message: 'Email or password is incorrect.' });
  }

  res.json({
    token: tokenFor(user),
    user: { id: user._id, name: user.name, email: user.email, role: user.role }
  });
}

export async function googleLogin(req, res) {
  const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
  if (!clientId || /^(your_|replace_|add_)/i.test(clientId)) {
    const error = new Error('Google sign-in is not configured. Set GOOGLE_CLIENT_ID in the project root .env file.');
    error.status = 503;
    throw error;
  }

  const credential = String(req.body.credential || '').trim();
  if (!credential) return res.status(400).json({ message: 'Google did not provide a sign-in credential.' });

  let payload;
  try {
    const ticket = await googleClient.verifyIdToken({ idToken: credential, audience: clientId });
    payload = ticket.getPayload();
  } catch (error) {
    const reason = String(error?.message || '');
    if (/Wrong recipient|audience/i.test(reason)) {
      console.warn('[auth/google] Token rejected: audience mismatch.');
      return res.status(401).json({ message: 'Google returned a token for a different OAuth client. Set GOOGLE_CLIENT_ID and VITE_GOOGLE_CLIENT_ID to the same Web client ID in the project root .env file, then restart the app.' });
    }
    if (/Token used too early|Token used too late|issued in the future/i.test(reason)) {
      console.warn('[auth/google] Token rejected: server clock is out of sync.');
      return res.status(401).json({ message: 'Google sign-in time check failed. Check that your computer date and time are correct, then try again.' });
    }
    if (/Invalid issuer/i.test(reason)) {
      console.warn('[auth/google] Token rejected: invalid issuer.');
      return res.status(401).json({ message: 'Google returned an unexpected sign-in token. Please retry with the Google button.' });
    }
    if (/fetch failed|ENOTFOUND|ECONN|ETIMEDOUT|network/i.test(reason)) {
      console.warn('[auth/google] Token verification could not reach Google.');
      return res.status(503).json({ message: 'The server could not reach Google to verify sign-in. Check the backend internet connection and retry.' });
    }
    if (/No pem found|signature/i.test(reason)) {
      console.warn('[auth/google] Token rejected: signing certificate did not match.');
      return res.status(401).json({ message: 'Google could not verify this sign-in token. Check the OAuth Web client setup and retry.' });
    }
    console.warn('[auth/google] Token verification rejected a credential.');
    return res.status(401).json({ message: 'Google could not verify this sign-in token. Check the OAuth Web client setup and retry.' });
  }

  const googleId = payload?.sub;
  const email = String(payload?.email || '').trim().toLowerCase();
  const name = String(payload?.name || email.split('@')[0] || 'Student').trim().slice(0, 80);
  if (!googleId || !email || payload.email_verified !== true) {
    return res.status(401).json({ message: 'Use a Google account with a verified email address.' });
  }

  let user = await User.findOne({ googleId }).select('+googleId');
  if (!user) {
    user = await User.findOne({ email }).select('+googleId');
    if (user) {
      const emailDomain = email.split('@')[1];
      const hostedDomain = String(payload.hd || '').toLowerCase();
      const googleControlsEmail = emailDomain === 'gmail.com' || (hostedDomain && hostedDomain === emailDomain);
      if (!googleControlsEmail) {
        return res.status(409).json({ message: 'An account with this email already exists. Sign in with its password first.' });
      }
      user.googleId = googleId;
      await user.save();
    } else {
      user = await User.create({ name, email, googleId });
    }
  }

  await StudentProfile.updateOne(
    { userId: user._id },
    { $setOnInsert: { userId: user._id } },
    { upsert: true }
  );

  res.json({
    token: tokenFor(user),
    user: { id: user._id, name: user.name, email: user.email, role: user.role }
  });
}

export async function me(req, res) {
  res.json({ user: req.user });
}
