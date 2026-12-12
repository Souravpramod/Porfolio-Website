import mongoose from 'mongoose';

const experienceSchema = new mongoose.Schema(
  {
    company: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    location: { type: String, trim: true },
    period: { type: String, required: true, trim: true },
    order: { type: Number, default: 0 },
    summary: { type: String, trim: true },
    highlights: { type: [String], default: [] },
    stack: { type: [String], default: [] },
  },
  { timestamps: true }
);

export const Experience = mongoose.model('Experience', experienceSchema);
