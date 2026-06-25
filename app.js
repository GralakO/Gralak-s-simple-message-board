const express = require('express');
const app = express();
const port = 3000;

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

const message = [
    {
        text: "Hey pal!",
        user: "Amigo",
        added: new Date().toLocaleString()
    },
    {
        text: "Whats up!?",
        user: "Buddy",
        added: new Date().toLocaleString()
    }
];

app.get('/', (req, res) => {
    res.render('index', { title: "Mini Message Board", message: message }); 
});

app.get('/new', (req, res) => {
    res.render('form', { title: "New Message" });
});

app.post('/new', (req, res) => {
    message.push({
        text: req.body.messageText, 
        user: req.body.authorName,
        added: new Date().toLocaleString()
    });
    
    res.redirect('/'); 
});

app.get('/message/:id', (req, res) => {
    const messageId = req.params.id;
    const singleMessage = message[messageId];

    if (singleMessage) {
        res.render('message', { title: "Message Details", message: singleMessage });
    } else {
        res.status(404).send('Message not found!');
    }
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});