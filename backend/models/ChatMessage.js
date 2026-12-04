import mongoose from 'mongoose';
const schema = new mongoose.Schema({ userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true }, role: { type: String, enum: ['user', 'assistant'], required: true }, message: { type: String, required: true, maxlength: 4000 } }, { timestamps: true });
export default mongoose.model('ChatMessage', schema);
