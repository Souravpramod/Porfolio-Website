import mongoose from 'mongoose';
import { connectDB, disconnectDB } from '../config/db.js';
import { Project } from '../models/projectModel.js';
import { Experience } from '../models/experienceModel.js';
import { SkillGroup } from '../models/skillModel.js';
import { Education } from '../models/educationModel.js';
import { Certification } from '../models/certificationModel.js';

// All content below is sourced from the updated resume (souravpramod.pdf).
// Links exist only where the resume references them.

const projects = [
  {
    slug: 'water-body-mapping-depth-classification',
    title: 'Water Body Mapping & Depth Classification Platform',
    tagline:
      'Satellite imagery in, environmental insight out — a YOLOv8 segmentation pipeline with RGB-based depth classification, delivered as a full-stack Streamlit application.',
    category: 'ai-ml',
    role: 'ML Engineering · Web Deployment',
    timeline: 'Oct 2024 – Apr 2025',
    featured: true,
    order: 1,
    stack: ['YOLOv8', 'Logistic Regression', 'Streamlit', 'OpenCV', 'Google Earth Engine'],
    image: '/img/work/waterbody-segmentation.jpg',
    imageAlt:
      'YOLOv8 instance-segmentation outputs on satellite imagery: water bodies masked with high-confidence polygons across a validation batch.',
    summary:
      'A satellite-based platform that detects and segments water bodies, classifies relative depth from RGB signatures, and replays twenty years of change through Google Earth Engine — packaged as an interactive web application for climate research.',
    problem:
      'Water-resource planning and climate research depend on knowing where water bodies are and how they change over time. Manual mapping from satellite imagery is slow, inconsistent, and does not scale to historical analysis across decades of archived imagery.',
    solution:
      'An automated pipeline: YOLOv8 instance segmentation produces high-IoU water-body masks, a logistic-regression model classifies relative depth from RGB characteristics, and Google Earth Engine automates retrieval of historical geospatial datasets — all exposed through a real-time Streamlit dashboard.',
    architecture: [
      'SATELLITE DATA — Google Earth Engine retrieval (2005–2025)',
      'PREPROCESSING — OpenCV cleaning & normalisation',
      'YOLOv8 SEGMENTATION — high-IoU water-body masks',
      'DEPTH CLASSIFICATION — logistic regression on RGB features',
      'HISTORICAL ANALYSIS — 20-year geospatial trend retrieval',
      'ENVIRONMENTAL INSIGHTS — interactive Streamlit dashboard',
    ],
    features: [
      'Real-time water-body segmentation on user-supplied satellite imagery',
      'RGB-based depth classification at 97% accuracy',
      'Historical trend analysis across 2005–2025 via Earth Engine APIs',
      'Interactive environmental monitoring dashboard for climate research',
    ],
    implementation: [
      'Engineered a YOLOv8 instance-segmentation pipeline producing high-IoU masks for automated water-body extraction',
      'Developed and validated an RGB-based depth-classification model achieving 97% accuracy',
      'Automated 20-year (2005–2025) geospatial dataset retrieval using Google Earth Engine APIs',
      'Deployed a full-stack Streamlit application serving segmentation, visualisation, and depth analysis in one interface',
    ],
    results: [
      '97% depth-classification accuracy',
      'High-IoU water-body masks across validation imagery',
      '20 years of historical coverage (2005–2025)',
      'End-to-end analysis time reduced from manual mapping to near real-time',
    ],
    links: { github: 'https://github.com/Souravpramod' },
  },
  {
    slug: 'comizon-comic-store',
    title: 'Comizon — Premium Comic Book Store',
    tagline:
      'A complete MERN-stack e-commerce platform: authentication, payments, media pipelines, and admin dashboards — built the way production stores are built.',
    category: 'full-stack',
    role: 'Full-Stack Developer',
    timeline: 'Feb 2026 – May 2026',
    featured: true,
    order: 2,
    stack: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'EJS', 'Razorpay', 'Cloudinary'],
    image: '',
    imageAlt: 'Abstract terminal-and-cards visual representing the Comizon storefront architecture.',
    summary:
      'A full-stack e-commerce application for a premium comic book store — secure authentication and sessions, admin and user modules, Razorpay payments, Cloudinary media storage, and a RESTful backend for orders and inventory.',
    problem:
      'A specialty comic store needs more than a product page: it needs role-separated access, trustworthy payment handling, reliable media delivery for cover art, and operational visibility into orders and inventory — without paying for heavyweight commerce platforms.',
    solution:
      'A server-rendered commerce application on Node.js/Express with MongoDB via Mongoose: session-based auth with admin/user modules, Razorpay payment integration, Cloudinary-backed media storage, RESTful APIs for order and inventory management, and front-end dashboards that give admins data-driven operational decisions.',
    architecture: [
      'STOREFRONT / ADMIN UI — EJS server-rendered views',
      'RESTful API — Express.js routing & controllers',
      'APPLICATION SERVER — Node.js with session management',
      'DATA LAYER — MongoDB via Mongoose models',
      'INTEGRATIONS — Razorpay payments · Cloudinary media',
    ],
    features: [
      'Secure authentication and session management',
      'Admin and user modules with role-separated access',
      'Razorpay payment integration',
      'Cloudinary media storage for product imagery',
      'RESTful backend for order and inventory management',
      'Admin dashboards enabling data-driven operational decisions',
    ],
    implementation: [
      'Designed the Mongoose data layer for products, orders, and users',
      'Implemented session-based authentication with hashed credentials and role guards',
      'Integrated Razorpay checkout with server-side order verification',
      'Wired Cloudinary uploads for media storage and delivery',
      'Built admin dashboards surfacing order and inventory data',
    ],
    results: [
      'Complete commerce flow: browse → cart → payment → order history',
      'Role-separated admin and user experiences',
      'Media pipeline fully offloaded to Cloudinary',
      'Order and inventory states managed through a RESTful backend',
    ],
    links: { github: 'https://github.com/Souravpramod' },
  },
  {
    slug: 'football-position-skill-prediction',
    title: 'Football Position & Skill Prediction',
    tagline:
      'A tuned KNN classifier predicting player positions from match data — 96% accuracy on unseen test sets through disciplined feature engineering.',
    category: 'data',
    role: 'ML Engineering',
    timeline: 'Jun 2023 – Jul 2023',
    featured: false,
    order: 3,
    stack: ['Python', 'Scikit-learn', 'KNN', 'Data Preprocessing'],
    image: '',
    imageAlt: 'Abstract data-grid visual representing the player-position prediction pipeline.',
    summary:
      'An end-to-end machine-learning pipeline predicting football player positions, built on robust preprocessing and feature engineering with a hyperparameter-tuned KNN classifier.',
    problem:
      'Player position is a multi-class signal buried in noisy match statistics. Raw attributes mix role information with noise; without disciplined scaling and feature selection, classifiers overfit and generalise poorly to unseen players.',
    solution:
      'A pipeline of rigorous preprocessing and feature engineering feeding a K-Nearest Neighbours classifier, tuned and scaled systematically, reaching 96% accuracy on unseen test datasets.',
    architecture: [
      'RAW MATCH DATA — historical player datasets',
      'PREPROCESSING — cleaning, encoding, scaling',
      'FEATURE ENGINEERING — role-relevant attribute selection',
      'KNN CLASSIFIER — hyperparameter-tuned',
      'EVALUATION — held-out test validation',
    ],
    features: [
      'End-to-end pipeline from raw data to prediction',
      'Hyperparameter-tuned, scaled KNN classifier',
      '96% accuracy on unseen test datasets',
    ],
    implementation: [
      'Constructed the full preprocessing chain: cleaning, encoding, scaling',
      'Engineered position-relevant features from raw attributes',
      'Tuned KNN hyperparameters and validated on held-out data',
    ],
    results: ['96% accuracy on unseen test datasets'],
    links: { github: 'https://github.com/Souravpramod' },
  },
  {
    slug: 'smart-water-management-system',
    title: 'Smart Water Management System',
    tagline:
      'A MySQL-backed full-stack dashboard for real-time water-usage monitoring — my first complete build, from database schema to visualization.',
    category: 'full-stack',
    role: 'Full-Stack Developer',
    timeline: 'Sep 2022 – Nov 2022',
    featured: false,
    order: 4,
    stack: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    image: '',
    imageAlt: 'Abstract flow-line visual representing the water-usage monitoring dashboard.',
    summary:
      'A full-stack dashboard for real-time water-usage monitoring and visualization, backed by an optimised MySQL database.',
    problem:
      'Water consumption patterns are invisible without monitoring. Households and facilities need accurate, real-time usage tracking to support conservation decisions and operational efficiency.',
    solution:
      'A dashboard application pairing a JavaScript front end with a PHP/MySQL backend, optimising database performance for real-time usage data and presenting consumption through clear, actionable visualizations.',
    architecture: [
      'FRONTEND — HTML/CSS/JavaScript dashboards',
      'BACKEND — PHP application logic',
      'DATABASE — optimised MySQL schema',
      'DATA FLOW — real-time usage visualisation',
    ],
    features: [
      'Real-time water-usage monitoring dashboard',
      'Optimised backend database performance',
      'Data-driven operational decisions via front-end dashboards',
    ],
    implementation: [
      'Designed the MySQL schema for usage records',
      'Optimised queries for real-time dashboard reads',
      'Built front-end visualisations for consumption patterns',
    ],
    results: ['Real-time usage visualisation supporting conservation decisions'],
    links: { github: 'https://github.com/Souravpramod' },
  },
];

