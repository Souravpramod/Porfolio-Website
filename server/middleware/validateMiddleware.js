import mongoose from 'mongoose';
import { ApiError } from '../utils/apiUtils.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContact(req, res, next) {
  const { name, email, message } = req.body || {};
  const details = {};

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    details.name = 'Name is required (min 2 characters).';
  }
  if (!email || !EMAIL_RE.test(String(email))) {
    details.email = 'A valid email is required.';
  }
  if (!message || typeof message !== 'string' || message.trim().length < 10) {
    details.message = 'Message is required (min 10 characters).';
  }

  if (Object.keys(details).length > 0) {
    return next(new ApiError(400, 'Validation failed', details));
  }

  req.body = {
    name: name.trim().slice(0, 100),
    email: String(email).trim().toLowerCase().slice(0, 200),
    subject: (req.body.subject || '').toString().trim().slice(0, 150),
    message: message.trim().slice(0, 4000),
  };
  next();
}

export function validateObjectId(param = 'id') {
  return (req, res, next) => {
    if (!mongoose.isValidObjectId(req.params[param])) {
      return next(new ApiError(400, `Invalid ${param}`));
    }
    next();
  };
}
