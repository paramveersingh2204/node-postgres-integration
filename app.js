require('dotenv').config(); // This loads the variables
const express = require('express');
const app = express();
const path = require('path');

app.set('views',path.join(__dirname,'views'));
app.set('view engine','ejs');

app.use(express.static(path.join(__dirname,'static')));
app.use(express.urlencoded({extended:true}));

const mainRouter = require('./router/main');
app.use('/',mainRouter);

app.listen(3000,(error)=> {
    if(error) {
        throw error;
    }

    console.log('Express app listening on port 3000');
});