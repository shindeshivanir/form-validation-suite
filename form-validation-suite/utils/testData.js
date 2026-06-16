// All test data used across the form validation suite.
// Keeping data separate from tests makes it easy to update
// without touching the test logic.

const USERS = {
  valid: { username: 'standard_user', password: 'secret_sauce' },
  locked: { username: 'locked_out_user', password: 'secret_sauce' },
};

// Various invalid login combinations to test error messages
const INVALID_LOGINS = [
  { username: '',               password: '',               description: 'both fields empty' },
  { username: 'standard_user', password: '',               description: 'missing password' },
  { username: '',               password: 'secret_sauce',  description: 'missing username' },
  { username: 'wrong_user',    password: 'wrong_pass',     description: 'wrong credentials' },
  { username: 'standard_user', password: 'wrong_pass',     description: 'wrong password only' },
];

// Valid checkout information
const CHECKOUT = {
  valid: { firstName: 'Shivani', lastName: 'Shinde', postalCode: '411001' },
};

// Invalid checkout combinations to test field-level validation
const INVALID_CHECKOUT = [
  { firstName: '',        lastName: 'Shinde',  postalCode: '411001', description: 'missing first name' },
  { firstName: 'Shivani', lastName: '',        postalCode: '411001', description: 'missing last name' },
  { firstName: 'Shivani', lastName: 'Shinde',  postalCode: '',       description: 'missing postal code' },
];

module.exports = { USERS, INVALID_LOGINS, CHECKOUT, INVALID_CHECKOUT };
