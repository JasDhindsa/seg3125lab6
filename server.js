const app = require('./app');
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`Survey View: http://localhost:${PORT}/survey.html`);
    console.log(`Analyst View: http://localhost:${PORT}/analyst.html`);
});
