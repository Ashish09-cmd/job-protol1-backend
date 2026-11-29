import app from "./app.js";
import { env } from "./config/env.js";
import { sequelize } from "./config/db.js";

async function start() {
  await sequelize.authenticate();
  console.log("Database connected");

  const server = app.listen(env.PORT, () =>
    console.log(`API running on http://localhost:${env.PORT}`),
  );

  const shutdown = async () => {
    server.close();
    await sequelize.close();
    process.exit(0);
  };
  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

start().catch((err) => {
  console.error("Failed to start:", err);
  process.exit(1);
});
