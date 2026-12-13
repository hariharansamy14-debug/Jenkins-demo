const http = require('http');
const add = (a, b) => a + b;
if (require.main === module) {
  http.createServer((req, res) => res.end('Hello from Jenkins CI/CD! 2+3=' + add(2, 3) + '\n'))
      .listen(3000, () => console.log('Listening on 3000'));
}
module.exports = { add };
