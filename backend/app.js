const express = require('express');
const app = express();
const cors = require('cors');
const userRouter = require('./users/router');
const templateRouter = require('./templates/router');
const emailRouter = require('./email/router');
const unknowEndpoint = require('./utils/unkown-endpoints');
const error_handler = require('./utils/error-handler');
require('dotenv').config({path:'../.env'});

app.use(cors());
app.use(express.json());

app.use('/user', userRouter);
app.use('/template', templateRouter);
app.use('/email', emailRouter);

app.use('/*splat',unknowEndpoint);
app.use(error_handler);


app.listen(process.env.DB_PORT, ()=> {
            console.log(`Running in PORT : ${Number(process.env.DB_PORT)}`);
});