import LoadEnvironment from "./config/environment";
// Load environment variable first before anything else
LoadEnvironment();

import app from "./app";

const PORT: number = Number(process.env.PORT) || 3000;
const APP_NAME = process.env.APP_NAME || "Food Rescue Platform";

app.listen(PORT, () => {
  console.log(`---------------------------------------------`);
  console.log(`${APP_NAME}`);
  console.log(`Environment : ${process.env.NODE_ENV}`);
  console.log(`Port        : ${PORT}`);
  console.log(`Health      : http://127.0.0.1:${PORT}/health`);
  console.log(`---------------------------------------------`);
});
