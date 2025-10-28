module.exports = (app, db) => {
  app.get('/funcionarios', (req, res) => {
    db.query("SELECT * FROM funcionarios", (err, result) => {
      if (err) return res.status(500).json({ 
        success: false,
        error: err.message 
      });
      res.json({ 
        success: true,
        message: "Lista de funcionários recuperada com sucesso",
        data: result 
      });
    });
  });

  app.post('/funcionarios', (req, res) => {
    const data = req.body;
    db.query(`INSERT INTO funcionarios SET ?`, data, (err, result) => {
      if (err) return res.status(500).json({ 
        success: false,
        error: err.message 
      });
      res.status(201).json({ 
        success: true,
        message: "Funcionário cadastrado com sucesso",
        data: { id: result.insertId, ...data } 
      });
    });
  });

  app.put('/funcionarios/:id', (req, res) => {
    const data = req.body;
    db.query(`UPDATE funcionarios SET ? WHERE id=?`, [data, req.params.id], (err, result) => {
      if (err) return res.status(500).json({ 
        success: false,
        error: err.message 
      });
      res.json({ 
        success: true,
        message: "Funcionário atualizado com sucesso",
        data: { id: req.params.id, ...data } 
      });
    });
  });

  app.delete('/funcionarios/:id', (req, res) => {
    db.query("DELETE FROM funcionarios WHERE id = ?", [req.params.id], (err, result) => {
      if (err) return res.status(500).json({ 
        success: false,
        error: err.message 
      });
      res.json({ 
        success: true,
        message: "Funcionário deletado com sucesso",
        data: { id: req.params.id } 
      });
    });
  });
};