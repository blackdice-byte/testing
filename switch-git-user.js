#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const CONFIG_FILE = path.join(__dirname, 'git-users.json');

function loadConfig() {
    try {
        const configData = fs.readFileSync(CONFIG_FILE, 'utf8');
        return JSON.parse(configData);
    } catch (error) {
        console.error('Error reading git-users.json:', error.message);
        process.exit(1);
    }
}

function saveConfig(config) {
    try {
        fs.writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 2), 'utf8');
    } catch (error) {
        console.error('Error saving git-users.json:', error.message);
        process.exit(1);
    }
}

function executeCommand(command) {
    try {
        const result = execSync(command, { encoding: 'utf8', stdio: 'pipe' });
        return result.trim();
    } catch (error) {
        console.error(`Error executing command "${command}":`, error.message);
        return null;
    }
}

function switchGitUser() {
    console.log('🔄 Switching Git user account...');

    const config = loadConfig();

    if (!config.users || config.users.length === 0) {
        console.error('❌ No users found in git-users.json');
        process.exit(1);
    }

    // Get current user (before switching)
    const currentUser = config.users[config.currentIndex];

    // Calculate next index (cycle through users)
    const nextIndex = (config.currentIndex + 1) % config.users.length;
    const nextUser = config.users[nextIndex];

    console.log(`📝 Current user: ${currentUser.name} <${currentUser.email}>`);
    console.log(`🔀 Switching to: ${nextUser.name} <${nextUser.email}>`);

    // Set Git configuration for the new user
    const setNameResult = executeCommand(`git config user.name "${nextUser.name}"`);
    const setEmailResult = executeCommand(`git config user.email "${nextUser.email}"`);

    if (setNameResult === null || setEmailResult === null) {
        console.error('❌ Failed to set Git configuration');
        process.exit(1);
    }

    // Update the current index in config
    config.currentIndex = nextIndex;
    saveConfig(config);

    // Verify the change
    console.log('\n🔍 Verifying Git configuration:');
    const currentName = executeCommand('git config user.name');
    const currentEmail = executeCommand('git config user.email');

    if (currentName && currentEmail) {
        console.log(`✅ Active user: ${currentName} <${currentEmail}>`);
    }

    // Show remote repositories
    console.log('\n🌐 Git remotes:');
    const remotes = executeCommand('git remote -v');
    if (remotes) {
        console.log(remotes);
    }

    console.log('\n✨ Git user switched successfully!');
}

// Run the switch if this script is executed directly
if (require.main === module) {
    switchGitUser();
}

module.exports = { switchGitUser };
