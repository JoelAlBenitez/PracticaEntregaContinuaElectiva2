stylesheet.rel = 'stylesheet';
stylesheet.href = 'style.css';

document.head.appendChild(stylesheet);

const http = require("http");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8"
    });

    res.end(`
        <div class="container">
            <h1>Hola Mundo!</h1>
            <p>Mi primera aplicacion desplegada con Docker y CI/CD.</p>
            <span>Mi nombre es: <strong>${process.env.NAME || "Joel Benitez"}</strong></span>
        </div>
    `);
});

server.listen(PORT, "0.0.0.0", () => {
    console.log(`Servidor ejecutandose en el puerto ${PORT}`);
});