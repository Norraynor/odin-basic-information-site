const express = require("express");
const app = express();
const path = require("path");
const fs = require("fs");

app.get("/about", (req, res) => {
	fs.readFile("./about.html", function (err, data) {
		res.writeHead(200, { "Content-Type": "text/html" });
		res.write(data);
		return res.end();
	});
});
app.get("/contact", (req, res) => {
	fs.readFile("./contact-me.html", function (err, data) {
		res.writeHead(200, { "Content-Type": "text/html" });
		res.write(data);
		return res.end();
	});
});
app.get("/", (req, res) => {
	fs.readFile("./index.html", function (err, data) {
		res.writeHead(200, { "Content-Type": "text/html" });
		res.write(data);
		return res.end();
	});
});
app.use((req, res) => {
	res.status(404).sendFile(path.resolve("./404.html"));
});
// app.get("", (req, res) => {
// 	res.status(404);
// 	// fs.readFile("./404.html", function (err, data) {
// 	// 	console.log("File not found");
// 	// 	res.writeHead(404, { "Content-Type": "text/html" });
// 	// 	res.write(data);
// 	// 	return res.end();
// 	// });
// });

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
	console.log(`Server is running on port ${PORT}`);
});

// function getFile(err, data) {
// 	if (err) {
// 		if (err.code === "ENOENT") {
// 			// File not found, serve 404 page
// 			return fs.readFile("./404.html", function (err404, data404) {
// 				console.log("File not found");
// 				res.writeHead(200, { "Content-Type": "text/html" });
// 				res.end(data404);
// 			});
// 		} else {
// 			res.writeHead(500, { "Content-Type": "text/html" });
// 			return res.end("500 Internal Server Error\n");
// 		}
// 	} else {
// 		res.writeHead(200, { "Content-Type": "text/html" });
// 		res.write(data);
// 		return res.end();
// 	}
// }
