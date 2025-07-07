import app from './app.js';  
import config from './config/env/index.js';  
import connectDB from './config/db.js';  



process.on('uncaughtException', (err) => {
  console.log('UNCAUGHT EXCEPTION! Shutting down...');
  console.log(err.name, err.message);
  process.exit(1); 
});

connectDB();  

const PORT = config.port || 3000;

const server = app.listen(PORT, () => {  
  console.log(`Server running on port ${PORT}`); 
});  
  
  
process.on('unhandledRejection', (err) => {  
  console.log('UNHANDLED REJECTION! Shutting down...');  
  console.log(err.name, err.message);  
  server.close(() => {  
    process.exit(1);  
  });  
});
