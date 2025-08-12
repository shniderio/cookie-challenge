const express = require('express');
const app = express();
const cookieParser = require('cookie-parser');
const port = 8080;

app.use(cookieParser());

app.get('/', (req, res) => {
    res.status(200).send('server is running. go to /login to test cookies')
})

app.get('/login', (req, res) => {
    res.cookie('name', 'poker');
    res.status(200).send('poker')
})

app.listen(port, () => console.log(`Example app listening at http://localhost:${port}`))
