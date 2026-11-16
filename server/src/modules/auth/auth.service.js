import crypto from 'node:crypto';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import prisma from '../../lib/prisma.js';
import redis from '../../lib/redis.js';
import { AppError } from '../../middleware/error.js';

const REMEMBER_ME_MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;

const sha256 = (value) => crypto.createHash('sha256').update(value).digest('hex');
const revokedKey = (token) => `revoked_refresh:${sha256(token)}`;
const unauthenticated = (msg = 'Please log in') => new AppError(401, 'UNAUTHENTICATED', msg);
const invalidCredentials = () => new AppError(401, 'INVALID_CREDENTIALS', 'Invalid phone or password');
const publicUser = (u) => ({ id: u.id, name: u.name, phone: u.phone, role: u.role });

const signAccess = (sub, role, rememberMe = false) =>
  jwt.sign({ sub, role, remember: !!rememberMe }, process.env.JWT_ACCESS_SECRET, {
    expiresIn: rememberMe ? (process.env.JWT_ACCESS_EXPIRY_REMEMBER || process.env.JWT_ACCESS_EXPIRY || '15m') : (process.env.JWT_ACCESS_EXPIRY || '15m'),
  });

const signRefresh = (sub, role, rememberMe = false) =>
  jwt.sign({ sub, role, remember: !!rememberMe }, process.env.JWT_REFRESH_SECRET, {
    expiresIn: rememberMe ? (process.env.JWT_REFRESH_EXPIRY_REMEMBER || process.env.JWT_REFRESH_EXPIRY || '7d') : (process.env.JWT_REFRESH_EXPIRY || '7d'),
  });

const cookieBase = {
  httpOnly: true,
  sameSite: 'strict',
  secure: process.env.NODE_ENV === 'production',
};

export function setAuthCookies(res, { access, refresh, accessMaxAgeMs, refreshMaxAgeMs }) {
  res.cookie('access_token', access, {
    ...cookieBase,
    path: '/',
    ...(accessMaxAgeMs && { maxAge: accessMaxAgeMs }),
  });

  if (refresh) {
    res.cookie('refresh_token', refresh, {
      ...cookieBase,
      path: '/api/auth',
      ...(refreshMaxAgeMs && { maxAge: refreshMaxAgeMs }),
    });
  }
}

export function clearAuthCookies(res) {
  res.clearCookie('access_token', { ...cookieBase, path: '/' });
  res.clearCookie('refresh_token', { ...cookieBase, path: '/api/auth' });
}

export async function register(req, res, next) {
  const { name, phone, password } = req.valid?.body ?? req.body;

  if (!name || !phone || !password) {
    return next(new AppError(400, 'VALIDATION_ERROR', 'Name, phone, and password are required'));
  }

  try {
    const user = await prisma.user.create({
      data: { name, phone, passwordHash: await bcrypt.hash(password, 10), wallet: { create: {} } },
    });

    const tokens = {
      access: signAccess(user.id, user.role),
      refresh: signRefresh(user.id, user.role),
    };

    setAuthCookies(res, tokens);

    return res.status(201).json({ user: publicUser(user) });
  } catch (err) {
    if (err.code === 'P2002') {
      return next(new AppError(409, 'CONFLICT', 'This phone number is already registered'));
    }
    return next(err);
  }
}

export async function login(req, res, next) {
  const { phone, password, rememberMe } = req.valid?.body ?? req.body;
  const user = await prisma.user.findUnique({ where: { phone } });

  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return next(invalidCredentials());
  }

  const tokens = {
    access: signAccess(user.id, user.role, rememberMe),
    refresh: signRefresh(user.id, user.role, rememberMe),
    accessMaxAgeMs: rememberMe ? REMEMBER_ME_MAX_AGE_MS : undefined,
    refreshMaxAgeMs: rememberMe ? REMEMBER_ME_MAX_AGE_MS : undefined,
  };

  setAuthCookies(res, tokens);

  return res.json({ user: publicUser(user) });
}

export async function refresh(req, res, next) {
  const token = req.cookies?.refresh_token;

  if (!token) {
    return next(unauthenticated('No refresh token'));
  }

  let payload;

  try {
    payload = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
  } catch {
    return next(unauthenticated('Session expired'));
  }

  if (await redis.exists(revokedKey(token))) {
    return next(unauthenticated('Session expired'));
  }

  const rememberMe = Boolean(payload.remember);
  const nextRefresh = signRefresh(payload.sub, payload.role, rememberMe);
  const accessToken = signAccess(payload.sub, payload.role, rememberMe);

  setAuthCookies(res, {
    access: accessToken,
    refresh: nextRefresh,
    accessMaxAgeMs: rememberMe ? REMEMBER_ME_MAX_AGE_MS : undefined,
    refreshMaxAgeMs: rememberMe ? REMEMBER_ME_MAX_AGE_MS : undefined,
  });

  return res.sendStatus(204);
}

export async function logout(req, res) {
  const token = req.cookies?.refresh_token;

  if (token) {
    try {
      const { exp } = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
      const ttl = exp - Math.floor(Date.now() / 1000);
      if (ttl > 0) {
        await redis.set(revokedKey(token), '1', 'EX', ttl);
      }
    } catch {
      // Ignore invalid refresh tokens during logout.
    }
  }

  clearAuthCookies(res);
  return res.sendStatus(204);
}

export async function me(req, res, next) {
  const user = await prisma.user.findUnique({ where: { id: req.user.id } });

  if (!user) {
    return next(unauthenticated());
  }

  return res.json({ user: publicUser(user) });
}