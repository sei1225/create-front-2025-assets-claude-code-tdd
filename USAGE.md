# Usage Guide - create-front-2025-assets-claude-code-tdd

Complete guide for using the Claude TDD Config package.

## 📦 Installation Methods

### 1. npx (Recommended for Node.js projects)

```bash
cd your-project
npx create-front-2025-assets-claude-code-tdd
```

**Pros:**
- Always uses latest version
- Auto-updates with each run
- Familiar to Node.js developers

**Cons:**
- Requires Node.js and npm

### 2. Shell Script (Universal)

```bash
cd your-project
curl -sSL https://raw.githubusercontent.com/sei1225/create-front-2025-assets-claude-code-tdd/main/install.sh | bash
```

**Pros:**
- No Node.js required
- Works anywhere with Bash
- Lightweight (59KB)
- Fast execution

**Cons:**
- Manual download for updates

### 3. Local Installation (Development)

```bash
# Clone the repo
git clone https://github.com/sei1225/create-front-2025-assets-claude-code-tdd.git

# Using npm package
cd your-project
node /path/to/create-front-2025-assets-claude-code-tdd/bin/index.js

# Using shell script
cd your-project
bash /path/to/create-front-2025-assets-claude-code-tdd/install.sh
```

## 🎯 What Happens After Installation

### Files Created

```
your-project/
├── .claude/
│   ├── CLAUDE.md                    # 📄 Project documentation
│   ├── settings.local.json          # ⚙️  Claude Code settings
│   ├── agents/                      # 🤖 6 specialized agents
│   │   ├── ui-designer.md
│   │   ├── mock-builder.md
│   │   ├── storybook-writer.md
│   │   ├── e2e-tester.md
│   │   ├── frontend-coder.md
│   │   └── code-reviewer.md
│   └── commands/                    # ⚡ 3 custom commands
│       ├── create-component.md
│       ├── create-chart.md
│       └── create-page.md
├── .mcp.json                        # 🔌 MCP server config
└── .gitignore                       # 🔒 Updated (if exists)
```

### .gitignore Updates

The following entries are automatically added:

```gitignore
# Claude Code
.claude/.claude.json
.claude/settings.local.json
```

## 🚀 Getting Started

### Step 1: Start Storybook

The configuration uses Storybook MCP, so you need Storybook running:

```bash
npm run storybook
# Should start on http://localhost:6006
```

### Step 2: Open Claude Code

Launch Claude Code in your project directory.

### Step 3: Try a Custom Command

```bash
# In Claude Code
/create-component Button
```

## 🤖 Using the Agents

### 1. ui-designer

**Purpose**: Create design specifications before implementation

**When to use**:
- Starting a new component
- Planning UI changes
- Defining accessibility requirements

**Example**:
```
Claude, use the ui-designer agent to create a design spec for a notification badge component.
```

### 2. mock-builder

**Purpose**: Build placeholder components with structure but no logic

**When to use**:
- After design phase
- Creating component skeleton
- Before writing tests

**Example**:
```
Use mock-builder to create a mock NotificationBadge component based on the design spec.
```

### 3. storybook-writer

**Purpose**: Generate comprehensive Storybook stories

**When to use**:
- After creating mock component
- Documenting all component states
- Visual testing setup

**Example**:
```
Create Storybook stories for the NotificationBadge using storybook-writer.
```

### 4. e2e-tester (Red Phase)

**Purpose**: Run E2E tests on mock (should fail)

**When to use**:
- After creating stories
- Validating TDD Red phase
- Before implementation

**Example**:
```
Run E2E tests with e2e-tester on the NotificationBadge stories.
```

### 5. frontend-coder

**Purpose**: Implement production-ready code

**When to use**:
- After tests fail (Red phase)
- Replacing mock with real logic
- Adding business logic

**Example**:
```
Use frontend-coder to implement the NotificationBadge component with full functionality.
```

### 6. e2e-tester (Green Phase)

**Purpose**: Verify all tests pass

**When to use**:
- After implementation
- Validating TDD Green phase
- Before code review

**Example**:
```
Re-run E2E tests with e2e-tester to verify all tests pass.
```

### 7. code-reviewer

**Purpose**: Review and improve code quality

**When to use**:
- After tests pass
- Before merging
- Refactoring phase

**Example**:
```
Use code-reviewer to review the NotificationBadge implementation.
```

## ⚡ Using Custom Commands

### /create-component

Creates a complete component with TDD workflow.

**Syntax**:
```
/create-component <ComponentName>
```

**Example**:
```
/create-component NotificationBadge
```

