const { httpServer } = require("./http-server");
const { dnsServer } = require("./dns-server");

const {
  HTTP_SERVER_PORT = 80,
  DNS_SERVER_PORT = 53
} = process.env;

// httpServer.listen({ port: HTTP_SERVER_PORT }, () => {
  // console.log("\tApp is running at http://localhost:" + HTTP_SERVER_PORT);
// });

httpServer.listen({ port: HTTP_SERVER_PORT });
dnsServer.serve(DNS_SERVER_PORT);
