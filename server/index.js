const express = require('express'); 
const cors = require('cors');       
require('dotenv').config();         

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors()); 
app.use(express.json()); 

// Default Verification Route
app.get('/api/status', (req, res) => {
    res.json({ 
        status: "Online",
        owner: "Atharv Chaudhary",
        message: "Backend server running perfectly for fullstack portfolio layout!" 
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});