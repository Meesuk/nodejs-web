const http = require('http')
const path = require('path')
const fs = require('fs')
const url = require('url')

function getPage(page) {
    return fs.readFileSync(path.join(__dirname, 'templates', page), 'utf-8')
}

function handlePage(req, res) {
    const {pathname, query} = url.parse(req.url, true)

    switch (pathname) {
        case '/':
            res.writeHead(200, {'content-type': 'text/html'})
            res.end(getPage('index.html'))
            break;
        case '/product/':
            if (query.id !== undefined) {
                res.writeHead(200, {'content-type': 'text/html'})
                res.end(getPage(`product${query.id}.html`))
            } else {
                res.writeHead(404)
                res.end('<h1>Page Not Found</h1>')
            }
            break;
        default:
            res.writeHead(404)
            break;
    }
    
}

function handleAPIs(req, res) {
    const {pathname} = url.parse(req.url, true)
    let data

    switch (pathname) {
        case '/apis/products':
            data = [
                {name: 'กระเป๋า', price: 500, desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt reprehenderit ea iure, rerum debitis ab voluptate delectus doloribus'},
                {name: 'หมวก', price: 2500, desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt reprehenderit ea iure, rerum debitis ab voluptate delectus doloribus'},
                {name: 'รองเท้า', price: 400, desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt reprehenderit ea iure, rerum debitis ab voluptate delectus doloribus'}
            ]
            break
    }

    if (data) {
        res.writeHead(200, {'Content-Type': 'application/json'})
        res.write(JSON.stringify(data))
    } else {
        res.writeHead(404)
    }

    res.end()
}

http.createServer((req, res) => {
    if (req.url.startsWith('/apis/')) {
        handleAPIs(req, res)
    } else {
        handlePage(req, res)
    }
})
.listen(3000, () => {
    console.log('Server is running on http://localhost:3000')
})