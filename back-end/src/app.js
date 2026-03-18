import express, { json } from 'express'
import recipeRoutes from './routes/recipe'
import userRoutes from './routes/user'
import cors from 'cors'

var app = express();

app.use(json());
app.use(cors());
app.use(recipeRoutes);
app.use(userRoutes);

app.listen(4545, () => {
    console.log("Server ON");
});