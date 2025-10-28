module.exports = (app, db) => {
  app.get('/turma', (req, res) => {
    db.query("SELECT * FROM turma", (err, result) => {
      if (err) return res.status(500).json({ 
        success: false,
        error: err.message 
      });
      res.json({ 
        success: true,
        message: "Lista de turmas recuperada com sucesso",
        data: result 
      });
    });
  });

  app.post('/turma', (req, res) => {
    const data = req.body;
    db.query(`INSERT INTO turma SET ?`, data, (err, result) => {
      if (err) return res.status(500).json({ 
        success: false,
        error: err.message 
      });
      res.status(201).json({ 
        success: true,
        message: "Turma cadastrada com sucesso",
        data: { id: result.insertId, ...data } 
      });
    });
  });

  app.put('/turma/:id', (req, res) => {
    const data = req.body;
    db.query(`UPDATE turma SET ? WHERE id=?`, [data, req.params.id], (err, result) => {
      if (err) return res.status(500).json({ 
        success: false,
        error: err.message 
      });
      res.json({ 
        success: true,
        message: "Turma atualizada com sucesso",
        data: { id: req.params.id, ...data } 
      });
    });
  });

  app.delete('/turma/:id', (req, res) => {
    db.query("DELETE FROM turma WHERE id = ?", [req.params.id], (err, result) => {
      if (err) return res.status(500).json({ 
        success: false,
        error: err.message 
      });
      res.json({ 
        success: true,
        message: "Turma deletada com sucesso",
        data: { id: req.params.id } 
      });
    });
  });
};