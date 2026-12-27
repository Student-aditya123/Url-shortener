const express = require('express');
const { connectToMongoDB } = require('./connection');
const myrouter = require('./routes/urlrouter');

const app = express();
const port = 8000;

connectToMongoDB('mongodb+srv://adityasingh606104_db_user:oNI75emj7x4D3kPq@learning.wrwdavg.mongodb.net/url_shorthand')
.then(() => console.log('mongodb connected👍'));

app.use(express.json());
app.use('/url', myrouter);
app.listen(8000, ()=>console.log(`server started 🚀, ${port}`));