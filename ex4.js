const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('Welcome to Node JS'));
app.listen(3000);