const dns = require("native-dns");
const server = dns.createServer();
const { storage } = require("./storage");

const FALLBACK_IP_ADDRESS = "35.209.221.124";
const TTL = 0;

const errorHandler = error => console.error(error);

server.on("request", (request, response) => {
  const domainName = request.question[0].name;
  let address = FALLBACK_IP_ADDRESS;
  const dnsRecords = storage.get("dnsRecords");

  if (domainName in dnsRecords) {
    address = dnsRecords[domainName];
  }
  response.answer.push(dns.A({
    name: domainName,
    address,
    ttl: TTL,
  }));
  console.log(`dns response: name=${domainName} address=${address} ttl=${TTL}`);
  response.send();
});

server.on("error", errorHandler);
server.on("socketError", errorHandler);

exports.dnsServer = server;
