module.exports = {
  extends: ['@commitlint/config-conventional'],
  plugins: ['commitlint-plugin-function-rules'],
  rules: {
    'subject-case': [2, 'always', ['sentence-case']],
    'function-rules/header-max-length': [
      2,
      'always',
      (parsed) => {
        const subjectJiraPattern = new RegExp('^[A-Z]{2,}-\\d+ - .+')
        if (!subjectJiraPattern.test(parsed.subject)) {
          return [
            false,
            "the subject does not match the following pattern: `JIRA-ID - Commit's subject`"
          ]
        }
        return [true]
      }
    ]
  }
}
