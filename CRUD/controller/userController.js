import db from "../src/config/db.js";

export const getAlluser = async (req, res) => {
  const [rows] = await db.query("SELECT * FROM students");
  res.status(200).json(rows);
};

export const getDetailuser = async (req, res) => {
  const [rows] = await db.query(
    "SELECT * FROM students WHERE id = ?",
    [req.params.id]
  );

  if (rows.length === 0) {
    return res.status(404).json({ msg: "Data tidak ditemukan" });
  }

  res.status(200).json(rows[0]);
};

export const CreateUser = async (req, res) => {
  const { name, clas, major, badge} = req.body;

  if (!name || !clas || !major || !badge) {
    return res.status(400).json({ msg: "Data harus diisi" });
  }

  await db.query(
    "INSERT INTO students (name, `class`, major, badge) VALUES (?, ?, ?, ?)",
    [name, clas, major, badge]
  );

  res.status(201).json({ msg: "Data ditambahkan" });
};

export const updateUser = async (req, res) => {
  const { name, clas, major, badge } = req.body;

  if (!name || !clas || !major || !badge) {
    return res.status(400).json({ msg: "Data harus diisi" });
  }

  const [result] = await db.query(
    "UPDATE students SET name=?, `class`=?, major=? badge=? WHERE id=?",
    [name, clas, major, badge, req.params.id]
  );

  if (result.affectedRows === 0) {
    return res.status(404).json({ msg: "Data tidak ditemukan" });
  }

  res.status(200).json({ msg: "Data berhasil diubah" });
};

export const deleteUser = async (req, res) => {
  const [result] = await db.query(
    "DELETE FROM students WHERE id = ?",
    [req.params.id]
  );

  if (result.affectedRows === 0) {
    return res.status(404).json({ msg: "Data tidak ditemukan" });
  }

  res.json({ msg: "Data berhasil dihapus" });
};

const GANTIKELASTINGKAT = ["X", "XI", "XII"];
const GANTIKELAS = ["AKM", "PPLG", "DKV", "AKL", "MM Bil"];

const Gacha = (arr) => arr[Math.floor(Math.random(1) * arr.length)];

export const PergantianData = () => 
  {setInterval (async(req, res) => {
    try {
      const [students] = await db.query(
        "SELECT id FROM students"
      );

      if (!students.length) {
        return console.log("Gak ada usernya")
      }

      const updates = students.map((student) => {
        const KelasGacha = Gacha(GANTIKELASTINGKAT);
        const KelasTipeGacha = Gacha(GANTIKELAS);

        return db.query(
          "UPDATE students SET `class`=?, major=? WHERE id=?",
          [KelasGacha, KelasTipeGacha, student.id]
        );
      });
      
      await Promise.all(updates);

      console.log(
        `class=${KelasGacha}, major=${KelasTipeGacha}`
      );
    }
    catch {
      console.error("Udh stop");
    }
  }, 1000);
};

