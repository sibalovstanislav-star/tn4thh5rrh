const express = require('express');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 1
app.get('/', (req, res) => {
    res.send('Hello, Express!');
});

// 2
app.get('/user/:id', (req, res) => {
    res.json({ id: req.params.id });
});

// 3
app.get('/book/:author/:title', (req, res) => {
    res.json({
        author: req.params.author,
        title: req.params.title
    });
});

// 4
app.get('/search', (req, res) => {
    res.json({
        query: req.query.q,
        limit: req.query.limit
    });
});

// 5
app.post('/echo', (req, res) => {
    res.json(req.body);
});

// 6
app.post('/form', (req, res) => {
    res.json(req.body);
});

// 7
app.route('/data')
    .get((req, res) => {
        res.json({ method: 'GET' });
    })
    .post((req, res) => {
        res.json({
            method: 'POST',
            body: req.body
        });
    });

// 8
app.get('/check/:number', (req, res) => {
    const number = parseInt(req.params.number);
    const result = number % 2 === 0 ? 'even' : 'odd';

    res.json({ result });
});

// 9
app.post('/analyze', (req, res) => {
    const { text, numbers } = req.body;
    const length = text ? text.length : 0;
    const sum = numbers ? numbers.reduce((acc, num) => acc + num, 0) : 0;
    const average = numbers && numbers.length > 0 ? sum / numbers.length : 0;

    res.json({
        length,
        sum,
        average
    });
});

// 10
app.get('/calc/:operation/:a/:b', (req, res) => {
    const { operation, a, b } = req.params;
    const numA = parseFloat(a);
    const numB = parseFloat(b);
    let result;

    switch (operation) {
        case 'add':
            result = numA + numB;
            break;
        case 'sub':
            result = numA - numB;
            break;
        case 'mul':
            result = numA * numB;
            break;
        case 'div':
            if (numB === 0) {
                return res.json({ error: 'Division by zero' });
            }
            
            result = numA / numB;
            break;
        default:
            return res.json({ error: 'Unknown operation' });
    }

    res.json({ result });
});

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});