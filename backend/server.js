import express from "express";
import cors from "cors";
import mongoose from "mongoose";

const app = express();
const PORT = 6969;

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb+srv://loredanaastanescu_db_user:TiZl69NzQECQlUgT@probatehnica.0lsdbfe.mongodb.net/");

const userSchema = new mongoose.Schema({
  name: String,
  telefon: String,
  mail: String,
  parola: String,
});

const userModel = mongoose.model("users", userSchema);

app.post("/user-post", async (req, res) => {
  try {
    const name = req.body.name?.trim();
    const telefon = req.body.telefon?.trim();
    const mail = req.body.mail?.trim().toLowerCase();
    const parola = req.body.parola;

    if (!name || !telefon || !mail || !parola) {
      return res.status(400).json({ message: "Completează toate câmpurile" });
    }

    const existingUser = await userModel.findOne({
      $or: [{ name }, { telefon }, { mail }],
    });

    if (existingUser) {
      let conflictField = "datele introduse";
      if (existingUser.mail === mail) conflictField = "mail";
      else if (existingUser.telefon === telefon) conflictField = "număr de telefon";
      else if (existingUser.name === name) conflictField = "nume de utilizator";

      return res.status(409).json({
        message: `Există deja un cont cu acest ${conflictField}!`,
      });
    }

    const newUser = await userModel.create({
      name,
      telefon,
      mail,
      parola,
    });
    res.status(201).json({ message: "Utilizator creat", user: newUser });
  } catch (err) {
    res.status(500).json({ message: "Eroare la crearea utilizatorului" });
  }
});

app.post("/login", async (req, res) => {
  try {
    const mail = req.body.mail?.trim().toLowerCase();
    const parola = req.body.parola;

    if (!mail || !parola) {
      return res.status(400).json({ message: "Completează mail și parola" });
    }

    const user = await userModel.findOne({ mail });

    if (!user || user.parola !== parola) {
      return res.status(401).json({ message: "Mail sau parolă incorectă" });
    }

    res.status(200).json({
      message: "Autentificare reușită",
      user: {
        _id: user._id,
        name: user.name,
        telefon: user.telefon,
        mail: user.mail,
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Eroare la autentificare" });
  }
});

app.listen(PORT, () => {
  console.log("ma omor");
});
