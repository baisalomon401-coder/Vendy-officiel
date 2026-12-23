const express = require('express');
const axios = require('axios');
const app = express();
app.use(express.json());
const VERIFY_TOKEN = "vendy123";
const TOKEN = process.env.WHATSAPP_TOKEN;
const PHONE_ID = process.env.PHONE_NUMBER_ID

app.get('/webhook', (req, res) => {
    const mode = req.query['hub.mode'];
    const token = req.query['hub.verify_token'];
    const challenge = req.query['hub.challenge'];
    if (mode === 'subscribe' && token === VERIFY_TOKEN) {
    return res.status(200).send(challenge);
    }
    return res.sendStatus(403);
    });

    app.post('/webhook', async (req, res) => {
        const msg = req.body.entry?.[0]?.changes?.[0]?.value?.messages?.[0];
        if (!msg) return res.sendStatus(200);
        const from = msg.from;
        const text = msg.text?.body || "";
        console.log('Message de', from, ':', text);
        let reply = "Salut ! C'est VENDY. Tu as dit : " + text;
        if (text.toLowerCase() === 'menu') {
        reply = "MENU VENDY : 1. Voir produits 2. Commander 3. Parler a un humain";
        }
        await axios.post('https://graph.facebook.com/v21.0/' + PHONE_ID + '/messages', {
        messaging_product: "whatsapp",
        to: from,
        text: { body: reply }
        }, { headers: { Authorization: 'Bearer ' + TOKEN } });
        return res.sendStatus(200);
        });

        app.get('/', (req, res) => res.send('VENDY Officiel est en ligne !'));
        const PORT = process.env.PORT || 3000;
        app.listen(PORT, () => console.log('VENDY sur port ' + PORT));