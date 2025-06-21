const Router = require("@koa/router");
const basicAuthMiddleware = require("koa-basic-auth");
const fs = require("fs");
const { storage } = require("../../storage");
const { ADMIN_LOGIN, ADMIN_PASSWORD, LOG_FILE_PATH } = require("../constants");

const router = new Router({ prefix: "/admin" });

router
  .all("(.*)", basicAuthMiddleware({ name: ADMIN_LOGIN, pass: ADMIN_PASSWORD }))
  .get("/logs", async ctx => {
    ctx.body = fs.createReadStream(LOG_FILE_PATH);
    ctx.set("Content-disposition", "attachment; filename=logs.txt");
    ctx.set("Content-type", "text/plain");
  })
  .post("/reset", ctx => {
    storage.set("isTriggered", false);
    storage.set("dnsRecords", {});
    ctx.body = "OK";
  })
  .get("/status", ctx => {
    ctx.body = {
      isTriggered: storage.get("isTriggered"),
      dnsRecords: storage.get("dnsRecords")
    };
  });

exports.adminRouter = router;
