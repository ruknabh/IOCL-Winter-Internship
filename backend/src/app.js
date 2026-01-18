import express from 'express';
import cors from 'cors';

import categoryRoutes from './routes/category.routes.js';
import assetRoutes from './routes/asset.routes.js';
import maintenanceRoutes from './routes/maintenance.routes.js';
import assetTypeRoutes from './routes/assetType.routes.js';
import errorMiddleware from "./middlewares/error.middleware.js";
import reportRoutes from './routes/report.routes.js';
import userRoutes from './routes/user.routes.js';



const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/api/test', (req, res) => {
  res.json({ message: 'API working' });
});


app.use('/api/users', userRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/assets', assetRoutes);
app.use('/api/maintenance', maintenanceRoutes);
app.use('/api/asset-types', assetTypeRoutes);
app.use('/api/reports', reportRoutes);







app.use(errorMiddleware);

export default app;
