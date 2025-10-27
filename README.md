# Automated Git User Switching with Husky

This project implements an automated Git user account switching system using Husky hooks. Every time you push to a repository, the system automatically cycles through a list of configured Git user accounts.

## Features

- ✅ Automatic user switching on every `git push`
- ✅ Configurable list of Git user accounts
- ✅ Verification of user switching and remote repositories
- ✅ Manual user switching capability
- ✅ Pre-push and post-push hooks for complete workflow control

## Setup

### 1. Dependencies

The project uses Husky for Git hooks management:

```bash
npm install --save-dev husky
npm run prepare
```

### 2. Configure User Accounts

Edit the `git-users.json` file to add your GitHub accounts:

```json
{
  "users": [
    {
      "name": "blackdice-byte",
      "email": "eghoiazibapu@gmail.com"
    },
    {
      "name": "your-second-account",
      "email": "second@example.com"
    },
    {
      "name": "your-third-account",
      "email": "third@example.com"
    }
  ],
  "currentIndex": 0
}
```

**Important**: Replace the example accounts with your actual GitHub usernames and email addresses.

## Usage

### Automatic Switching (Recommended)

The system automatically switches users when you push:

```bash
git add .
git commit -m "Your commit message"
git push origin main
```

**What happens:**
1. **Pre-push hook** runs and switches to the next user in the list
2. The push proceeds with the new user account
3. **Post-push hook** runs and shows verification information

### Manual Switching

You can also manually switch users without pushing:

```bash
npm run switch-user
```

Or directly:

```bash
node switch-git-user.js
```

## How It Works

### File Structure

```
├── .husky/
│   ├── pre-push          # Hook that runs before each push
│   └── post-push         # Hook that runs after each push
├── git-users.json        # Configuration file with user accounts
├── switch-git-user.js    # Main switching logic
└── package.json          # Project configuration
```

### User Cycling Logic

- The system maintains a `currentIndex` in `git-users.json`
- Each push increments the index to the next user
- When it reaches the end of the list, it cycles back to the first user

### Git Configuration

For each user switch, the system runs:

```bash
git config user.name "username"
git config user.email "email@example.com"
```

## Output Example

When you push, you'll see output like this:

```
🚀 Pre-push hook: Switching Git user account...
🔄 Switching Git user account...
📝 Current user: blackdice-byte <eghoiazibapu@gmail.com>
🔀 Switching to: user2-github <user2@example.com>

🔍 Verifying Git configuration:
✅ Active user: user2-github <user2@example.com>

🌐 Git remotes:
origin  https://github.com/username/repo.git (fetch)
origin  https://github.com/username/repo.git (push)

✨ Git user switched successfully!
✅ Git user switched successfully, proceeding with push...

[Push output...]

📤 Post-push hook: Push completed successfully!
👤 Current Git user after push:
user2-github
user2@example.com
📋 Last commit info:
  Commit: abc1234
  Author: user2-github <user2@example.com>
  Date: 2024-01-15
  Message: Your commit message

✅ Post-push verification complete!
```

## Troubleshooting

### Hook Not Running

If the hooks aren't running, ensure they're executable:

```bash
chmod +x .husky/pre-push .husky/post-push
```

### Configuration Issues

- Verify `git-users.json` has valid JSON syntax
- Ensure user accounts exist and email addresses are correct
- Check that Git is properly installed and configured

### Manual Reset

To manually set a specific user:

```bash
git config user.name "your-username"
git config user.email "your-email@example.com"
```

### Check Current User

To see the currently active Git user:

```bash
git config user.name
git config user.email
```

## Security Notes

- The `git-users.json` file contains email addresses - consider adding it to `.gitignore` if using sensitive information
- This system only changes the local Git configuration for commits
- Ensure all configured accounts have proper access to your repositories

## Customization

### Adding More Users

Simply add more user objects to the `users` array in `git-users.json`:

```json
{
  "users": [
    // ... existing users
    {
      "name": "new-account",
      "email": "new@example.com"
    }
  ],
  "currentIndex": 0
}
```

### Modifying Hook Behavior

You can edit the hook scripts in `.husky/` directory:
- `pre-push` - Runs before push
- `post-push` - Runs after push

## Commands Reference

| Command | Description |
|---------|-------------|
| `npm run switch-user` | Manually switch to next user |
| `git config user.name` | Show current Git username |
| `git config user.email` | Show current Git email |
| `git remote -v` | Show repository remotes |
| `git log -1 --oneline` | Show last commit |

---

**Note**: This system modifies your local Git configuration. Make sure you understand the implications and test thoroughly before using in production environments.