const experience = [
  {
    company: 'Ignitarium',
    role: 'Software Intern — AI/ML',
    location: 'Kochi, India',
    period: 'Jan 2025 – Jun 2025',
    order: 1,
    summary:
      'Delivered computer-vision solutions for industry clients Renesas and Honda Motors — production-oriented deep-learning pipelines for robotics and industrial safety.',
    highlights: [
      'Delivered computer vision solutions for industry clients Renesas and Honda Motors, translating complex data requirements into production-ready deep learning pipelines',
      'Developed and fine-tuned YOLO models (v5n, v5m, v5-tiny, v8n, v8s, v8m) for robotic pick-and-place systems and industrial safety monitoring, significantly improving object-detection stability and bounding-box precision',
      'Converted and optimised PyTorch models for ONNX runtime, reducing inference latency for real-time edge-device deployment',
      'Built MobileNetV2 classification pipelines to automate PPE detection (helmets, gloves, goggles), reducing manual inspection overhead and improving workplace compliance metrics',
      'Enhanced dataset quality through targeted augmentation, cleaning, and advanced preprocessing — directly improving mean Average Precision (mAP) and overall model reliability',
      'Collaborated cross-functionally with engineers and client stakeholders to align ML outputs with operational KPIs and deployment constraints',
    ],
    stack: ['YOLO', 'PyTorch', 'ONNX', 'MobileNetV2', 'Computer Vision'],
  },
];

