const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Serve static files (CSS, JS, images)
app.use(express.static('public'));

// Route for home page
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Melano Inc Hub - Soluciones IA de Alto Ticket</title>
      <link rel="stylesheet" href="styles.css">
    </head>
    <body>
      <header>
        <h1>Melano Inc</h1>
        <p>Arquitectura SaaS 24/7 para Clientes Premium</p>
      </header>
      <main>
        <section id="hero">
          <h2>Potencia tu Negocio con IA de Alto Impacto</h2>
          <p>Venta automática de productos/servicios premium. Levantamiento de capital con pitches funcionales.</p>
          <button onclick="contact()">Contactar Ahora</button>
        </section>
        <section id="services">
          <h3>Nuestras Soluciones</h3>
          <div class="service">
            <h4>Web Funnel Automatizada</h4>
            <p>Convierte leads en ventas 24/7 con funnels optimizados para alto ticket.</p>
          </div>
          <div class="service">
            <h4>SaaS IA Personalizada</h4>
            <p>Backend robusto en Python/Node.js listo para escalar.</p>
          </div>
          <div class="service">
            <h4>Integración TradingView</h4>
            <p>Bots de señales automatizadas para trading inteligente.</p>
          </div>
        </section>
      </main>
      <footer>
        <p>&copy; 2025 Melano Inc. Todos los derechos reservados.</p>
      </footer>
      <script src="script.js"></script>
    </body>
    </html>
  `);
});

app.listen(port, () => {
  console.log(`Hub corriendo en http://localhost:${port}`);
});
