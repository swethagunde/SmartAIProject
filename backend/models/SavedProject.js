import mongoose from 'mongoose';
const schema = new mongoose.Schema({ userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true }, projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true }, savedAt: { type: Date, default: Date.now } });
schema.index({ userId: 1, projectId: 1 }, { unique: true });
export default mongoose.model('SavedProject', schema);
