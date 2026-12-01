
const querystring = require('querystring');

function userData(req, res) {

    let databody = [];

    req.on('data', (chunk) => {
        databody.push(chunk);
    });

    req.on('end', () => {

        const parsedData = Buffer.concat(databody).toString();

        const actualData = querystring.parse(parsedData);

        res.writeHead(200, {
            'Content-Type': 'text/html'
        });

        res.end(`
            <h1>Hello Data</h1>

            <h3>Name: ${actualData.name || ''}</h3>
            <h3>Email: ${actualData.email || ''}</h3>
            <h3>Age: ${actualData.age || ''}</h3>
        `);
    });
}

module.exports = userData;
