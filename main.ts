// Git User Switching Test Application
// This file is used to test the automated Git user switching functionality

console.log("🚀 Git User Switching Test Application");

interface GitUser {
  name: string;
  email: string;
}

class GitUserManager {
  private users: GitUser[];
  private currentIndex: number;

  constructor(users: GitUser[], currentIndex: number = 0) {
    this.users = users;
    this.currentIndex = currentIndex;
  }

  getCurrentUser(): GitUser {
    return this.users[this.currentIndex];
  }

  getNextUser(): GitUser {
    const nextIndex = (this.currentIndex + 1) % this.users.length;
    return this.users[nextIndex];
  }

  switchToNextUser(): GitUser {
    this.currentIndex = (this.currentIndex + 1) % this.users.length;
    return this.getCurrentUser();
  }

  getAllUsers(): GitUser[] {
    return [...this.users];
  }
}

// Example usage
const testUsers: GitUser[] = [
  { name: "blackdice-byte", email: "eghoiazibapu@gmail.com" },
  { name: "user2-github", email: "user2@example.com" },
  { name: "user3-dev", email: "user3@example.com" },
];

const userManager = new GitUserManager(testUsers);

console.log("Current user:", userManager.getCurrentUser());
console.log("Next user will be:", userManager.getNextUser());

// Test the switching functionality
console.log("\n🔄 Testing user switching:");
for (let i = 0; i < 5; i++) {
  const switchedUser = userManager.switchToNextUser();
  console.log(`Switch ${i + 1}: ${switchedUser.name} <${switchedUser.email}>`);
}

console.log("\n✅ Git User Switching Test Complete!");
