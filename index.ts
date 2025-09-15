import cron from 'node-cron';
import { populateRawScreenData } from './old/populate-raw-screen-data';

/**
 * Cron Tasks Server
 * A persistent Bun server that runs scheduled tasks
 */

console.log('🚀 Starting Cron Tasks Server...');

// Load environment variables
if (!process.env.SCRAPER_TIKR_MASTER_BYPASS_TOKEN) {
  console.error('❌ SCRAPER_TIKR_MASTER_BYPASS_TOKEN not found in environment variables');
  console.log('Please create a .env file with: SCRAPER_TIKR_MASTER_BYPASS_TOKEN=your_token_here');
  process.exit(1);
}

console.log('✅ Environment variables loaded');

// Schedule cron tasks
console.log('📅 Setting up cron schedules...');

// Run populate-raw-screen-data every hour at minute 0
// Change this schedule as needed (currently runs every hour)
cron.schedule('0 * * * *', async () => {
  console.log('\n🔄 Running scheduled task: populate-raw-screen-data');
  try {
    await populateRawScreenData();
  } catch (error) {
    console.error('💥 Scheduled task failed:', error);
  }
}, {
  timezone: "UTC"
});

// Optional: Run once at startup for testing
console.log('🧪 Running initial data population...');
populateRawScreenData()
  .then(() => {
    console.log('✅ Initial data population completed');
  })
  .catch((error) => {
    console.error('❌ Initial data population failed:', error);
  });

// Keep the server running
console.log('✅ Cron Tasks Server is running');
console.log('📋 Active schedules:');
console.log('  - populate-raw-screen-data: Every hour at minute 0 (0 * * * *)');
console.log('💡 Press Ctrl+C to stop the server');

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Gracefully shutting down cron tasks server...');
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\n🛑 Gracefully shutting down cron tasks server...');
  process.exit(0);
});