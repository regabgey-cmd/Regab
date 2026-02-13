const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const founder = {
  id: -1,
  name: "Founder",
  avatar: "https://i.pravatar.cc/150?img=3",
  profileStats: {}
};

app.get('/', (req, res) => {
  res.send("Server running 🚀");
});

app.get('/founder', (req, res) => {
  res.json(founder);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server started");
});
