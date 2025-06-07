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
				fs.readFile("./404.html", function (err404, data404) {
					if (err404) {
						console.error("Error reading 404.html:", err404);
						res.writeHead(500, { "Content-Type": "text/plain" });
						return res.end("500 Internal Server Error\n");
					}
					console.log("Wrong page");
					res.writeHead(404, { "Content-Type": "text/html" });
					res.end(data404);
				});
				return res.end();
			}
			res.writeHead(200, { "Content-Type": "text/html" });
			res.write(data);
			return res.end();
		});
	})
	.listen(8080);
