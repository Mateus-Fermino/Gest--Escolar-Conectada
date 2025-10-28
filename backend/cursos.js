module.exports = (app, db) => {
  app.get('/cursos', (req, res) => {
    db.query("SELECT * FROM cursos", (err, result) => {
      if (err) return res.status(500).json({ 
        success: false,
        error: err.message 
      });
      res.json({ 
        success: true,
        message: "Lista de cursos recuperada com sucesso",
        data: result 
      });
    });
  });

  app.post('/cursos', (req, res) => {
    const data = req.body;
    db.query(`INSERT INTO cursos SET ?`, data, (err, result) => {
      if (err) return res.status(500).json({ 
        success: false,
        error: err.message 
      });
      res.status(201).json({ 
        success: true,
        message: "Curso cadastrado com sucesso",
        data: { id: result.insertId, ...data } 
      });
    });
  });

  app.put('/cursos/:id', (req, res) => {
    const data = req.body;
    db.query(`UPDATE cursos SET ? WHERE id=?`, [data, req.params.id], (err, result) => {
      if (err) return res.status(500).json({ 
        success: false,
        error: err.message 
      });
      res.json({ 
        success: true,
        message: "Curso atualizado com sucesso",
        data: { id: req.params.id, ...data } 
      });
    });
  });

  app.delete('/cursos/:id', (req, res) => {
    db.query("DELETE FROM cursos WHERE id = ?", [req.params.id], (err, result) => {
      if (err) return res.status(500).json({ 
        success: false,
        error: err.message 
      });
      res.json({ 
        success: true,
        message: "Curso deletado com sucesso",
        data: { id: req.params.id } 
      });
    });
  });
};