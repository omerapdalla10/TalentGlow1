import mongoose from 'mongoose';
import JobPost from './models/jobpost.js';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config({ path: './config/env/index.js' });

const updateExistingJobs = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Find all jobs that don't have employmentType field
    const jobsWithoutEmploymentType = await JobPost.find({
      employmentType: { $exists: false }
    });

    console.log(`Found ${jobsWithoutEmploymentType.length} jobs without employmentType field`);

    if (jobsWithoutEmploymentType.length > 0) {
      // Update all jobs to have 'Full-time' as default employmentType
      const result = await JobPost.updateMany(
        { employmentType: { $exists: false } },
        { $set: { employmentType: 'Full-time' } }
      );

      console.log(`Updated ${result.modifiedCount} jobs with default employmentType`);
    }

    // Verify the update
    const allJobs = await JobPost.find({});
    console.log(`Total jobs in database: ${allJobs.length}`);
    
    const jobsWithEmploymentType = await JobPost.find({
      employmentType: { $exists: true }
    });
    console.log(`Jobs with employmentType field: ${jobsWithEmploymentType.length}`);

    console.log('Update completed successfully');
  } catch (error) {
    console.error('Error updating jobs:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
};

// Run the update
updateExistingJobs(); 