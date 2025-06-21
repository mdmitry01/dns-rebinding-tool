const Router = require("@koa/router");
const { storage } = require("../../storage");

const router = new Router();

router.get("/rebind.html", async (ctx, next) => {
  storage.set("isTriggered", true);
  console.log("triggered");
  await next();
});

exports.triggerMiddleware = router.routes();
