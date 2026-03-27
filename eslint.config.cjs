// eslint.config.cjs
module.exports = [
  {
    files: ['*.js', '*.ts'],
    languageOptions: {
      globals: {
        require: 'readonly',
        module: 'readonly',
        console: 'readonly',
        document: 'readonly',
        window: 'readonly',
      },
    },
    rules: {
      'no-unused-vars': 'warn',
      'sort-keys': 'warn',
    },
  },
];