**Process**:
1. Creates task plan
2. Runs ui-designer → mock-builder → storybook-writer
3. Runs e2e-tester (Red)
4. Runs frontend-coder
5. Runs e2e-tester (Green)
6. Runs code-reviewer

### /create-chart

Creates a data visualization component using Recharts.

**Syntax**:
```
/create-chart <ChartName>
```

**Example**:
```
/create-chart SalesChart
```

**Same process as /create-component but optimized for charts.**

### /create-page

Creates a Next.js 15 App Router page.

**Syntax**:
```
/create-page <PagePath>
```

**Example**:
```
/create-page /dashboard
```

**Creates**:
- `app/dashboard/page.tsx`
- `app/dashboard/page.test.tsx`
- Metadata configuration

## 🔄 Complete TDD Workflow

### Manual Workflow (Using Individual Agents)

1. **Design**
   ```
   Use ui-designer to create a design spec for LoginForm
   ```

2. **Mock**
   ```
   Use mock-builder to create a mock LoginForm based on the design
   ```

3. **Stories**
   ```
   Use storybook-writer to create Storybook stories for LoginForm
   ```

4. **Test (Red)**
   ```
   Use e2e-tester to run tests on LoginForm stories
   ```
   _Expected: Tests fail (no logic implemented)_

5. **Implement**
   ```
   Use frontend-coder to implement the LoginForm component
   ```

6. **Test (Green)**
   ```
   Use e2e-tester to verify all LoginForm tests pass
   ```
   _Expected: All tests pass_

7. **Review**
   ```
   Use code-reviewer to review the LoginForm code
   ```

### Automated Workflow (Using Custom Commands)

```
/create-component LoginForm
```

**Automatically runs all 7 steps with checkpoints.**

## 📝 Customization

### Customizing CLAUDE.md

Edit `.claude/CLAUDE.md` to:
- Add project-specific guidelines
- Update coding standards
- Modify tech stack details
- Add custom workflows

### Customizing Agents

Edit agent files in `.claude/agents/`:
- Modify prompts
- Add project context
- Adjust behavior

### Customizing Commands

Edit command files in `.claude/commands/`:
- Change workflow steps
- Add custom tasks
- Modify checkpoints

### Customizing MCP Servers

Edit `.mcp.json` to:
- Change ports
- Add new MCP servers
- Remove unused servers

## 🧪 Testing Your Setup

### Test 1: Check Files

```bash
# Verify all files exist
ls -la .claude/
cat .mcp.json
```

### Test 2: Test Command

```bash
# In Claude Code
/create-component TestButton
```

**Expected**: Creates design, mock, stories, runs tests, implements code

### Test 3: Verify Storybook

```bash
npm run storybook
# Open http://localhost:6006
# Look for TestButton stories
```

## 🐛 Troubleshooting

### Issue: "Command not found: /create-component"

**Solution**:
```bash
# Verify command files exist
ls .claude/commands/
```

### Issue: "Agent not responding"

**Solution**:
1. Check `.claude/agents/` exists
2. Restart Claude Code
3. Verify file permissions

### Issue: "Storybook MCP connection failed"

**Solution**:
```bash
# Ensure Storybook is running
npm run storybook

# Verify .mcp.json port matches
cat .mcp.json | grep 6006
```

### Issue: ".claude already exists"

**Solution**:
```bash
# Option 1: Remove and reinstall
rm -rf .claude
npx create-front-2025-assets-claude-code-tdd

# Option 2: Manual merge
# Compare your .claude with templates
```

## 📚 Best Practices

### 1. Always Start with Design
Don't skip the ui-designer step. Good design leads to better code.

### 2. Follow TDD Cycle
Red → Green → Refactor. Don't skip the Red phase.

### 3. Use Storybook
Develop in isolation. All states should be visible in Storybook.

### 4. Review Everything
Use code-reviewer before merging. Catch issues early.

### 5. Keep Documentation Updated
Update `.claude/CLAUDE.md` as your project evolves.

## 🔗 Additional Resources

- [Main README](./README.md)
- [Shell Script Guide](./INSTALL_SH.md)
- [Claude Code Docs](https://docs.claude.com/claude-code)
- [Next.js 15 Docs](https://nextjs.org/docs)
- [Storybook Docs](https://storybook.js.org/docs)

## 💬 Support

- **Issues**: [GitHub Issues](https://github.com/sei1225/create-front-2025-assets-claude-code-tdd/issues)
- **Discussions**: [GitHub Discussions](https://github.com/sei1225/create-front-2025-assets-claude-code-tdd/discussions)

---

**Happy coding with TDD! 🚀**
