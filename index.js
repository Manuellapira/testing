import express from "express";
import dotenv from "dotenv";

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.status(200).json({
          message:"welcome to CS221"
    })
});

app.listen(PORT, () => {
    console.log(`server running on port ${PORT}`);
})