# Claude TDD Config - Shell Script Installer

This is a standalone shell script installer for Claude Code TDD configuration. It doesn't require Node.js or npm.

## 🚀 Quick Install

### Option 1: Download and Run

```bash
# Download the script
curl -sSL https://raw.githubusercontent.com/sei1225/create-front-2025-assets-claude-code-tdd/main/install.sh -o install.sh

# Make it executable
chmod +x install.sh

# Run it in your project directory
./install.sh
```

### Option 2: One-Line Install

```bash
curl -sSL https://raw.githubusercontent.com/sei1225/create-front-2025-assets-claude-code-tdd/main/install.sh | bash
```

### Option 3: Local Install

If you have the script file locally:

```bash
bash install.sh
```

## 📋 What It Does

The script will:

1. ✅ Check if `.claude` directory already exists (prevents overwriting)
2. ✅ Extract and create `.claude` directory with all configurations
3. ✅ Create `.mcp.json` file (if it doesn't exist)
4. ✅ Update `.gitignore` with Claude Code entries
5. ✅ Display summary of installed files

## 📦 Installed Files

```
your-project/
├── .claude/
│   ├── CLAUDE.md                    # Project documentation
│   ├── settings.local.json          # Claude Code settings
│   ├── agents/
│   │   ├── ui-designer.md           # 6 specialized agents
│   │   ├── mock-builder.md
│   │   ├── storybook-writer.md
│   │   ├── e2e-tester.md
│   │   ├── frontend-coder.md
│   │   └── code-reviewer.md
│   └── commands/
│       ├── create-component.md      # 3 custom commands
│       ├── create-chart.md
│       └── create-page.md
├── .mcp.json                        # MCP server configuration
└── .gitignore                       # Updated with Claude entries
```

## 🎯 Features

- **No Dependencies**: Pure Bash script, no Node.js required
- **Self-Contained**: All templates are embedded in the script
- **Safe**: Checks for existing files before overwriting
- **Fast**: Extracts everything in seconds
- **Portable**: Works on macOS, Linux, and WSL

## 🔧 Requirements

- **Bash** (usually pre-installed)
- **tar** (for extraction)
- **base64** (for decoding)

These tools are standard on macOS and most Linux distributions.

## 📖 Usage After Installation

### 1. Start Using Claude Code

```bash
# In Claude Code
/create-component Button
```

### 2. Review Configuration

```bash
# Read the project documentation
cat .claude/CLAUDE.md

# Check available agents
ls .claude/agents/

# Check available commands
ls .claude/commands/
```

### 3. Customize

Edit `.claude/CLAUDE.md` to customize for your project.

## ⚙️ TDD Workflow

The installed configuration provides a complete 7-step TDD workflow:

1. **Design** (ui-designer) - Create design specification
2. **Mock** (mock-builder) - Build placeholder component
3. **Stories** (storybook-writer) - Generate Storybook stories
4. **🔴 Red** (e2e-tester) - Run tests (expected to fail)
5. **Implement** (frontend-coder) - Write production code
6. **🟢 Green** (e2e-tester) - Run tests (should pass)
7. **♻️ Refactor** (code-reviewer) - Review and improve

## 🛠️ Troubleshooting

### ".claude directory already exists"

```bash
# Option 1: Remove and reinstall
rm -rf .claude
bash install.sh

# Option 2: Manually merge
# Compare your existing .claude with the templates
```

### "Permission denied"

```bash
# Make the script executable
chmod +x install.sh
bash install.sh
```

### "base64: command not found"

This is rare, but if you encounter it:

```bash
# macOS (shouldn't be needed)
xcode-select --install

# Linux (Debian/Ubuntu)
sudo apt-get install coreutils

# Linux (RHEL/CentOS)
sudo yum install coreutils
```

## 🆚 Comparison with npm Package

| Feature | Shell Script | npm Package |
|---------|-------------|-------------|
| **Installation** | `curl \| bash` | `npx create-front-2025-assets-claude-code-tdd` |
| **Dependencies** | None (Bash only) | Node.js required |
| **Speed** | Very fast | Fast |
| **Size** | ~54KB | ~100KB+ |
| **Updates** | Manual re-run | Automatic with npx |
| **Best For** | CI/CD, minimal env | Development projects |

## 📝 How It Works

The script is self-extracting:

1. **Script Header**: Bash code that handles installation
2. **Separator**: `__ARCHIVE_BELOW__` marker
3. **Embedded Archive**: Base64-encoded tar.gz containing all templates

When you run it:
```bash
script.sh
    ↓
extracts embedded tar.gz
    ↓
decodes Base64
    ↓
extracts files to current directory
```

## 🔒 Security

Before running any script with `curl | bash`, you should:

1. **Inspect the script**:
   ```bash
   curl -sSL https://raw.githubusercontent.com/.../install.sh | less
   ```

2. **Download first, then run**:
   ```bash
   curl -sSL https://raw.githubusercontent.com/.../install.sh -o install.sh
   cat install.sh  # Review
   bash install.sh
   ```

3. **Verify source**: Only download from trusted repositories

## 📚 Additional Resources

- [Main README](./README.md) - Full documentation
- [npm Package](https://www.npmjs.com/package/create-front-2025-assets-claude-code-tdd)
- [Claude Code Documentation](https://docs.claude.com/claude-code)

## 🤝 Contributing

Found an issue with the shell script installer? Please report it in the main repository.

## 📄 License

MIT © SE Nishikawa

---

**Simple, Fast, No Dependencies! 🚀**
