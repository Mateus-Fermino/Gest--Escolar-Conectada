module.exports = (app, db) => {
  app.get('/responsaveis', (req, res) => {
    db.query("SELECT * FROM responsaveis", (err, result) => {
      if (err) return res.status(500).json({ 
        success: false,
        error: err.message 
      });
      res.json({ 
        success: true,
        message: "Lista de responsáveis recuperada com sucesso",
        data: result 
      });
    });
  });

  app.post('/responsaveis', (req, res) => {
    const data = req.body;
    db.query(`INSERT INTO responsaveis SET ?`, data, (err, result) => {
      if (err) return res.status(500).json({ 
        success: false,
        error: err.message 
      });
      res.status(201).json({ 
        success: true,
        message: "Responsável cadastrado com sucesso",
        data: { id: result.insertId, ...data } 
      });
    });
  });

  app.put('/responsaveis/:id', (req, res) => {
    const data = req.body;
    db.query(`UPDATE responsaveis SET ? WHERE id=?`, [data, req.params.id], (err, result) => {
      if (err) return res.status(500).json({ 
        success: false,
        error: err.message 
      });
      res.json({ 
        success: true,
        message: "Responsável atualizado com sucesso",
        data: { id: req.params.id, ...data } 
      });
    });
  });

  app.delete('/responsaveis/:id', (req, res) => {
    db.query("DELETE FROM responsaveis WHERE id = ?", [req.params.id], (err, result) => {
      if (err) return res.status(500).json({ 
        success: false,
        error: err.message 
      });
      res.json({ 
        success: true,
        message: "Responsável deletado com sucesso",
        data: { id: req.params.id } 
      });
    });
  });
};