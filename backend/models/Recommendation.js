import mongoose from 'mongoose';
const schema = new mongoose.Schema({ userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true }, projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true }, matchingScore: Number, matchingSkills: [String], explanation: String }, { timestamps: true });
export default mongoose.model('Recommendation', schema);
