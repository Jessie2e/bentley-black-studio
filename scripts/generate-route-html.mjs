import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';

const dist = join(process.cwd(), 'dist');
const home = await readFile(join(dist, 'index.html'), 'utf8');
const base = 'https://bentley-black-studio.vercel.app';
const homeTitle = 'The Bentley Black Studio | Vocal &amp; Musical Theatre Coaching in Memphis, TN';
const homeDescription = 'Vocal performance, acting-through-song, and musical theatre coaching in Memphis, Tennessee with Broadway tour and NYC veteran Bentley Black.';
const routes = {
  about: ['About Bentley Black | Memphis Performing Arts Coach &amp; Theatre Artist', 'Meet Bentley Black: University of Alabama Musical Theatre alumnus, NYC veteran (Queen’s We Will Rock You National Tour, The Marvelous Mrs. Maisel), and Memphis coach.'],
  coaching: ['Performing Arts Coaching Disciplines | The Bentley Black Studio Memphis', 'Explore individualized vocal technique, acting-through-song audition prep, and musical theatre dance coaching in Memphis, Tennessee.'],
  book: ['Inquire About Coaching | The Bentley Black Studio — Memphis, TN', 'Ask Bentley Black about vocal performance and musical theatre coaching availability in Memphis, Tennessee.'],
  contact: ['Student Inquiry &amp; Contact | The Bentley Black Studio — Memphis, TN', 'Submit a student inquiry for vocal lessons, acting-through-song, or musical theatre coaching in Memphis, Tennessee. Reach Bentley Black Studio directly.'],
};
const escapeAttribute = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
for (const [route, [title, description]] of Object.entries(routes)) {
  const routeUrl = `${base}/${route}`;
  const html = home
    .replaceAll(homeTitle, title)
    .replaceAll(homeDescription, escapeAttribute(description))
    .replaceAll(`href="${base}/"`, `href="${routeUrl}"`)
    .replaceAll(`content="${base}/"`, `content="${routeUrl}"`);
  const directory = join(dist, route);
  await mkdir(directory, { recursive: true });
  await writeFile(join(directory, 'index.html'), html);
}
