module.exports = (app, db) => {
  app.get('/professores', (req, res) => {
    db.query("SELECT * FROM professores", (err, result) => {
      if (err) return res.status(500).json({ 
        success: false,
        error: err.message 
      });
      res.json({ 
        success: true,
        message: "Lista de professores recuperada com sucesso",
        data: result 
      });
    });
  });

  app.post('/professores', (req, res) => {
    const data = req.body;
    db.query(`INSERT INTO professores SET ?`, data, (err, result) => {
      if (err) return res.status(500).json({ 
        success: false,
        error: err.message 
      });
      res.status(201).json({ 
        success: true,
        message: "Professor cadastrado com sucesso",
        data: { id: result.insertId, ...data } 
      });
    });
  });

  app.put('/professores/:id', (req, res) => {
    const data = req.body;
    db.query(`UPDATE professores SET ? WHERE id=?`, [data, req.params.id], (err, result) => {
      if (err) return res.status(500).json({ 
        success: false,
        error: err.message 
      });
      res.json({ 
        success: true,
        message: "Professor atualizado com sucesso",
        data: { id: req.params.id, ...data } 
      });
    });
  });

  app.delete('/professores/:id', (req, res) => {
    db.query("DELETE FROM professores WHERE id = ?", [req.params.id], (err, result) => {
      if (err) return res.status(500).json({ 
        success: false,
        error: err.message 
      });
      res.json({ 
        success: true,
        message: "Professor deletado com sucesso",
        data: { id: req.params.id } 
      });
    });
  });
};