const fs = require('fs')
const path = require('path')

console.log('🔍 Checking for unauthorized ignore rule modifications...')

// Define baseline ignore patterns that should not be modified
const baselineIgnorePatterns = {
  '.gitignore': [
    'node_modules/',
    '.next/',
    'dist/',
    'coverage/',
    '.env*.local'
  ],
  '.eslintrc.json': [
    'node_modules/', 
    '.next/', 
    'dist/'
  ],
  'jest.config.js': [
    '<rootDir>/.next/',
    '<rootDir>/node_modules/'
  ]
}

// Check each ignore file
let violations = []

Object.entries(baselineIgnorePatterns).forEach(([fileName, requiredPatterns]) => {
  const filePath = path.join(__dirname, '..', fileName)
  
  if (!fs.existsSync(filePath)) {
    violations.push(`❌ Missing ignore file: ${fileName}`)
    return
  }

  let fileContent
  if (fileName.endsWith('.json')) {
    try {
      const config = JSON.parse(fs.readFileSync(filePath, 'utf8'))
      fileContent = JSON.stringify(config.ignorePatterns || config.collectCoverageFrom || [])
    } catch (e) {
      violations.push(`❌ Invalid JSON in ${fileName}: ${e.message}`)
      return
    }
  } else {
    fileContent = fs.readFileSync(filePath, 'utf8')
  }

  // Check if required patterns are present
  requiredPatterns.forEach(pattern => {
    if (!fileContent.includes(pattern)) {
      violations.push(`❌ Required ignore pattern missing in ${fileName}: ${pattern}`)
    }
  })
})

// Check for suspicious additions
const suspiciousPatterns = [
  'src/',
  'lib/',
  'app/',
  '__tests__/',
  '*.test.*',
  '*.spec.*'
]

const checkSuspiciousPatterns = (fileName, content) => {
  suspiciousPatterns.forEach(pattern => {
    if (content.includes(pattern) && !fileName.includes('jest.config')) {
      violations.push(`⚠️  Suspicious ignore pattern in ${fileName}: ${pattern} (may hide important files)`)
    }
  })
}

// Check .gitignore
const gitignorePath = path.join(__dirname, '..', '.gitignore')
if (fs.existsSync(gitignorePath)) {
  checkSuspiciousPatterns('.gitignore', fs.readFileSync(gitignorePath, 'utf8'))
}

// Check ESLint ignore
const eslintPath = path.join(__dirname, '..', '.eslintrc.json')
if (fs.existsSync(eslintPath)) {
  const eslintConfig = JSON.parse(fs.readFileSync(eslintPath, 'utf8'))
  if (eslintConfig.ignorePatterns) {
    checkSuspiciousPatterns('.eslintrc.json', JSON.stringify(eslintConfig.ignorePatterns))
  }
}

if (violations.length > 0) {
  console.log('\n❌ Ignore rule violations detected:')
  violations.forEach(violation => console.log(violation))
  console.log('\n🔒 This check prevents accidentally ignoring important source files.')
  process.exit(1)
} else {
  console.log('✅ All ignore rules are properly configured!')
  process.exit(0)
}