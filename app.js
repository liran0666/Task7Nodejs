//liran edelshten&meital israel
const http = require('http'); // Import Node.js core module
const url = require('url');
const fs = require('fs');
const path = require('path');

const server = http.createServer(function (req, res) {
  let pathNameFull = req.url;
  pathNameObj = url.parse(pathNameFull, true);
  pathName = pathNameObj.pathname;
  //home page
  if (pathName === '/') {
    const htmlPath = path.join(__dirname, 'templates', 'page.html');
    const fileStream = fs.createReadStream(htmlPath, 'UTF-8');
    res.writeHead(200, { 'Content-Type': 'text/html' });
    fileStream.pipe(res);
  } //about us
  else if (pathName === '/about') {
    const htmlPath = path.join(__dirname, 'templates', 'about.html');
    const fileStream = fs.createReadStream(htmlPath, 'UTF-8');
    res.writeHead(200, { 'Content-Type': 'text/html' });
    fileStream.pipe(res);
  } //contact us
  else if (pathName === '/contact') {
    const htmlPath = path.join(__dirname, 'templates', 'contact.html');
    const fileStream = fs.createReadStream(htmlPath, 'UTF-8');
    res.writeHead(200, { 'Content-Type': 'text/html' });
    fileStream.pipe(res);
  } //checks the type of format of the request
  else if (req.url.match('[.]html$')) {
    const htmlPath = path.join(__dirname, 'templates', req.url);
    const fileStream = fs.createReadStream(htmlPath, 'UTF-8');
    res.writeHead(200, { 'Content-Type': 'text/html' });
    fileStream.pipe(res);
  } else if (req.url.match('[.]css$')) {
    const cssPath = path.join(__dirname, 'templates', req.url);
    const fileStream = fs.createReadStream(cssPath, 'UTF-8');
    res.writeHead(200, { 'Content-Type': 'text/css' });
    fileStream.pipe(res);
  } else if (req.url.match('[.]jpg$')) {
    const imgPath = path.join(__dirname, 'templates', req.url);
    const fileStream = fs.createReadStream(imgPath);
    res.writeHead(200, { 'Content-Type': 'image/jpg' });
    fileStream.pipe(res);
  }
  //404
  else {
    res.writeHead(404, { 'Content-Type': 'text/html' });
    res.end('<h1>Page not found</h1>');
  }
});
server.listen(3000); //listen for any incoming requests
console.log('Node.js web server at port 3000 is running..');
