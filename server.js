const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<style>
       
        body {
            font-family: Arial, sans-serif;
            background-color: #f4f4f4;
            color: #333;
            text-align: center;
            padding: 50px;
        }
        h1 {
            color: #00ff62ff;
        }
        p {
            font-size: 1.2em;
        }   
        .container {
            background-color: #fff;
            padding: 20px;
            border-radius: 5px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            display: inline-block;
        }   
    
</style>


<body>
    <div class="container">
        <h1>Server Under Maintenance</h1>
        <p>We are currently performing scheduled maintenance. Please check back later.</p>
        <p>Thank you for your patience!</p>

    </div>    
</body>
</html>`);
});


app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});