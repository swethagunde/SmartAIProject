import Project from '../models/Project.js';
import ProjectSearch from '../models/ProjectSearch.js';
import StudentProfile from '../models/StudentProfile.js';
import Recommendation from '../models/Recommendation.js';
import { rankProjects } from '../services/recommendationService.js';
import { explainRecommendation } from '../services/aiService.js';

const listFields = ['skills', 'interests', 'preferredTechnologies'];
const validDifficulties = ['Beginner', 'Intermediate', 'Advanced', 'Any'];

function badRequest(message) {
  const error = new Error(message);
  error.status = 400;
  return error;
}

function preferenceUpdates(body = {}) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw badRequest('Project preferences must be sent as an object.');
  }

  const updates = {};

  for (const field of listFields) {
    if (body[field] === undefined) continue;
    if (!Array.isArray(body[field]) || body[field].some(value => typeof value !== 'string')) {
      throw badRequest(`${field} must be a list of text values.`);
    }
    updates[field] = [...new Set(body[field].map(value => value.trim()).filter(Boolean))]
      .slice(0, 50)
      .map(value => value.slice(0, 100));
  }

  if (body.preferredDifficulty !== undefined) {
    if (!validDifficulties.includes(body.preferredDifficulty)) {
      throw badRequest('Choose a valid project difficulty.');
    }
    updates.preferredDifficulty = body.preferredDifficulty;
  }

  if (body.preferredDomain !== undefined) {
    if (typeof body.preferredDomain !== 'string') {
      throw badRequest('Project topic must be text.');
    }
    updates.preferredDomain = body.preferredDomain.trim().slice(0, 120);
  }

  return updates;
}

export async function recommend(req, res) {
  const updates = preferenceUpdates(req.body);
  const stored = await StudentProfile.findOne({ userId: req.user._id });
  let savedProfile = stored;

  if (stored && Object.keys(updates).length) {
    savedProfile = await StudentProfile.findOneAndUpdate(
      { userId: req.user._id },
      { $set: updates },
      { new: true, runValidators: true }
    );
  } else if (!stored) {
    savedProfile = await StudentProfile.create({ userId: req.user._id, ...updates });
  }

  const profile = savedProfile?.toObject() || {};
  const searchRecord = await ProjectSearch.create({
    userId: req.user._id,
    skills: profile.skills || [],
    interests: profile.interests || [],
    preferredTechnologies: profile.preferredTechnologies || [],
    preferredDifficulty: profile.preferredDifficulty || 'Any',
    preferredDomain: profile.preferredDomain || ''
  });

  const projects = await Project.find({});
  const ranked = rankProjects(projects, profile, 5);
  const recommendations = await Promise.all(ranked.map(async item => {
    let explanation;
    try {
      explanation = await explainRecommendation(profile, item.project);
    } catch {
      explanation = `This project scored ${item.score}% based on your profile. It relates to ${item.project.category} and uses ${item.project.technologies.slice(0, 3).join(', ')}. Add an OpenAI API key to enable a personalized explanation.`;
    }

    const record = await Recommendation.create({
      userId: req.user._id,
      projectId: item.project._id,
      matchingScore: item.score,
      matchingSkills: item.matchingSkills,
      explanation
    });
    return { ...record.toObject(), project: item.project };
  }));

  res.json({ recommendations, profile, searchId: searchRecord._id });
}

export async function history(req, res) { const recommendations = await Recommendation.find({ userId: req.user._id }).populate('projectId').sort({ createdAt: -1 }).limit(30); res.json({ recommendations }); }
