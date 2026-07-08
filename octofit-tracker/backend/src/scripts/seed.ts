import { connectDatabase } from '../config/database';
import { User } from '../models/user';
import { Team } from '../models/team';
import { Activity } from '../models/activity';
import { LeaderboardEntry } from '../models/leaderboard';
import { Workout } from '../models/workout';

/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
  try {
    await connectDatabase();
    console.log('Connected to octofit_db');
    console.log('Seed the octofit_db database with test data');

    await Promise.all([
      User.deleteMany({}),
      Team.deleteMany({}),
      Activity.deleteMany({}),
      LeaderboardEntry.deleteMany({}),
      Workout.deleteMany({}),
    ]);

    const users = await User.insertMany([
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

    await Team.create({
      name: 'Alpha Squad',
      description: 'A high-energy training team',
      members: [users[0]._id, users[1]._id],
      captain: users[0]._id,
    });

    await Activity.insertMany([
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

    await LeaderboardEntry.insertMany([
      { user: users[0]._id, score: 1380, rank: 1 },
      { user: users[1]._id, score: 1210, rank: 2 },
      { user: users[2]._id, score: 980, rank: 3 },
    ]);

    await Workout.insertMany([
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
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
