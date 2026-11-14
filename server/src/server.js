import app from './app.js';

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`FuelNet API server \x1b[32mrunning\x1b[0m on http://localhost:${port}`));
