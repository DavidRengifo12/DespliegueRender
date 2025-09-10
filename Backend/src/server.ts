import express from 'express';
import colors from 'colors';
import morgan from 'morgan';
import db from './config/db';
import router from './routes';
import UsuariosRouter from './routes/Usuario.Routes';
import TalleresUsers from './routes/Taller.Routes'
import InscripcionesUsers from './routes/Inscripciones.Routes'
import cors from 'cors'

async function connectDB() {
  try {
    await db.authenticate(); // Verifica la conexión a la base de datos
    console.log(colors.blue.bold('Conexión exitosa a la BD'));

    // Ejemplo de consulta utilizando Sequelize
    try {
      const [results, metadata] = await db.query('SELECT * FROM Usuarios LIMIT 3');
      console.log('Datos de ejemplo:', results);
    } catch (error) {
      console.error('Error al ejecutar la consulta:', error);
    }
  } catch (error) {
    console.error('Error al conectar a la BD:', error);
    console.log(colors.red.bold('Falló la conexión a la BD'));
  }
}

connectDB();

const app = express();

app.use(cors({
  origin: 'http://localhost:5173',  // URL de tu frontend
  credentials: true,
}));

app.use(morgan('dev'));
app.use(express.json()) //Cositas a tener en cuenta para el json en backend lo cree
app.use('/', router);
app.use('/api/usuarios', UsuariosRouter )
app.use('/api/talleres', TalleresUsers)
app.use('/api/inscripciones', InscripcionesUsers)

export default app;