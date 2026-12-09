import mongoose, { Schema, Document } from 'mongoose';

export interface ICareerAnalysis extends Document {
  userId: string;
  profileId: string;
  profileSummary: string;
  currentSkillAssessment: {
    level: string;
    score: number;
    description: string;
  };
  strengths: string[];
  areasForImprovement: string[];
  suitableCareerPaths: string[];
  suggestedJobTitles: string[];
  generatedAt: Date;
  aiGeneratedBy: string;
  disclaimer: string;
}

const CareerAnalysisSchema = new Schema<ICareerAnalysis>(
  {
    userId: { type: String, required: true, index: true },
    profileId: { type: String, required: true },
    profileSummary: { type: String, required: true },
    currentSkillAssessment: {
      level: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced', 'Expert'] },
      score: { type: Number, min: 0, max: 10 },
      description: { type: String },
    },
    strengths: [{ type: String }],
    areasForImprovement: [{ type: String }],
    suitableCareerPaths: [{ type: String }],
    suggestedJobTitles: [{ type: String }],
    generatedAt: { type: Date, default: Date.now },
    aiGeneratedBy: { type: String, default: 'OpenAI GPT-4' },
    disclaimer: { type: String, required: true },
  },
  { timestamps: true }
);

export const CareerAnalysis = mongoose.model<ICareerAnalysis>('CareerAnalysis', CareerAnalysisSchema);
