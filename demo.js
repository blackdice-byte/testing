#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🎯 Git User Switching System - Complete Workflow Demo');
console.log('=' .repeat(60));

function executeCommand(command, silent = false) {
    try {
        const result = execSync(command, { encoding: 'utf8', stdio: silent ? 'pipe' : 'inherit' });
        return result.trim();
    } catch (error) {
        if (!silent) {
            console.error(`❌ Command failed: ${command}`);
            console.error(error.message);
        }
        return null;
    }
}

function getCurrentGitUser() {
    const name = executeCommand('git config user.name', true);
    const email = executeCommand('git config user.email', true);
    return { name, email };
}

function loadConfig() {
    const configPath = path.join(__dirname, 'git-users.json');
    const configData = fs.readFileSync(configPath, 'utf8');
    return JSON.parse(configData);
}

function displayStep(step, description) {
    console.log(`\n📋 Step ${step}: ${description}`);
    console.log('-'.repeat(50));
}

function displayCurrentState() {
    const user = getCurrentGitUser();
    console.log(`👤 Current Git User: ${user.name} <${user.email}>`);

    const remotes = executeCommand('git remote -v', true);
    if (remotes) {
        console.log('🌐 Git Remotes:');
        console.log(remotes);
    }
}

// Demo Workflow
async function runDemo() {
    try {
        displayStep(1, 'Show Initial Configuration');
        const config = loadConfig();
        console.log('📄 Configured Users:');
        config.users.forEach((user, index) => {
            const indicator = index === config.currentIndex ? '👈 CURRENT' : '';
            console.log(`  ${index + 1}. ${user.name} <${user.email}> ${indicator}`);
        });

        displayStep(2, 'Display Current Git State');
        displayCurrentState();

        displayStep(3, 'Demonstrate Manual User Switching');
        console.log('🔄 Running manual user switch...');
        executeCommand('node switch-git-user.js');

        displayStep(4, 'Show State After Switch');
        displayCurrentState();

        displayStep(5, 'Demonstrate Multiple Switches (Full Cycle)');
        console.log('🔁 Cycling through all users...');

        const totalUsers = config.users.length;
        for (let i = 0; i < totalUsers; i++) {
            console.log(`\nSwitch ${i + 1}/${totalUsers}:`);
            executeCommand('node switch-git-user.js');

            // Brief pause for better readability
            await new Promise(resolve => setTimeout(resolve, 1000));
        }

        displayStep(6, 'Demonstrate Hook Integration');
        console.log('🎣 Testing Pre-Push Hook:');
        executeCommand('sh .husky/pre-push');

        console.log('\n🎣 Testing Post-Push Hook:');
        executeCommand('sh .husky/post-push');

        displayStep(7, 'Final State Verification');
        displayCurrentState();

        console.log('\n' + '='.repeat(60));
        console.log('🎉 Demo Complete!');
        console.log('');
        console.log('💡 Summary of what happened:');
        console.log('  • Showed configured users in git-users.json');
        console.log('  • Demonstrated manual user switching');
        console.log('  • Cycled through all configured users');
        console.log('  • Tested Husky pre-push and post-push hooks');
        console.log('  • Verified Git configuration after each switch');
        console.log('');
        console.log('🚀 How to use in practice:');
        console.log('  1. Configure your users in git-users.json');
        console.log('  2. Run "git push" - user will auto-switch before push');
        console.log('  3. Each subsequent push uses the next user account');
        console.log('  4. Users cycle automatically (1→2→3→1→2...)');
        console.log('');
        console.log('🛠️  Manual commands:');
        console.log('  • npm run switch-user  (manual switch)');
        console.log('  • git config user.name  (check current user)');
        console.log('  • git remote -v         (check remotes)');

    } catch (error) {
        console.error('❌ Demo failed:', error.message);
        process.exit(1);
    }
}

// Helper function to create a small delay
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Check if we're in a git repository
if (!fs.existsSync('.git')) {
    console.error('❌ Not in a Git repository. Please run this demo from a Git repository root.');
    process.exit(1);
}

// Check if required files exist
const requiredFiles = ['git-users.json', 'switch-git-user.js', '.husky/pre-push', '.husky/post-push'];
for (const file of requiredFiles) {
    if (!fs.existsSync(file)) {
        console.error(`❌ Required file missing: ${file}`);
        process.exit(1);
    }
}

// Run the demo
runDemo().catch(error => {
    console.error('❌ Demo error:', error);
    process.exit(1);
});
