const Usuario = require('./Usuario');
const Curso = require('./Curso');
const Inscripcion = require('./Inscripcion');
const Material = require('./Material');
const Evaluacion = require('./Evaluacion');
const Foro = require('./Foro');
const Mensaje = require('./Mensaje');
const Reporte = require('./Reporte');

// Definir relaciones
Usuario.hasMany(Curso, { foreignKey: 'idDocente', as: 'cursos' });
Curso.belongsTo(Usuario, { foreignKey: 'idDocente', as: 'docente' });

Usuario.belongsToMany(Curso, {
  through: Inscripcion,
  foreignKey: 'idUsuario',
  otherKey: 'idCurso',
  as: 'cursosInscritos'
});
Curso.belongsToMany(Usuario, {
  through: Inscripcion,
  foreignKey: 'idCurso',
  otherKey: 'idUsuario',
  as: 'estudiantes'
});

Usuario.hasMany(Mensaje, { foreignKey: 'idUsuario', as: 'mensajes' });
Mensaje.belongsTo(Usuario, { foreignKey: 'idUsuario', as: 'usuario' });

Foro.hasMany(Mensaje, { foreignKey: 'idForo', as: 'mensajes' });
Mensaje.belongsTo(Foro, { foreignKey: 'idForo', as: 'foro' });

Curso.hasMany(Material, { foreignKey: 'idCurso', as: 'materiales' });
Material.belongsTo(Curso, { foreignKey: 'idCurso', as: 'curso' });

Curso.hasMany(Evaluacion, { foreignKey: 'idCurso', as: 'evaluaciones' });
Evaluacion.belongsTo(Curso, { foreignKey: 'idCurso', as: 'curso' });

Curso.hasMany(Foro, { foreignKey: 'idCurso', as: 'foros' });
Foro.belongsTo(Curso, { foreignKey: 'idCurso', as: 'curso' });

Usuario.hasMany(Reporte, { foreignKey: 'idUsuario', as: 'reportes' });
Reporte.belongsTo(Usuario, { foreignKey: 'idUsuario', as: 'usuario' });

module.exports = {
  Usuario,
  Curso,
  Inscripcion,
  Material,
  Evaluacion,
  Foro,
  Mensaje,
  Reporte
};



