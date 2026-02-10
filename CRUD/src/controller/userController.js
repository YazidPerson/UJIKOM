import db from "../config/db.js";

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
  const { name, clas, major} = req.body;

  if (!name || !clas || !major) {
    return res.status(400).json({ msg: "Data harus diisi" });
  }

  await db.query(
    "INSERT INTO students (name, `class`, major) VALUES (?, ?, ?)",
    [name, clas, major]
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

const GANTIKELASTINGKAT = ["X-A", "X-B", "XI-A", "XI-B", "XII-A", "XII-B"];
const GANTIKELAS = ["AKM", "PPLG", "DKV", "AKL", "MM Bil"];
const Pelanggarans = [-2, -1, 0, 1, 2];

const Gacha = (arr) => arr[Math.floor(Math.random() * arr.length)];

export const PergantianData = () => 
  {setInterval (async(req, res) => {
    try {
      const [students] = await db.query(
        "SELECT id FROM students"
      );

      if (!students.length) {
        return console.log("Gak ada usernya")
      }

      const Gantian = students.map((student) => {
        const KelasGacha = Gacha(GANTIKELASTINGKAT);
        const KelasTipeGacha = Gacha(GANTIKELAS);

        return db.query(
          "UPDATE students SET `class`=?, major=? WHERE id=?",
          [KelasGacha, KelasTipeGacha, student.id]
        );
      });
      
      await Promise.all(Gantian);

      console.log(
        `class=${KelasGacha}, major=${KelasTipeGacha}`
      );
    }
    catch {
      console.error("Udh bisa");
    }
  }, 1000);
};

export const JumlahPelanggaran = () => {
  setInterval(async (req, res) => {
    try {
      const [students] = await db.query(
        "SELECT id FROM students"
      );

      const Tambahin = students.map(s => {
        const inc = Gacha(Pelanggarans)

        return db.query(
          "UPDATE students SET Pelanggaran = Pelanggaran + ? WHERE id = ?",
          [inc, s.id]
        );
      });
      await Promise.all(Tambahin);
    } catch (err) {
      console.error("Error:", err.message);
    }
  }, 1000);
};


