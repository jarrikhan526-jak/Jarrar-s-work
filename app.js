const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

const creatorRoutes = require('./routes/creatorRoutes');
const investorRoutes = require('./routes/investorRoutes');
const visitorRoutes = require('./routes/visitorRoutes');

app.use('/creator', creatorRoutes);
app.use('/investor', investorRoutes);
app.use('/visitor', visitorRoutes);

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));