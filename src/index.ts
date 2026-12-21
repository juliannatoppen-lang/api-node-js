import express from 'express';
import { randomUUID } from 'node:crypto';

const app = express();
app.use(express.json());

interface User {
    id: string;
    name: string;
    email: string;
    phone: string;
}

const users: User[] = [];

app.get('/users', (_req, res) => {
    res.status(200).json(users);
});

app.post('/users', (_req, res) => {
    const n = users.length + 1;
    const user: User = {
        id: randomUUID(),
        name: `User ${n}`,
        email: `user${n}@tallinn-learning.ee`,
        phone: `+372-555-000${n}`,
    };
    users.push(user);
    res.status(201).json(user);
});

app.get('/users/:id', (req, res) => {
    const user = users.find((u) => u.id === req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.status(200).json(user);
});

app.delete('/users/:id', (req, res) => {
    const idx = users.findIndex((u) => u.id === req.params.id);
    if (idx === -1) return res.status(404).json({ message: 'User not found' });
    const [deleted] = users.splice(idx, 1);
    res.status(200).json(deleted);
});

app.listen(3000, () => console.log('API is running at http://localhost:3000'));
