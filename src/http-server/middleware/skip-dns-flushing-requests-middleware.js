exports.skipDnsFlushingRequestsMiddleware = async (ctx, next) => {
  const { host } = ctx.request.header;
  if (/^a---\d+\..*/.test(host)) {
    console.log("skip dns flushing requests");
    ctx.body = "OK";
    return;
  }
  await next();
};
