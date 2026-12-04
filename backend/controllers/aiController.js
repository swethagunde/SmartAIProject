import Project from '../models/Project.js';
import { askAI, generateAbstract, generateModules, generateRoadmap, chat } from '../services/aiService.js';
async function projectInput(id) { const project = await Project.findById(id); if (!project) { const err = new Error('Project not found.'); err.status = 404; throw err; } return project.toObject(); }
export async function explanation(req, res) { const text = await askAI('Explain academic project matches clearly.', `Student profile: ${JSON.stringify(req.body.profile || {})}. Project: ${JSON.stringify(req.body.project || {})}. Explain the match and a learning opportunity in 2 sentences.`, 180); res.json({ explanation: text }); }
export async function abstract(req, res) { res.json({ abstract: await generateAbstract(await projectInput(req.body.projectId)) }); }
export async function modules(req, res) { res.json({ modules: await generateModules(await projectInput(req.body.projectId)) }); }
export async function roadmap(req, res) { res.json({ roadmap: await generateRoadmap(await projectInput(req.body.projectId)) }); }
export async function chatWithAI(req, res) {
  const message = String(req.body.message || '').trim();
  if (!message) return res.status(400).json({ message: 'Write a question first.' });

  const history = Array.isArray(req.body.history)
    ? req.body.history
        .filter(item => item && ['user', 'assistant'].includes(item.role) && typeof item.message === 'string')
        .slice(-10)
        .map(item => ({ role: item.role, message: item.message.slice(0, 2000) }))
    : [];
  const result = await chat(message, history);
  res.json(result);
}
