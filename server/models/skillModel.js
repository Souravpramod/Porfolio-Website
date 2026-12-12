import mongoose from 'mongoose';

const skillGroupSchema = new mongoose.Schema(
  {
    group: { type: String, required: true, trim: true },
    order: { type: Number, default: 0 },
    skills: { type: [String], default: [] },
  },
  { timestamps: true }
);

export const SkillGroup = mongoose.model('SkillGroup', skillGroupSchema);
