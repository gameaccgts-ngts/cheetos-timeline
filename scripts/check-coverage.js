const fs = require('fs')
const path = require('path')

// Check if coverage report exists
const coverageDir = path.join(__dirname, '../coverage')
const lcovFile = path.join(coverageDir, 'lcov-report/index.html')

if (!fs.existsSync(lcovFile)) {
  console.error('❌ Coverage report not found. Run tests with coverage first.')
  process.exit(1)
}

// Read the coverage summary
const coverageSummaryPath = path.join(coverageDir, 'coverage-summary.json')
if (!fs.existsSync(coverageSummaryPath)) {
  console.error('❌ Coverage summary not found.')
  process.exit(1)
}

const coverageSummary = JSON.parse(fs.readFileSync(coverageSummaryPath, 'utf8'))
const total = coverageSummary.total

const requiredCoverage = 90

const checks = [
  { name: 'Statements', value: total.statements.pct },
  { name: 'Branches', value: total.branches.pct },
  { name: 'Functions', value: total.functions.pct },
  { name: 'Lines', value: total.lines.pct }
]

let failed = false

console.log('🔍 Checking code coverage requirements...')
console.log(`📊 Required coverage: ${requiredCoverage}%\n`)

checks.forEach(({ name, value }) => {
  const status = value >= requiredCoverage ? '✅' : '❌'
  if (value < requiredCoverage) failed = true
  
  console.log(`${status} ${name}: ${value}% (required: ${requiredCoverage}%)`)
})

if (failed) {
  console.log('\n❌ Coverage check failed! Please add more tests to meet the required coverage.')
  process.exit(1)
} else {
  console.log('\n✅ All coverage requirements met!')
  process.exit(0)
}