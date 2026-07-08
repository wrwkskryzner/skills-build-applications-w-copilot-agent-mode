import { Router } from 'express';
import { User } from '../models/user';
import { Team } from '../models/team';
import { Activity } from '../models/activity';
import { LeaderboardEntry } from '../models/leaderboard';
import { Workout } from '../models/workout';

const router = Router();

const createBaseUrl = () => {
  const codespaceName = process.env.CODESPACE_NAME;
  return codespaceName
    ? `https://${codespaceName}-8000.app.github.dev`
    : 'http://localhost:8000';
};

const buildApiResponse = (resource: string, data: unknown) => ({
  resource,
  count: Array.isArray(data) ? data.length : data ? 1 : 0,
  data,
  apiUrl: createBaseUrl(),
});

router.get('/users', async (_req, res) => {
  const users = await User.find({}).lean();
  res.json(buildApiResponse('users', users));
});

router.get('/teams', async (_req, res) => {
  const teams = await Team.find({}).populate('members').populate('captain').lean();
  res.json(buildApiResponse('teams', teams));
});

router.get('/activities', async (_req, res) => {
  const activities = await Activity.find({}).populate('user').lean();
  res.json(buildApiResponse('activities', activities));
});

router.get('/leaderboard', async (_req, res) => {
  const leaderboard = await LeaderboardEntry.find({}).populate('user').lean();
  res.json(buildApiResponse('leaderboard', leaderboard));
});

router.get('/workouts', async (_req, res) => {
  const workouts = await Workout.find({}).lean();
  res.json(buildApiResponse('workouts', workouts));
});

export default router;
