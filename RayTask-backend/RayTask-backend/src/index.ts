import express from 'express';
import cors from 'cors';
import userRoutes from './routes/user.routes';
import taskRoutes from './routes/task.routes';
import swaggerUi from 'swagger-ui-express';
const swaggerDocument = require('../swagger.json');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/users', userRoutes);
app.use('/tasks', taskRoutes);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`RayTask backend listening on http://localhost:${PORT}`);
  console.log(`Swagger UI available at http://localhost:${PORT}/api-docs`);
});
