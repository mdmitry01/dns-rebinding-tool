exports.errorHandlerMiddleware = async (ctx, next) => {
  try {
    await next();
  } catch (err) {
    if (err.status === 401) {
      ctx.status = 401;
      ctx.set("WWW-Authenticate", "Basic");
      ctx.body = "You have no access here";
    } else {
      throw err;
    }
  }
};
