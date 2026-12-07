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
  subscribers: { type: Number, default: 0 },
  avatar: { type: String, default: "" },
});

const userModel = mongoose.model("users", userSchema);

app.post("/user-post", async (req, res) => {
  try {
    const name = req.body.name?.trim();
    const telefon = req.body.telefon?.trim();
    const mail = req.body.mail?.trim().toLowerCase();
    const parola = req.body.parola;

    if (!name || !telefon || !mail || !parola) {
      return res.status(400).json({ message: "Completeaza toate campurile" });
    }

    const existingUser = await userModel.findOne({
      $or: [{ name }, { telefon }, { mail }],
    });

    if (existingUser) {
      let conflictField = "datele introduse";
      if (existingUser.mail === mail) conflictField = "mail";
      else if (existingUser.telefon === telefon) conflictField = "numar de telefon";
      else if (existingUser.name === name) conflictField = "nume de utilizator";

      return res.status(409).json({
        message: `Exista deja un cont cu acest ${conflictField}!`,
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
      return res.status(400).json({ message: "Completeaza mail si parola" });
    }

    const user = await userModel.findOne({ mail });

    if (!user || user.parola !== parola) {
      return res.status(401).json({ message: "Mail sau parola incorecta" });
    }

    res.status(200).json({
      message: "Autentificare reusita",
      user: {
        _id: user._id,
        name: user.name,
        telefon: user.telefon,
        mail: user.mail,
        subscribers: user.subscribers ?? 0,
        avatar: user.avatar || "",
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Eroare la autentificare" });
  }
});

app.patch("/edit-profile", async (req, res) => {
  try {
    const userId = req.body.userId;
    const name = req.body.name?.trim();
    const newPassword = req.body.newPassword;
    const oldPassword = req.body.oldPassword;

    if (!userId) {
      return res.status(400).json({ message: "Lipseste utilizatorul" });
    }

    const user = await userModel.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "Utilizatorul nu a fost gasit" });
    }

    const updateFields = {};

    if (name && name !== user.name) {
      const existingNameUser = await userModel.findOne({
        name,
        _id: { $ne: userId },
      });

      if (existingNameUser) {
        return res.status(409).json({
          message: "Exista deja un cont cu acest nume de utilizator!",
        });
      }

      updateFields.name = name;
    }

    if (newPassword) {
      if (!oldPassword) {
        return res.status(400).json({
          message: "Introdu parola veche pentru a schimba parola!",
        });
      }

      if (user.parola !== oldPassword) {
        return res.status(401).json({
          message: "Parola veche este incorecta!",
        });
      }

      updateFields.parola = newPassword;
    }

    if (Object.keys(updateFields).length === 0) {
      return res.status(400).json({
        message: "Nu ai facut nicio modificare",
      });
    }

    const updatedUser = await userModel.findByIdAndUpdate(
      userId,
      { $set: updateFields },
      { new: true }
    );

    res.status(200).json({
      message: "Profil actualizat",
      user: {
        _id: updatedUser._id,
        name: updatedUser.name,
        telefon: updatedUser.telefon,
        mail: updatedUser.mail,
        subscribers: updatedUser.subscribers ?? 0,
        avatar: updatedUser.avatar || "",
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Eroare la actualizarea profilului" });
  }
});

app.listen(PORT, () => {
  console.log("ma omor");
});
