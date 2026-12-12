import { Project } from '../models/projectModel.js';
import { Experience } from '../models/experienceModel.js';
import { SkillGroup } from '../models/skillModel.js';
import { Education } from '../models/educationModel.js';
import { Certification } from '../models/certificationModel.js';
import { Message } from '../models/messageModel.js';
import { sendContactEmail } from '../services/mailService.js';
import mongoose from 'mongoose';
import { asyncHandler, ok, ApiError } from '../utils/apiUtils.js';

/** @type {import('express').RequestHandler[]} Get all projects ordered for display */
export const getProjects = asyncHandler(async (req, res) => {
  const projects = await Project.find().sort({ order: 1, featured: -1 }).lean();
  ok(res, projects);
});

/** Get a single project by slug or id */
export const getProject = asyncHandler(async (req, res) => {
  const { idOrSlug } = req.params;
  const query = mongoose.isValidObjectId(idOrSlug)
    ? { _id: idOrSlug }
    : { slug: idOrSlug.toLowerCase() };

  const project = await Project.findOne(query).lean();
  if (!project) throw new ApiError(404, 'Project not found');
  ok(res, project);
});

export const getExperience = asyncHandler(async (req, res) => {
  const items = await Experience.find().sort({ order: 1 }).lean();
  ok(res, items);
});

export const getSkills = asyncHandler(async (req, res) => {
  const groups = await SkillGroup.find().sort({ order: 1 }).lean();
  ok(res, groups);
});

export const getEducation = asyncHandler(async (req, res) => {
  const items = await Education.find().sort({ order: 1 }).lean();
  ok(res, items);
});

export const getCertifications = asyncHandler(async (req, res) => {
  const items = await Certification.find().sort({ order: 1 }).lean();
  ok(res, items);
});

/** Persist a validated contact message */
export const postContact = asyncHandler(async (req, res) => {
  const message = await Message.create(req.body);

  // Email is a bonus: if it fails, the message is still saved in Atlas
  sendContactEmail(req.body).catch((err) =>
    console.error('[mail] failed to send:', err.message)
  );

  ok(res, { id: message._id, receivedAt: message.createdAt }, 201);
});
