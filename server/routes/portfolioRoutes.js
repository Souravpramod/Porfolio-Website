import { Router } from 'express';
import {
  getProjects,
  getProject,
  getExperience,
  getSkills,
  getEducation,
  getCertifications,
  postContact,
} from '../controllers/portfolioController.js';
import { validateContact } from '../middleware/validateMiddleware.js';

const router = Router();

router.get('/projects', getProjects);
router.get('/projects/:idOrSlug', getProject);
router.get('/experience', getExperience);
router.get('/skills', getSkills);
router.get('/education', getEducation);
router.get('/certifications', getCertifications);
router.post('/contact', validateContact, postContact);

export default router;
