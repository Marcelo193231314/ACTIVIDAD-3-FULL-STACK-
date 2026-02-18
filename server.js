const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs').promises;
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = 3000;
const SECRET_KEY = 'mi_secreto_super_seguro'; 

app.use(bodyParser.json());


const leerArchivo = async (archivo) => {
    try {
        const data = await fs.readFile(archivo, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        return []; 
    }
};

const escribirArchivo = async (archivo, datos) => {
    await fs.writeFile(archivo, JSON.stringify(datos, null, 2));
};




app.post('/register', async (req, res, next) => {
    try {
        const usuarios = await leerArchivo('usuarios.json');
        const { username, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 8);
        usuarios.push({ username, password: hashedPassword });
        await escribirArchivo('usuarios.json', usuarios);
        res.status(201).send('Usuario registrado');
    } catch (e) { next(e); }
});


app.post('/login', async (req, res, next) => {
    try {
        const usuarios = await leerArchivo('usuarios.json');
        const { username, password } = req.body;
        const user = usuarios.find(u => u.username === username);
        
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).send('Credenciales incorrectas');
        }
        
        const token = jwt.sign({ username: user.username }, SECRET_KEY, { expiresIn: '1h' });
        res.json({ token });
    } catch (e) { next(e); }
});


const verificarToken = (req, res, next) => {
    const token = req.headers['authorization'];
    if (!token) return res.status(401).send('Acceso denegado');

    jwt.verify(token, SECRET_KEY, (err, user) => {
        if (err) return res.status(403).send('Token inválido');
        req.user = user;
        next();
    });
};




app.get('/productos', verificarToken, async (req, res, next) => {
    try {
        const productos = await leerArchivo('productos.json');
        res.json(productos);
    } catch (e) { next(e); }
});


app.post('/productos', verificarToken, async (req, res, next) => {
    try {
        const productos = await leerArchivo('productos.json');
        const nuevoProducto = { id: Date.now(), ...req.body }; 
        productos.push(nuevoProducto);
        await escribirArchivo('productos.json', productos);
        res.status(201).send('Producto creado');
    } catch (e) { next(e); }
});


app.put('/productos/:id', verificarToken, async (req, res, next) => {
    try {
        let productos = await leerArchivo('productos.json');
        const id = parseInt(req.params.id);
        const index = productos.findIndex(p => p.id === id);

        if (index !== -1) {
            productos[index] = { ...productos[index], ...req.body };
            await escribirArchivo('productos.json', productos);
            res.send('Producto actualizado');
        } else {
            res.status(404).send('Producto no encontrado');
        }
    } catch (e) { next(e); }
});


app.delete('/productos/:id', verificarToken, async (req, res, next) => {
    try {
        let productos = await leerArchivo('productos.json');
        const id = parseInt(req.params.id);
        const productosFiltrados = productos.filter(p => p.id !== id);

        if (productos.length !== productosFiltrados.length) {
            await escribirArchivo('productos.json', productosFiltrados);
            res.send('Producto eliminado');
        } else {
            res.status(404).send('Producto no encontrado');
        }
    } catch (e) { next(e); }
});


app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Error interno del servidor');
});


app.listen(PORT, () => {
    console.log(`Servidor de Productos corriendo en puerto ${PORT}`);
});