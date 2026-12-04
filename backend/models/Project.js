import mongoose from 'mongoose';
const schema = new mongoose.Schema({ title: { type: String, required: true, trim: true, maxlength: 140 }, description: { type: String, required: true }, abstract: { type: String, default: '' }, objectives: [String], category: { type: String, required: true, index: true }, difficulty: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], required: true, index: true }, technologies: [String], requiredSkills: [String], modules: [String], estimatedDuration: { type: String, default: '8 weeks' }, expectedOutcomes: [String], learningRoadmap: [String] }, { timestamps: true });
schema.index({ title: 'text', description: 'text', category: 'text' });
export default mongoose.model('Project', schema);
