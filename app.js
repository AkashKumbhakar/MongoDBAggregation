const express = require('express')
const DatabaseConnection = require('./app/config/dbcon');

const app = express();
DatabaseConnection();
app.use(express.json());

const ApiRoute = require('./app/routes/ApiRoute');
app.use('/api',ApiRoute)
const lookupRoute = require('./app/routes/lookupRoute')
app.use('/api',lookupRoute)
const groupRoute = require('./app/routes/groupRoute')
app.use('/api',groupRoute)
const combinedRoute = require('./app/routes/combinedRoute')
app.use('/api',combinedRoute)

const port = 4004;
app.listen(port,()=>{
    console.log("Server is running on port ",port);
    
})