// Checks the join form and writes the message. No page code in here, so it can be tested alone.

export const TOPICS = {
  student: ['Finding a mentor', 'Skills workshops', 'Internships and clerkships'],
  lawyer: ['Mentoring a student', 'Speaking on a panel', 'Offering an internship'],
  community: ['Talks about the law', 'Online updates', 'Volunteering'],
};
const ROLES = { student: 'a law student', lawyer: 'a practising lawyer', community: 'someone who wants to learn about the law' };

/** Returns one plain message for each field that needs fixing. */
export function check({ name, email, role, topics }) {
  const errors = {};
  if (!name.trim()) errors.name = 'Enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Enter an email address like name@example.com.';
  if (!Object.hasOwn(ROLES, role)) errors.role = 'Choose who you are.';
  else if (!topics.some(topic => TOPICS[role].includes(topic))) errors.topics = 'Choose at least one.';
  return errors;
}

export function write({ name, email, role, topics }) {
  const chosen = topics.filter(topic => TOPICS[role].includes(topic));
  return [`Hello Law Bridge Zambia,`, '', `My name is ${name.trim()} and I am ${ROLES[role]}.`, 'I am interested in:', ...chosen.map(topic => `- ${topic}`), '', `You can reach me at ${email.trim()}.`, '', name.trim()].join('\n');
}
