import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    title: { type: String, required: true, trim: true },
    tagline: { type: String, required: true, trim: true, maxlength: 200 },
    category: { type: String, required: true, enum: ['ai-ml', 'full-stack', 'data'] },
    role: { type: String, trim: true },
    timeline: { type: String, trim: true },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
    stack: { type: [String], default: [] },
    image: { type: String, default: '' },
    summary: { type: String, trim: true },
    problem: { type: String, trim: true },
    solution: { type: String, trim: true },
    architecture: { type: [String], default: [] },
    features: { type: [String], default: [] },
    implementation: { type: [String], default: [] },
    results: { type: [String], default: [] },
    links: {
      github: { type: String, trim: true },
      live: { type: String, trim: true },
    },
  },
  { timestamps: true }
);

export const Project = mongoose.model('Project', projectSchema);
