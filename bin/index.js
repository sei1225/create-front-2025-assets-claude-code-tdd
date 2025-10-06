#!/usr/bin/env node

import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { existsSync, mkdirSync, cpSync, readFileSync, writeFileSync } from 'fs';
import { execSync } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const TEMPLATE_DIR = join(__dirname, '..', 'templates');
const TARGET_DIR = process.cwd();

console.log('');
console.log('🚀 Create Claude TDD Config');
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
console.log('');
console.log('Setting up Claude Code configuration for TDD workflow...');
console.log('');

// Check if .claude directory already exists
const claudeDir = join(TARGET_DIR, '.claude');
if (existsSync(claudeDir)) {
  console.log('⚠️  Warning: .claude directory already exists');
  console.log('');
  console.log('Options:');
  console.log('  1. Delete the existing .claude directory and run this script again');
  console.log('  2. Manually merge the configuration files');
  console.log('');
  process.exit(1);
}

try {
  // Copy .claude directory
  console.log('📁 Creating .claude directory...');
  const sourceClaude = join(TEMPLATE_DIR, '.claude');
  cpSync(sourceClaude, claudeDir, { recursive: true });
  console.log('   ✅ .claude directory created');
  console.log('');

  // Copy .mcp.json if it doesn't exist
  const mcpFile = join(TARGET_DIR, '.mcp.json');
  if (!existsSync(mcpFile)) {
    console.log('📝 Creating .mcp.json...');
    const sourceMcp = join(TEMPLATE_DIR, '.mcp.json');
    cpSync(sourceMcp, mcpFile);
    console.log('   ✅ .mcp.json created');
  } else {
    console.log('⚠️  .mcp.json already exists, skipping...');
    console.log('   📄 You can find the template at: templates/.mcp.json');
  }
  console.log('');

  // Update .gitignore
  console.log('📝 Updating .gitignore...');
  const gitignorePath = join(TARGET_DIR, '.gitignore');
  let gitignoreContent = '';

  if (existsSync(gitignorePath)) {
    gitignoreContent = readFileSync(gitignorePath, 'utf-8');
  }

  const claudeIgnoreEntries = [
    '',
    '# Claude Code',
    '.claude/.claude.json',
    '.claude/settings.local.json',
  ];

  let updated = false;
  for (const entry of claudeIgnoreEntries) {
    if (!gitignoreContent.includes(entry)) {
      gitignoreContent += '\n' + entry;
      updated = true;
    }
  }

  if (updated) {
    writeFileSync(gitignorePath, gitignoreContent);
    console.log('   ✅ .gitignore updated');
  } else {
    console.log('   ℹ️  .gitignore already contains Claude Code entries');
  }
  console.log('');

  // Display success message
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('');
  console.log('✨ Success! Claude TDD Config has been set up.');
  console.log('');
  console.log('📦 Created files:');
  console.log('   • .claude/CLAUDE.md');
  console.log('   • .claude/settings.local.json');
  console.log('   • .claude/agents/ (6 agents)');
  console.log('   • .claude/commands/ (3 commands)');
  console.log('   • .mcp.json (if not exists)');
  console.log('');
  console.log('🎯 Available Agents:');
  console.log('   • ui-designer       - UI/UX design specialist');
  console.log('   • mock-builder      - Mock component creator');
  console.log('   • storybook-writer  - Storybook story generator');
  console.log('   • e2e-tester        - E2E test runner (Playwright)');
  console.log('   • frontend-coder    - React/Next.js implementer');
  console.log('   • code-reviewer     - Code quality reviewer');
  console.log('');
  console.log('⚡ Available Commands:');
  console.log('   • /create-component - Create React component with TDD');
  console.log('   • /create-chart     - Create chart component (Recharts)');
  console.log('   • /create-page      - Create Next.js page with TDD');
  console.log('');
  console.log('📚 Next Steps:');
  console.log('   1. Review and customize .claude/CLAUDE.md for your project');
  console.log('   2. Ensure Storybook is running (for storybook-mcp)');
  console.log('   3. Start using Claude Code with /create-component');
  console.log('');
  console.log('💡 TDD Workflow:');
  console.log('   Design → Mock → Stories → Test(Red) → Implement → Test(Green) → Review');
  console.log('');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('');

} catch (error) {
  console.error('');
  console.error('❌ Error:', error.message);
  console.error('');
  process.exit(1);
}
