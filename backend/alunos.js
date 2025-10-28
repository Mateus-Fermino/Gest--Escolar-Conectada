module.exports = (app, db) => {
  app.get('/alunos', (req, res) => {
    db.query("SELECT * FROM alunos", (err, result) => {
      if (err) return res.status(500).json({ 
        success: false,
        error: err.message 
      });
      res.json({ 
        success: true,
        message: "Lista de alunos recuperada com sucesso",
        data: result 
      });
    });
  });

  app.post('/alunos', (req, res) => {
    const data = req.body;
    db.query(`INSERT INTO alunos SET ?`, data, (err, result) => {
      if (err) return res.status(500).json({ 
        success: false,
        error: err.message 
      });
      res.status(201).json({ 
        success: true,
        message: "Aluno cadastrado com sucesso",
        data: { id: result.insertId, ...data } 
      });
    });
  });

  app.put('/alunos/:id', (req, res) => {
    const data = req.body;
    db.query(`UPDATE alunos SET ? WHERE id=?`, [data, req.params.id], (err, result) => {
      if (err) return res.status(500).json({ 
        success: false,
        error: err.message 
      });
      res.json({ 
        success: true,
        message: "Aluno atualizado com sucesso",
        data: { id: req.params.id, ...data } 
      });
    });
  });

  app.delete('/alunos/:id', (req, res) => {
    db.query("DELETE FROM alunos WHERE id = ?", [req.params.id], (err, result) => {
      if (err) return res.status(500).json({ 
        success: false,
        error: err.message 
      });
      res.json({ 
        success: true,
        message: "Aluno deletado com sucesso",
        data: { id: req.params.id } 
      });
    });
  });
};