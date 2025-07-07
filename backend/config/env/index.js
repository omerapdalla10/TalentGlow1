import "dotenv/config"

const baseRequired = ["MONGO_URI", "JWT_SECRET"];

const productionRequired = [
  "EMAIL_HOST",
  "EMAIL_PORT",
  "EMAIL_USERNAME",
  "EMAIL_PASSWORD",
];

const validateEnvironment = () => {
  const missingBase = baseRequired.filter((varName) => !process.env[varName]);

  if (missingBase.length > 0) {
    console.error("❌ Missing required environment variables:");
    missingBase.forEach((varName) => console.error(`- ${varName}`));
    process.exit(1);
  }

  if (process.env.NODE_ENV === "production") {
    const missingProduction = productionRequired.filter(
      (varName) => !process.env[varName]
    );

    if (missingProduction.length > 0) {
      console.error("🚨 Missing production environment variables:");
      missingProduction.forEach((varName) => console.error(`- ${varName}`));
      process.exit(1);
    }

    if (process.env.JWT_SECRET === "your-secret-key") {
      console.error(
        "🛑 Security Alert: Change default JWT_SECRET in production!"
      );
      process.exit(1);
    }
  }
};

validateEnvironment();

const config = {
  env: process.env.NODE_ENV || "development",
  port: process.env.PORT || 3000,

  mongoURI: process.env.MONGO_URI,

  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "30d",

  email: {
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    username: process.env.EMAIL_USERNAME,
    password: process.env.EMAIL_PASSWORD,
  },

  fileStorage: {
    provider: process.env.FILE_STORAGE_PROVIDER || "local",
    basePath: process.env.FILE_STORAGE_BASE_PATH || "uploads/",
  },
};

export default config;
