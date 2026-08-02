import mongoose from 'mongoose';

const CodingProblemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], default: 'Medium' },
    description: { type: String, required: true },
    constraints: { type: String, default: '' },
    inputFormat: { type: String, default: '' },
    outputFormat: { type: String, default: '' },
    sampleInput: { type: String, default: '' },
    sampleOutput: { type: String, default: '' },
    hiddenTestCases: [
      {
        input: String,
        output: String,
      },
    ],
    starterCode: { type: String, default: '' },
    supportedLanguages: { type: [String], default: ['Java', 'Python', 'C++', 'JavaScript'] },
    category: { type: String, default: 'Algorithms' },
  },
  { timestamps: true, collection: 'codingProblems' }
);

export default mongoose.models.CodingProblem || mongoose.model('CodingProblem', CodingProblemSchema);
