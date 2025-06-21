const Router = require("@koa/router");
const fs = require("fs").promises;
const { LOG_FILE_PATH } = require("../constants");

const router = new Router();

router.post("/logs", async ctx => {
  const logEntry = JSON.stringify({
    date: new Date(),
    ...ctx.request.body
  }) + "\n";
  await fs.appendFile(LOG_FILE_PATH, logEntry);
});

exports.logsRouter = router;
