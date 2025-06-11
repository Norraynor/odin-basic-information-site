let http = require("http");
let url = require("url");
let fs = require("fs");

http
	.createServer(function (req, res) {
		let parsedUrl = url.parse(req.url, true);
		let filename = "./" + parsedUrl.pathname;
		if (filename === ".//") {
			filename = "./index.html"; // Default to index.html
		}
		fs.readFile(filename, function (err, data) {
			if (err) {
				if (err.code === "ENOENT") {
					// File not found, serve 404 page
					return fs.readFile("./404.html", function (err404, data404) {
						console.log("File not found");
						res.writeHead(200, { "Content-Type": "text/html" });
						res.end(data404);
					});
				} else {
					res.writeHead(500, { "Content-Type": "text/html" });
					return res.end("500 Internal Server Error\n");
				}
			} else {
				res.writeHead(200, { "Content-Type": "text/html" });
				res.write(data);
				return res.end();
			}
		});
	})
	.listen(8080);
