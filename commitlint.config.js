export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      [
        'feat',     // Nueva funcionalidad
        'fix',      // Corrección de errores
        'docs',     // Documentación
        'style',    // Formateo de código
        'refactor', // Refactorización
        'perf',     // Mejora de rendimiento
        'test',     // Pruebas
        'chore',    // Tareas de mantenimiento
        'ci',       // Integración continua
        'build',    // Sistema de build
        'revert'    // Revertir cambios
      ]
    ],
    'type-case': [2, 'always', 'lower-case'],
    'type-empty': [2, 'never'],
    'scope-case': [2, 'always', 'lower-case'],
    'subject-case': [2, 'never', ['sentence-case', 'start-case', 'pascal-case', 'upper-case']],
    'subject-empty': [2, 'never'],
    'subject-full-stop': [2, 'never', '.'],
    'header-max-length': [2, 'always', 100]
  }
};
