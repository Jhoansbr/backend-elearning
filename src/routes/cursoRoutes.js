const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { buscarCursos, crearCurso, inscribirseEnCurso, obtenerMateriales } = require('../controllers/cursoController');
const { authenticateToken, requireRole } = require('../middleware/auth');

// Validaciones para crear curso
const validarCrearCurso = [
  body('titulo')
    .trim()
    .notEmpty()
    .withMessage('El título es requerido')
    .isLength({ min: 3, max: 200 })
    .withMessage('El título debe tener entre 3 y 200 caracteres'),
  body('descripcion')
    .trim()
    .notEmpty()
    .withMessage('La descripción es requerida'),
  body('categoria')
    .trim()
    .notEmpty()
    .withMessage('La categoría es requerida')
    .isLength({ max: 80 })
    .withMessage('La categoría no puede tener más de 80 caracteres')
];

// GET /api/cursos - Buscar cursos (público, con filtros opcionales)
router.get('/', buscarCursos);

// POST /api/cursos - Crear curso (solo docentes)
router.post('/', authenticateToken, requireRole('docente', 'admin'), validarCrearCurso, crearCurso);

// POST /api/cursos/:id/inscribirse - Inscribirse en un curso (autenticado)
router.post('/:id/inscribirse', authenticateToken, inscribirseEnCurso);

// GET /api/cursos/:id/materiales - Obtener materiales de un curso (solo inscritos)
router.get('/:id/materiales', authenticateToken, obtenerMateriales);

module.exports = router;

