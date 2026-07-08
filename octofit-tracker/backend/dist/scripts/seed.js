"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const database_1 = require("../config/database");
const user_1 = require("../models/user");
const team_1 = require("../models/team");
const activity_1 = require("../models/activity");
const leaderboard_1 = require("../models/leaderboard");
const workout_1 = require("../models/workout");
/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
    try {
        await (0, database_1.connectDatabase)();
        console.log('Connected to octofit_db');
        console.log('Seed the octofit_db database with test data');
        await Promise.all([
            user_1.User.deleteMany({}),
            team_1.Team.deleteMany({}),
            activity_1.Activity.deleteMany({}),
            leaderboard_1.LeaderboardEntry.deleteMany({}),
            workout_1.Workout.deleteMany({}),
        ]);
        const users = await user_1.User.insertMany([
            {
                name: 'Ada Lovelace',
                email: 'ada@example.com',
                username: 'ada',
                password: 'securepassword',
                age: 36,
                fitnessLevel: 'Intermediate',
            },
            {
                name: 'Grace Hopper',
                email: 'grace@example.com',
                username: 'grace',
                password: 'password123',
                age: 42,
                fitnessLevel: 'Advanced',
            },
            {
                name: 'Linus Torvalds',
                email: 'linus@example.com',
                username: 'linus',
                password: 'opensource',
                age: 55,
                fitnessLevel: 'Beginner',
            },
        ]);
        await team_1.Team.create({
            name: 'Alpha Squad',
            description: 'A high-energy training team',
            members: [users[0]._id, users[1]._id],
            captain: users[0]._id,
        });
        await activity_1.Activity.insertMany([
            {
                user: users[0]._id,
                type: 'Run',
                duration: 30,
                distance: 5.2,
                calories: 320,
            },
            {
                user: users[1]._id,
                type: 'Cycle',
                duration: 45,
                distance: 12,
                calories: 410,
            },
            {
                user: users[2]._id,
                type: 'Yoga',
                duration: 25,
                calories: 180,
            },
        ]);
        await leaderboard_1.LeaderboardEntry.insertMany([
            { user: users[0]._id, score: 1380, rank: 1 },
            { user: users[1]._id, score: 1210, rank: 2 },
            { user: users[2]._id, score: 980, rank: 3 },
        ]);
        await workout_1.Workout.insertMany([
            {
                title: 'HIIT Cardio',
                description: 'Fast-paced intervals for endurance',
                difficulty: 'Intermediate',
                duration: 25,
                targetMuscleGroup: 'Full Body',
            },
            {
                title: 'Strength Builder',
                description: 'Compound movements for strength',
                difficulty: 'Beginner',
                duration: 35,
                targetMuscleGroup: 'Upper Body',
            },
        ]);
        console.log('Database seeding complete');
        console.log(`Created ${users.length} users, one team, activities, leaderboard entries, and workouts.`);
    }
    catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}
seedDatabase();
