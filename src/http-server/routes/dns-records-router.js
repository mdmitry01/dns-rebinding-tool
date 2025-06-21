const Router = require("@koa/router");
const { storage } = require("../../storage");

const router = new Router();

router.put("/dns-records", ctx => {
  const { domain, ip } = ctx.request.body;
  const dnsRecords = storage.get("dnsRecords");
  dnsRecords[domain] = String(ip);
  ctx.body = "OK";
});

exports.dnsRecordsRouter = router;
