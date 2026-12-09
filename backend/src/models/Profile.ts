import mongoose, { Schema, Document } from 'mongoose';

export interface IProfile extends Document {
  userId: string;
  fullName: string;
  email: string;
  education: string;
  yearsOfExperience: number;
  currentJobRole: string;
  technicalSkills: string[];
  softSkills: string[];
  preferredJobRoles: string[];
  preferredLocations: string[];
  careerInterests: string[];
  expectedSalaryRange?: {
    min: number;
    max: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

const ProfileSchema = new Schema<IProfile>(
  {
    userId: { type: String, required: true, unique: true, index: true },
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    education: { type: String, required: true },
    yearsOfExperience: { type: Number, required: true, min: 0, max: 80 },
    currentJobRole: { type: String, required: true },
    technicalSkills: [{ type: String }],
    softSkills: [{ type: String }],
    preferredJobRoles: [{ type: String }],
    preferredLocations: [{ type: String }],
    careerInterests: [{ type: String }],
    expectedSalaryRange: {
      min: { type: Number },
      max: { type: Number },
    },
  },
  { timestamps: true }
);

export const Profile = mongoose.model<IProfile>('Profile', ProfileSchema);
