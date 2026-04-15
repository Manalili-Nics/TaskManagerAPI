const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const JWT_SECRET = 'your-super-secret-key-change-this';

const users = [];
const tasks = [];

function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    
    if (!token) {
        return res.status(401).json({ error: 'Access denied. No token provided.' });
    }
    
    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ error: 'Invalid or expired token.' });
        }
        req.user = user;
        next();
    });
}

app.post('/api/register', async (req, res) => {
    const { username, password } = req.body;
    
    if (!username || !password) {
        return res.status(400).json({ error: 'Username and password are required.' });
    }
    
    if (password.length < 4) {
        return res.status(400).json({ error: 'Password must be at least 4 characters.' });
    }
    
    const existingUser = users.find(u => u.username === username);
    if (existingUser) {
        return res.status(400).json({ error: 'Username already exists.' });
    }
    
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const user = {
        id: uuidv4(),
        username,
        password: hashedPassword
    };
    users.push(user);
    
    res.status(201).json({ message: 'User registered successfully.' });
});

app.post('/api/login', async (req, res) => {
    const { username, password } = req.body;
    
    if (!username || !password) {
        return res.status(400).json({ error: 'Username and password are required.' });
    }
    
    const user = users.find(u => u.username === username);
    if (!user) {
        return res.status(401).json({ error: 'Invalid credentials.' });
    }
    
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
        return res.status(401).json({ error: 'Invalid credentials.' });
    }
    
    const token = jwt.sign(
        { id: user.id, username: user.username },
        JWT_SECRET,
        { expiresIn: '24h' }
    );
    
    res.json({ 
        message: 'Login successful!',
        token,
        username: user.username
    });
});

app.get('/api/tasks', authenticateToken, (req, res) => {
    const userTasks = tasks.filter(t => t.userId === req.user.id);
    res.json(userTasks);
});

app.get('/api/tasks/:id', authenticateToken, (req, res) => {
    const task = tasks.find(t => t.id === req.params.id && t.userId === req.user.id);
    
    if (!task) {
        return res.status(404).json({ error: 'Task not found.' });
    }
    
    res.json(task);
});

app.post('/api/tasks', authenticateToken, (req, res) => {
    const { title, description } = req.body;
    
    if (!title || title.trim() === '') {
        return res.status(400).json({ error: 'Task title is required.' });
    }
    
    const task = {
        id: uuidv4(),
        title: title.trim(),
        description: description || '',
        status: 'pending',
        createdAt: new Date().toISOString(),
        userId: req.user.id
    };
    
    tasks.push(task);
    res.status(201).json(task);
});

app.put('/api/tasks/:id', authenticateToken, (req, res) => {
    const { title, description, status } = req.body;
    const taskIndex = tasks.findIndex(t => t.id === req.params.id && t.userId === req.user.id);
    
    if (taskIndex === -1) {
        return res.status(404).json({ error: 'Task not found.' });
    }
    
    if (title !== undefined && title.trim() === '') {
        return res.status(400).json({ error: 'Task title cannot be empty.' });
    }
    
    if (status !== undefined && !['pending', 'completed'].includes(status)) {
        return res.status(400).json({ error: 'Status must be "pending" or "completed".' });
    }
    
    tasks[taskIndex] = {
        ...tasks[taskIndex],
        title: title !== undefined ? title.trim() : tasks[taskIndex].title,
        description: description !== undefined ? description : tasks[taskIndex].description,
        status: status !== undefined ? status : tasks[taskIndex].status
    };
    
    res.json(tasks[taskIndex]);
});

app.delete('/api/tasks/:id', authenticateToken, (req, res) => {
    const taskIndex = tasks.findIndex(t => t.id === req.params.id && t.userId === req.user.id);
    
    if (taskIndex === -1) {
        return res.status(404).json({ error: 'Task not found.' });
    }
    
    tasks.splice(taskIndex, 1);
    res.status(204).send();
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`API endpoints available at http://localhost:${PORT}/api/`);
});