const { spawn } = require('child_process');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const frontendUrl = 'http://localhost:3000';
const backendUrl = 'http://localhost:5000';

console.log('Starting Team App...');
console.log(`Frontend: ${frontendUrl}`);
console.log(`Backend: ${backendUrl}`);
console.log('Open the frontend URL in your browser.');
console.log('');

function run(name, cwd, command, args) {
  const child = spawn(command, args, {
    cwd,
    stdio: 'pipe',
    shell: process.platform === 'win32',
  });

  child.stdout.on('data', (chunk) => {
    process.stdout.write(`[${name}] ${chunk}`);
  });

  child.stderr.on('data', (chunk) => {
    process.stderr.write(`[${name}] ${chunk}`);
  });

  child.on('exit', (code) => {
    if (code !== 0) {
      console.error(`[${name}] exited with code ${code}`);
    }
  });

  child.on('error', (error) => {
    console.error(`[${name}] failed to start: ${error.message}`);
  });

  return child;
}

const backend = run('backend', path.join(rootDir, 'backend'), 'npm', ['start']);
const frontend = run('frontend', path.join(rootDir, 'frontend'), 'npm', ['start']);

function shutdown(signal) {
  [backend, frontend].forEach((child) => {
    if (!child.killed) {
      child.kill(signal);
    }
  });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
