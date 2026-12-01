
const http = require('http');
const fs = require('fs');
const path = require('path');

http.createServer((req, res) => {

    // Form page
    if (req.url === '/' && req.method === 'GET') {

        fs.readFile(
            path.join(__dirname, 'html', 'from.html'),
            'utf-8',
            (err, data) => {

                if (err) {
                    res.writeHead(500, { 'Content-Type': 'text/plain' });
                    return res.end('File not found');
                }

                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(data);
            }
        );

    }

    // Form submission
    else if (req.url === '/submit' && req.method === 'POST') {

        let body = '';

        req.on('data', (chunk) => {
            body += chunk.toString();
        });

        req.on('end', () => {

            const formData = new URLSearchParams(body);

            const name = formData.get('name');
            const email = formData.get('email');
            const gender = formData.get('gender');
            const dob = formData.get('dob');

            console.log('Name:', name);
            console.log('Email:', email);
            console.log('Gender:', gender);
            console.log('DOB:', dob);

            res.writeHead(200, { 'Content-Type': 'text/html' });

            res.end(`
                <h1>Form Submitted Successfully!</h1>
                <p>Name: ${name}</p>
                <p>Email: ${email}</p>
                <p>Gender: ${gender}</p>
                <p>Date of Birth: ${dob}</p>
            `);
        });

    }

    else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Page Not Found');
    }

}).listen(1400, () => {
    console.log('Server running at http://localhost:1400');
});

// // const { from } = require('node:stream/iter')
// http.createServer((req,res)=>{
//     res.writeHead(200,{"content-type":"text/html"})
//     if(req.url==='/'){
// res.write(`
//     <form action="/submit" method='post'>
//     <input type="text" placeholder="enter your name " name='name '/>
//      <input type="text" placeholder="enter your email " name='email '/>
//      <button>submit</button>
//     </form>`)
// }
// else if (req.url==='/submit'){
//     res.write('<h1>Form submitted successfully!</h1>')
// }
// res.end()
// }).listen(1400) 