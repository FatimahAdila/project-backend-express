import express from "express";

const app = express();

app.get("apasioh", (req, res) =>
{
    res.send("selamat datang di sistem saya....");
});

app.listen(5001, () => console.log("server running on http://localhost:5001"));