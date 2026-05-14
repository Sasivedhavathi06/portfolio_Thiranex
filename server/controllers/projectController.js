const pool = require('../config/database');

// Get all projects
exports.getAllProjects = async (req, res, next) => {
  try {
    const connection = await pool.getConnection();
    const [projects] = await connection.query('SELECT * FROM projects ORDER BY created_at DESC');
    connection.release();

    res.status(200).json({
      success: true,
      count: projects.length,
      data: projects
    });
  } catch (error) {
    next(error);
  }
};

// Get single project
exports.getProjectById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();
    const [projects] = await connection.query('SELECT * FROM projects WHERE id = ?', [id]);
    connection.release();

    if (projects.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    res.status(200).json({
      success: true,
      data: projects[0]
    });
  } catch (error) {
    next(error);
  }
};

// Create project (admin only)
exports.createProject = async (req, res, next) => {
  try {
    const { title, description, image_url, project_url, github_url, technologies } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: 'Title and description are required'
      });
    }

    const connection = await pool.getConnection();
    const [result] = await connection.query(
      'INSERT INTO projects (title, description, image_url, project_url, github_url, technologies) VALUES (?, ?, ?, ?, ?, ?)',
      [title, description, image_url, project_url, github_url, technologies]
    );
    connection.release();

    res.status(201).json({
      success: true,
      message: 'Project created successfully',
      id: result.insertId
    });
  } catch (error) {
    next(error);
  }
};

// Update project (admin only)
exports.updateProject = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, image_url, project_url, github_url, technologies } = req.body;

    const connection = await pool.getConnection();
    const [result] = await connection.query(
      'UPDATE projects SET title = ?, description = ?, image_url = ?, project_url = ?, github_url = ?, technologies = ? WHERE id = ?',
      [title, description, image_url, project_url, github_url, technologies, id]
    );
    connection.release();

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Project updated successfully'
    });
  } catch (error) {
    next(error);
  }
};

// Delete project (admin only)
exports.deleteProject = async (req, res, next) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();
    const [result] = await connection.query('DELETE FROM projects WHERE id = ?', [id]);
    connection.release();

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Project deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};
