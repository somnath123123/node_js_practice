const http = require("http");
const url = require("url");

const server = http.createServer((req, res) => {
  console.log("req received", req.url);
  if (req.url === "/favicon.ico") return res.end();
  const urls = url.parse(req.url,true);
  console.log(urls);
  switch (urls.pathname) {
    case "/about":
      res.end("server called about");
      break;
    case "/contact":
        const names=urls.query.name
        console.log("name is ",names)
      res.end(`my name is ${names}`);
      break;
    default:
      res.end("server called default");
  }
});

server.listen(8000, () => console.log("server started on 8000"));
