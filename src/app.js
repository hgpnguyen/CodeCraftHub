const app = require('./config/server');
const { PORT } = require('./config/env');

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});