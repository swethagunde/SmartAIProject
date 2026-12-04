import { spawn } from 'node:child_process';
import path from 'node:path';

const root = process.cwd();
const services = [
  ['backend', path.join(root, 'backend'), [path.join(root, 'backend', 'node_modules', 'nodemon', 'bin', 'nodemon.js'), 'server.js']],
  ['frontend', path.join(root, 'frontend'), [path.join(root, 'frontend', 'node_modules', 'vite', 'bin', 'vite.js')]]
];

let stopping = false;
const children = services.map(([name, cwd, args]) => {
  console.log(`Starting ${name}...`);
  const child = spawn(process.execPath, args, { cwd, stdio: 'inherit' });
  child.on('error', error => {
    console.error(`Could not start ${name}: ${error.message}`);
    stop(1);
  });
  child.on('exit', code => {
    if (!stopping) {
      console.log(`${name} stopped.`);
      stop(code || 0);
    }
  });
  return child;
});

function stop(code = 0) {
  if (stopping) return;
  stopping = true;
  process.exitCode = code;
  children.forEach(child => child.kill());
}

process.on('SIGINT', () => stop());
process.on('SIGTERM', () => stop());
