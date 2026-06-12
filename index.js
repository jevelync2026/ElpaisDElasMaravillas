// 1 - crear un servidor con express
import express from 'express';

const app = express();

//  2- configurar el servidor para que pueda recibir datos en formato JSON
app.use(express.json());
app.use((req, res, next) => {
    console.log(`📦 Middleware → ${req.method} ${req.url}`);
    next(); // ¡Importante! next() continúa hacia la siguiente función o ruta.
});

// 6 - Array de usuarios
const users = [
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Usagi' },
    { id: 3, name: 'Nagisa' }
];
// 3 - `/` - crea ruta de inicio que devuelve get, mensaje de bienvenida
app.get('/', (req, res) => {
    res.send('Bienvenido a la confucion °°° BOM °°°');
});

// 4 - `/user` - crea ruta de usuario que devuelve GET , muestra usuarios
app.get('/user', (req, res) => {
    res.json(users);
});

//añade usuario a la array 
app.post('/user', (req, res) => {
    const { name } = req.body;
    const newUser = { id: users.length + 1, name };
    users.push(newUser);
    res.status(201).json(newUser);
});


// 7 - iniciar el servidor en el puerto 3000
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`✅ Servidor Express corriendo en http://localhost:${PORT}`);
});


//-----------------------------------------------------------------
// express Routs
// 1 - 

//crear, leer, modifiar y eliminar usuarios (CRUD) utilizando rutas de Express.
// 


