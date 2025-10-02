module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    // Types autorisés
    'type-enum': [
      2,
      'always',
      [
        'feat',     // Nouvelle fonctionnalité
        'fix',      // Correction de bug
        'docs',     // Documentation
        'style',    // Formatage, ponctuation
        'refactor', // Refactorisation
        'perf',     // Amélioration de performance
        'test',     // Ajout/modification de tests
        'build',    // Système de build, dépendances
        'ci',       // Intégration continue
        'chore',    // Maintenance, configuration
        'revert'    // Annulation d'un commit
      ]
    ],
    // Désactiver la vérification de la casse du sujet
    'subject-case': [0],
    // Longueur maximale du header
    'header-max-length': [2, 'always', 100],
    // Le sujet ne doit pas être vide
    'subject-empty': [2, 'never'],
    // Le type ne doit pas être vide
    'type-empty': [2, 'never']
  }
};
