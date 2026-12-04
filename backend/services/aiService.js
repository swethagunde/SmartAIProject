import OpenAI from 'openai';
let rejectedApiKey = false;
function configuredApiKey() {
  const key = process.env.OPENAI_API_KEY?.trim();
  return key && !/^(your_|add_|replace_)/i.test(key) ? key : '';
}
export function aiStatus() {
  if (!configuredApiKey()) return 'missing';
  return rejectedApiKey ? 'invalid' : 'configured';
}
function client() {
  const key = configuredApiKey();
  if (!key) {
    const err = new Error('OpenAI API key is missing. Temporary demo replies are active.');
    err.status = 503;
    throw err;
  }
  return new OpenAI({ apiKey: key });
}
export async function askAI(system, prompt, maxTokens = 500) { const response = await client().chat.completions.create({ model: process.env.OPENAI_MODEL || 'gpt-4o-mini', max_tokens: maxTokens, messages: [{ role: 'system', content: system }, { role: 'user', content: prompt }] }); return response.choices[0]?.message?.content?.trim() || 'The AI did not return a response. Please try again.'; }
const focused = 'You are SmartProject AI, an assistant for college academic projects. Give safe, practical, beginner-friendly guidance. Keep the response focused on academic project development.';
function demoReply(message) {
  const question = message.toLowerCase();
  const intro = 'Demo reply (temporary mode): ';

  if (/topic|idea|choose|suggest/.test(question)) {
    return intro + 'Here are three manageable project ideas: a campus event planner, a study timetable builder, or a waste sorting guide. Pick one that matches a subject you enjoy. Tell me your course and favorite subject, and I can help narrow it down.';
  }
  if (/module|feature|component/.test(question)) {
    return intro + 'A simple project can have these parts: 1) input or sign-in screen, 2) main form, 3) save and view results, 4) edit or delete items, and 5) a help or report screen. Choose only the parts your project actually needs.';
  }
  if (/roadmap|step|plan|start/.test(question)) {
    return intro + 'Try this plan: 1) write the problem in one sentence, 2) choose three features, 3) sketch the screens, 4) build one feature at a time, 5) try it with sample data, and 6) prepare a short demo and report.';
  }
  if (/abstract|report|write.?up/.test(question)) {
    return intro + 'Use this outline for an abstract: “This project addresses [problem] for [users]. It uses [tools] to build [main features]. The project will be evaluated by [simple test or measure].” Replace each bracket with facts about your project.';
  }
  if (/technology|tech stack|tool|language|database/.test(question)) {
    return intro + 'For a small web project, keep the stack simple: React for the screens, Express for the API, and MongoDB for saved data. If your class already teaches another language or database, use that instead.';
  }
  if (/error|bug|not work|broken|debug/.test(question)) {
    return intro + 'I can help you debug. Share the exact error text, what you were trying to do, and which step failed. Remove passwords, API keys, and personal details before sharing.';
  }
  return intro + 'I can give basic project guidance. Tell me your project topic and whether you need help choosing features, picking tools, making a plan, or understanding an error.';
}
export const explainRecommendation = (profile, project) => askAI(focused, `Explain in 2-3 sentences why this project suits the student. Mention useful existing skills and one or two skills to learn. Student profile: ${JSON.stringify(profile)}. Project: ${JSON.stringify({ title: project.title, category: project.category, requiredSkills: project.requiredSkills, technologies: project.technologies })}`, 180);
export const generateAbstract = project => askAI(focused, `Write a clear academic project abstract (120-170 words) using only these facts: ${JSON.stringify(project)}`, 250);
export const generateModules = project => askAI(focused, `Suggest 5-7 implementation modules for this college project. Return a numbered list with a short description for each. Project: ${JSON.stringify(project)}`, 500);
export const generateRoadmap = project => askAI(focused, `Create a practical 6-8 step learning and implementation roadmap for this student project. Project: ${JSON.stringify(project)}`, 450);
export async function chat(message, history = []) {
  if (!configuredApiKey() || rejectedApiKey) return { reply: demoReply(message), demo: true };

  const messages = [
    { role: 'system', content: focused },
    ...history.slice(-10).map(item => ({
      role: item.role === 'assistant' ? 'assistant' : 'user',
      content: item.message
    })),
    { role: 'user', content: message }
  ];
  try {
    const response = await client().chat.completions.create({
      model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
      max_tokens: 550,
      messages
    });
    return {
      reply: response.choices[0]?.message?.content?.trim() || 'The AI did not return a response. Please try again.',
      demo: false
    };
  } catch (error) {
    if (error.status === 401 || error.code === 'invalid_api_key') {
      rejectedApiKey = true;
      return { reply: demoReply(message), demo: true };
    }
    throw error;
  }
}
