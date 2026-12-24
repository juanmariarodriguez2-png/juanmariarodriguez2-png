/**
 * Static profile content.
 *
 * Everything that is not pulled from the GitHub API lives here, so editing the
 * profile text never requires touching the rendering code. After changing it,
 * run `npm run generate` (or wait for the daily Action) to rebuild the SVGs.
 */

export const LOGIN = 'juanrde';

/** Rendered as `juan@github ~ $ <command>` at the top of every window. */
export const PROMPT = { user: 'juan', host: 'github', path: '~' };

export const intro = {
  greeting: "Hi, I'm Juan 👋",
  role: 'Economics + Data Science student at CUNEF Universidad (Madrid)',
  founder: 'PayPeek',
  creator: 'Brainplug',
  pitch:
    'I work where economic reasoning meets data: understanding the question first, ' +
    'then building the analysis (or the tool) behind it myself.',
};

export const building = [
  {
    name: 'PayPeek',
    url: 'paypeek.es',
    summary: 'An open, anonymous database of internships in Spain: pay, job offers afterwards, real work vs. filler and what interns learn.',
  },
  {
    name: 'Brainplug',
    url: 'brainplug.app',
    summary: 'An open-source second brain: it turns your chats, notes and files into a 3D map you can explore and a memory your AI assistants can use. Windows, Mac and Linux.',
  },
];

export const projects = [
  {
    name: 'Veredicto',
    what: 'LaLiga forecasts sealed before kick-off; backtest on 12,457 matches',
    tools: 'Python',
  },
  {
    name: 'Brainplug',
    what: 'Open-source second brain for you and your AI assistants',
    tools: 'Python, JavaScript',
  },
  {
    name: 'Hospital Operations Analysis',
    what: '2,700 simulated stays: length of stay, cost, payer margin',
    tools: 'R',
  },
  {
    name: 'Microeconomics Question Bank',
    what: 'Exam-practice web app for a class of 64 students',
    tools: 'Supabase, PostgreSQL',
  },
  {
    name: 'Boeing (BA) Return Analysis',
    what: 'Monthly returns 2000–2026: fat tails, S&P 500 correlation',
    tools: 'R, Excel',
  },
  {
    name: 'Is It Worth What They Score?',
    what: 'Do NBA teams pay proportionally for points? 16 seasons',
    tools: 'Tableau',
  },
  {
    name: "Ballon d'Or 2026 Model",
    what: 'Weighted index of the 30 nominees; its top pick won',
    tools: 'R',
  },
  {
    name: '3D-Printed Prosthetic Hand',
    what: 'e-NABLE Raptor Reloaded: first test prototype assembled',
    tools: '3D printing',
  },
];

/** Brand colours match the shields.io badges of the original README. */
export const stack = [
  { name: 'Python', color: '#3776AB' },
  { name: 'R', color: '#276DC3' },
  { name: 'SQL', color: '#4479A1' },
  { name: 'JavaScript', color: '#F1E05A' },
  { name: 'Tableau', color: '#E97627' },
  { name: 'Excel', color: '#217346' },
  { name: 'Supabase', color: '#3FCF8E' },
];

/** Each entry is one log line: [level, segments]. */
export const beforeUniversity = [
  ['info', [['t', 'Founded '], ['a bo', 'Veldor Time'], ['t', ', an independent watch brand I ran for two years.']]],
  ['info', [['t', 'Sourcing, hand assembly, photography, website, sales and shipping.']]],
  ['done', [['t', '~72 units sold.']]],
];

export const contact = [
  { key: 'linkedin', value: 'linkedin.com/in/juan-rodriguez-cunef', href: 'https://www.linkedin.com/in/juan-rodriguez-cunef' },
  { key: 'web', value: 'paypeek.es', href: 'https://paypeek.es' },
  { key: 'code', value: 'brainplug.app', href: 'https://brainplug.app' },
  { key: 'email', value: 'juanmaria.rodriguezestrada@gmail.com', href: 'mailto:juanmaria.rodriguezestrada@gmail.com' },
  { key: 'status', value: 'Open to summer 2027 internships in economics, markets and data.' },
];

/** Languages to leave out of the neofetch language breakdown (e.g. 'HTML'). */
export const excludedLanguages = ['HTML'];
