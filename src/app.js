const express = require('express');
const { randomUUID } = require('crypto');

const app = express();
app.use(express.json());

let tasks = [];

// Crear tarea
app.post('/api/tasks', (req, res) => {
  const { titulo, descripcion } = req.body;
  if (!titulo) return res.status(400).json({ error: 'El título es obligatorio' });

  const newTask = {
    id: randomUUID(),
    titulo,
    descripcion: descripcion || '',
    estado: 'pendiente',
    fechaCreacion: new Date().toISOString()
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// Obtener todas
app.get('/api/tasks', (req, res) => res.json(tasks));

// Obtener por ID
app.get('/api/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === req.params.id);
  if (!task) return res.status(404).json({ error: 'Tarea no encontrada' });
  res.json(task);
});

// Actualizar tarea
app.put('/api/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === req.params.id);
  if (!task) return res.status(404).json({ error: 'Tarea no encontrada' });

  task.titulo = req.body.titulo || task.titulo;
  task.descripcion = req.body.descripcion || task.descripcion;
  res.json(task);
});

// Cambiar estado
app.patch('/api/tasks/:id/status', (req, res) => {
  const task = tasks.find(t => t.id === req.params.id);
  if (!task) return res.status(404).json({ error: 'Tarea no encontrada' });

  const { estado } = req.body;
  if (!['pendiente', 'en_progreso', 'completada'].includes(estado)) {
    return res.status(400).json({ error: 'Estado inválido' });
  }
  task.estado = estado;
  res.json(task);
});

// Eliminar
app.delete('/api/tasks/:id', (req, res) => {
  const index = tasks.findIndex(t => t.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Tarea no encontrada' });

  tasks.splice(index, 1);
  res.status(204).send();
});

// Función para reiniciar BD en pruebas
app.resetTasks = () => { tasks = []; };

module.exports = app;