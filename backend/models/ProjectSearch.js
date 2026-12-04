import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  skills: { type: [String], default: [] },
  interests: { type: [String], default: [] },
  preferredTechnologies: { type: [String], default: [] },
  preferredDifficulty: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced', 'Any'],
    default: 'Any'
  },
  preferredDomain: { type: String, default: '' }
}, { timestamps: true });

schema.index({ userId: 1, createdAt: -1 });

export default mongoose.model('ProjectSearch', schema, 'projectsearches');
