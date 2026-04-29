const express = require('express');
const app = express();
app.get('/', (req, res) => res.json({message:'astro-blog running',version:'1.0.0'}));
app.listen(3000, () => console.log('astro-blog listening'));
module.exports = app;
