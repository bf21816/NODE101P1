// Import the 'http' module from Node
const http = require('http');

// Create a server object using createServer() method
// The callback function handles incoming requests (req) and outgoing responses (res)
const server = http.createServer((req, res) => {
  
  // Log each request path (e.g. / or /test) to the console
  console.log(`Request received for path: ${req.url}`);

  // res.writeHead() sets the response status code and headers
  // 200 is the HTTP status code for "OK"
  res.writeHead(200, { 'Content-Type': 'text/plain' });

  // Send the body response
  // This is the actual data sent to the browser
  res.write('Hello World');
  
  // res.end() sends the response and ends the connection
  res.end();
});

// define a port, add a listener 
// server.listen() starts the server on the specified port
const PORT = 8080;
server.listen(PORT, () => {
  // Log a message to the command line
  console.log(`Server is listening at http://localhost:${PORT}`);
});