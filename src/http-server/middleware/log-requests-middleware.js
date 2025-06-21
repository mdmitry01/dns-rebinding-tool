const { v4: uuid } = require("uuid");

exports.logRequestsMiddleware = async (ctx, next) => {
  const requestId = uuid();
  const { method, url, header, body } = ctx.request;
  console.log({ requestId, method, url, header, body });
  await next();
};
