import express from 'express';
import cors from 'cors';
import { authRouter } from './routes/auth.routes';
import { errorHandler } from './middlewares/error-handler';

export const app = express();

app.use(cors());
app.use(express.json());

app.use('/auth', authRouter);

// COURS: Dans Express, les middlewares et routes s'exécutent strictement dans l'ordre où ils sont déclarés avec app.use().
// Le middleware d'erreur doit être placé tout en bas pour intercepter les erreurs lancées par les routes situées au-dessus de lui.
app.use(errorHandler);
