const Koa = require("koa");
const koaStatic = require("koa-static");
const bodyParser = require("koa-bodyparser");
const cors = require("@koa/cors");
const { triggerMiddleware } = require("./middleware/trigger-middleware");
const { PUBLIC_DIR_PATH } = require("./constants");
const { logRequestsMiddleware } = require("./middleware/log-requests-middleware");
const { skipDnsFlushingRequestsMiddleware } = require("./middleware/skip-dns-flushing-requests-middleware");
const { errorHandlerMiddleware } = require("./middleware/error-handler-middleware");
const { adminRouter } = require("./routes/admin-router");
const { dnsRecordsRouter } = require("./routes/dns-records-router");
const { logsRouter } = require("./routes/logs-router");

const app = new Koa();

app
  .use(errorHandlerMiddleware)
  .use(cors({
    origin: ctx => ctx.headers.origin,
    credentials: true,
    allowMethods: ["GET", "POST", "DELETE", "PUT"],
    allowHeaders: ["content-type", "authorization", "accept", "cookie", "origin"],
  }))
  .use(skipDnsFlushingRequestsMiddleware)
  .use(bodyParser({ enableTypes: ["json", "form", "text", "xml"] }))
  .use(logRequestsMiddleware)
  .use(adminRouter.routes())
  .use(adminRouter.allowedMethods())
  .use(dnsRecordsRouter.routes())
  .use(dnsRecordsRouter.allowedMethods())
  .use(logsRouter.routes())
  .use(logsRouter.allowedMethods())
  .use(triggerMiddleware)
  .use(koaStatic(PUBLIC_DIR_PATH));

exports.httpServer = app;
