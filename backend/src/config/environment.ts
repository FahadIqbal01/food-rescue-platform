import dotenv from "dotenv";
import path from "path";

function LoadEnvironment() {
  const env = process.env.NODE_ENV || "development";
  const envFile = `.env.${env}`;
  const envPath = path.resolve(process.cwd(), envFile);

  const result = dotenv.config({ path: envPath });

  if (result.error) {
    console.warn(`⚠️  Could not load ${envFile}, falling back to .env`);
    dotenv.config();
  } else {
    console.log(`Environment loaded: ${envFile}`);
  }
}

export default LoadEnvironment;