const skillGroups = [
  { group: 'Programming', order: 1, skills: ['Python', 'C/C++', 'JavaScript', 'Go', 'SQL', 'Node.js', 'Express', 'React.js'] },
  { group: 'AI / ML', order: 2, skills: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'YOLO (v5/v8)', 'MobileNetV2', 'Pandas', 'NumPy'] },
  { group: 'Computer Vision', order: 3, skills: ['OpenCV', 'Object Detection', 'Instance Segmentation', 'Image Processing', 'Edge Deployment'] },
  { group: 'Web / Backend', order: 4, skills: ['React.js', 'Node.js', 'Express.js', 'REST APIs', 'HTML', 'CSS'] },
  { group: 'Databases', order: 5, skills: ['MongoDB', 'MySQL', 'BigQuery', 'BigQuery ML', 'Structured Querying', 'Data Retrieval & Reporting'] },
  { group: 'Data / Analytics', order: 6, skills: ['Statistical Analysis', 'Feature Engineering', 'Predictive Modelling', 'Big Data', 'Google Earth Engine'] },
  { group: 'Visualization', order: 7, skills: ['Matplotlib', 'Seaborn', 'Streamlit'] },
  { group: 'Deployment / Tools', order: 8, skills: ['ONNX', 'Git / GitHub', 'Linux Operations', 'API Integration', 'HTML/CSS'] },
];

const education = [
  {
    institution: 'Amrita Vishwa Vidyapeetham',
    credential: 'B.Tech in Computer Science & Engineering',
    period: '2021 – 2025',
    order: 1,
  },
  {
    institution: 'Kendriya Vidyalaya, Kanjikode',
    credential: 'Class 12 (CBSE)',
    period: '2020 – 2021',
    order: 2,
  },
  {
    institution: 'Kendriya Vidyalaya, Kanjikode',
    credential: 'Class 10 (CBSE)',
    period: '2018 – 2019',
    order: 3,
  },
];

const certifications = [
  { title: 'Python using AI Workshops', issuer: 'AI for Techies', order: 1 },
  { title: 'Learn Python for Data Science Skill Path', issuer: 'Codecademy', order: 2 },
  { title: 'Machine Learning Training Certificate', issuer: 'IBM SkillsBuild', order: 3 },
];

async function seed() {
  await connectDB();

  const drop = process.argv.includes('--fresh');
  if (drop) {
    await Promise.all([
      Project.deleteMany({}),
      Experience.deleteMany({}),
      SkillGroup.deleteMany({}),
      Education.deleteMany({}),
      Certification.deleteMany({}),
    ]);
    console.log('[seed] existing documents cleared');
  }

  await Promise.all([
    Project.bulkWrite(
      projects.map((p) => ({
        replaceOne: { filter: { slug: p.slug }, replacement: p, upsert: true },
      }))
    ),
    Experience.deleteMany({}).then(() => Experience.insertMany(experience)),
    SkillGroup.deleteMany({}).then(() => SkillGroup.insertMany(skillGroups)),
    Education.deleteMany({}).then(() => Education.insertMany(education)),
    Certification.deleteMany({}).then(() => Certification.insertMany(certifications)),
  ]);

  console.log(
    `[seed] done: ${projects.length} projects, ${experience.length} experience, ${skillGroups.length} skill groups, ${education.length} education, ${certifications.length} certifications`
  );

  await disconnectDB();
}

seed().catch((err) => {
  console.error('[seed] failed:', err.message);
  process.exit(1);
});
