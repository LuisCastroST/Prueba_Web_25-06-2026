const express = require('express');
const db = require('./src/db.js')
const path = require('path');

const app = express();

app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/usuarios', async (req, res) =>
{
    const {nombre, apellido, email, edad} = req.body;

    try
    {
        await db.query('INSERT INTO usuarios (nombre, apellido, email, edad) VALUES (?, ?, ?, ?,)', [nombre, apellido, email, edad]);
        res.json({success: true, message: 'Los datos an sido guardados'});

    } catch (error) 
    {
        res.status(500).json({success: false, message: 'Los datos no se guardaron, algo salio mal'})
    }
})

app.get('/api/usuarios/ultimo', async (req, res) =>
{
    try 
    {
        const [rows] = await db.query ('SELECT * FROM usuarios ORDER BY ID DESC LIMIT 1 ');
        res.json(rows[0] ? {success: true, data: rows[0]} : {succes: false, message: 'No hay datos'})

    } catch (error)
    {
        res.status(500).json({succes: false, message: 'Algo salio mal'})
    }
})

app.listen(3000, () => 
{
    console.log('Servidor: conexion establecida')})
