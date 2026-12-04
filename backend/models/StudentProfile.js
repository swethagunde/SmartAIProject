import mongoose from 'mongoose';
const schema = new mongoose.Schema({ userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true }, course: { type: String, default: '' }, academicYear: { type: String, default: '' }, skills: [String], programmingLanguages: [String], interests: [String], preferredTechnologies: [String], preferredDifficulty: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced', 'Any'], default: 'Any' }, preferredDomain: { type: String, default: '' } }, { timestamps: true });
export default mongoose.model('StudentProfile', schema);
