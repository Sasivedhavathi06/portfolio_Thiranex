const pool = require('../config/database');

// Get all skills
exports.getAllSkills = async (req, res, next) => {
  try {
    const connection = await pool.getConnection();
    const [skills] = await connection.query('SELECT * FROM skills ORDER BY category');
    connection.release();

    res.status(200).json({
      success: true,
      count: skills.length,
      data: skills
    });
  } catch (error) {
    next(error);
  }
};

// Get skills by category
exports.getSkillsByCategory = async (req, res, next) => {
  try {
    const { category } = req.params;
    const connection = await pool.getConnection();
    const [skills] = await connection.query('SELECT * FROM skills WHERE category = ?', [category]);
    connection.release();

    res.status(200).json({
      success: true,
      count: skills.length,
      data: skills
    });
  } catch (error) {
    next(error);
  }
};

// Create skill (admin only)
exports.createSkill = async (req, res, next) => {
  try {
    const { category, skill_name, proficiency } = req.body;

    if (!category || !skill_name) {
      return res.status(400).json({
        success: false,
        message: 'Category and skill name are required'
      });
    }

    const connection = await pool.getConnection();
    const [result] = await connection.query(
      'INSERT INTO skills (category, skill_name, proficiency) VALUES (?, ?, ?)',
      [category, skill_name, proficiency || 'Intermediate']
    );
    connection.release();

    res.status(201).json({
      success: true,
      message: 'Skill created successfully',
      id: result.insertId
    });
  } catch (error) {
    next(error);
  }
};

// Delete skill (admin only)
exports.deleteSkill = async (req, res, next) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();
    const [result] = await connection.query('DELETE FROM skills WHERE id = ?', [id]);
    connection.release();

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Skill not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Skill deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};
