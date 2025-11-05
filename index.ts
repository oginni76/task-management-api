import express from 'express';
import dotenv from 'dotenv';
import authRouter from './src/routes/auth';
import tasksRouter from './src/routes/tasks'

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use('/api/auth', authRouter);
app.use('/api/tasks', tasksRouter)


// app.get('/', (req, res) => {
//     res.send('Hello World');
// });

app.listen(port, () => console.log('Server started')).on(
    'error', (error) => {
        console.error('Server error:', error);
    });