// data/store.js
// Shared temporary (in-memory) data for Phase 2. No MongoDB yet.
// Everything here is lost when the server restarts.

// Member 2 OWNS this array: the Register page adds new users to it.
// Agreed user fields: id, name, email, password, role.
const users = [
  // PLACEHOLDER TEST USER (added by Member 3 so Login can be tested
  // before Member 2's Register page is merged). Delete it when the team wants.
  {
    id: 1,
    name: 'Test User',
    email: 'test@example.com',
    password: 'password123',
    role: 'user'
  }
];

module.exports = { users };
