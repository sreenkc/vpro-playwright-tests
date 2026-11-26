import fs from 'fs';
import path from 'path';

export function getCredentials(): { username: string; password: string } {
  const environmentUsername = process.env.VPRO_USERNAME;
  const environmentPassword = process.env.VPRO_PASSWORD;

  if (environmentUsername && environmentPassword) {
    return { username: environmentUsername, password: environmentPassword };
  }

  const envPath = path.resolve(process.cwd(), '../FastAPI/.env');

  if (!fs.existsSync(envPath)) {
    throw new Error(`Credential file not found: ${envPath}`);
  }

  const values = Object.fromEntries(
    fs
      .readFileSync(envPath, 'utf8')
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith('#'))
      .map((line) => {
        const separator = line.indexOf('=');
        return [
          line.slice(0, separator).trim(),
          line.slice(separator + 1).trim(),
        ];
      })
      .filter(([key]) => key),
  );

  const username = values.username;
  const password = values.password;

  if (!username || !password) {
    throw new Error('Missing username/password in FastAPI/.env');
  }

  return { username, password };
}

export const invalidCredentials = {
  username: 'invalid.student@example.com',
  password: 'incorrect-password-123',
};
