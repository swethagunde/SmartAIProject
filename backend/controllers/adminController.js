import Project from '../models/Project.js';
import User from '../models/User.js';
import Recommendation from '../models/Recommendation.js';
export async function dashboard(req, res) { const [students, projects, recommendations, categories] = await Promise.all([User.countDocuments({ role: 'student' }), Project.countDocuments(), Recommendation.countDocuments(), Project.aggregate([{ $group: { _id: '$category', count: { $sum: 1 } } }, { $sort: { count: -1 } }])]); res.json({ students, projects, recommendations, categories }); }
export async function adminProjects(req, res) { const projects = await Project.find().sort({ createdAt: -1 }); res.json({ projects }); }
