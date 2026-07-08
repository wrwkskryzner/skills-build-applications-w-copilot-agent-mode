import { Schema, model } from 'mongoose';

const workoutSchema = new Schema({
  title: { type: String, required: true },
  description: String,
  difficulty: { type: String, required: true },
  duration: Number,
  targetMuscleGroup: String,
  createdAt: { type: Date, default: Date.now },
});

export const Workout = model('Workout', workoutSchema);
