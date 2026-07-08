"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const user_1 = require("../models/user");
const team_1 = require("../models/team");
const activity_1 = require("../models/activity");
const leaderboard_1 = require("../models/leaderboard");
const workout_1 = require("../models/workout");
const router = (0, express_1.Router)();
const createBaseUrl = () => {
    const codespaceName = process.env.CODESPACE_NAME;
    return codespaceName
        ? `https://${codespaceName}-8000.app.github.dev`
        : 'http://localhost:8000';
};
const buildApiResponse = (resource, data) => ({
    resource,
    count: Array.isArray(data) ? data.length : data ? 1 : 0,
    data,
    apiUrl: createBaseUrl(),
});
router.get('/users', async (_req, res) => {
    const users = await user_1.User.find({}).lean();
    res.json(buildApiResponse('users', users));
});
router.get('/teams', async (_req, res) => {
    const teams = await team_1.Team.find({}).populate('members').populate('captain').lean();
    res.json(buildApiResponse('teams', teams));
});
router.get('/activities', async (_req, res) => {
    const activities = await activity_1.Activity.find({}).populate('user').lean();
    res.json(buildApiResponse('activities', activities));
});
router.get('/leaderboard', async (_req, res) => {
    const leaderboard = await leaderboard_1.LeaderboardEntry.find({}).populate('user').lean();
    res.json(buildApiResponse('leaderboard', leaderboard));
});
router.get('/workouts', async (_req, res) => {
    const workouts = await workout_1.Workout.find({}).lean();
    res.json(buildApiResponse('workouts', workouts));
});
exports.default = router;
