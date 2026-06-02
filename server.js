const express = require("express");
const os = require("os");

const app = express();

let visitors = 0;

app.get("/", (req, res) => {
    visitors++;

    res.send(`
        <html>
        <head>
            <title>DevOps CI/CD Project v2</title>
            <style>
                body{
                    font-family: Arial;
                    background:#0f172a;
                    color:white;
                    text-align:center;
                    padding-top:80px;
                }

                .card{
                    width:500px;
                    margin:auto;
                    background:#1e293b;
                    padding:30px;
                    border-radius:15px;
                    box-shadow:0 0 20px rgba(0,0,0,0.5);
                }

                h1{
                    color:#38bdf8;
                }

                p{
                    font-size:20px;
                }
            </style>
        </head>

        <body>
            <div class="card">
                <h1>DevOps CI/CD Project v2</h1>

                <p><b>Timestamp:</b> ${new Date()}</p>

                <p><b>Visitor Count:</b> ${visitors}</p>

                <p><b>Container ID:</b> ${os.hostname()}</p>
            </div>
        </body>
        </html>
    `);
});

app.get("/health", (req, res) => {
    res.send("Healthy");
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});