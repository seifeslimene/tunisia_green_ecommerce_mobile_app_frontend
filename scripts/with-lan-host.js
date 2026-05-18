#!/usr/bin/env node
'use strict';

/**
 * Prepends ./node_modules/.bin to PATH and sets REACT_NATIVE_PACKAGER_HOSTNAME for LAN URLs.
 * Resolves Expo's CLI entry across SDK releases (embedded @expo/cli vs legacy expo/bin/cli).
 */

const fs = require('fs');
const { spawn } = require('child_process');
const path = require('path');
const os = require('os');

function pickLanAddress() {
  const nets = os.networkInterfaces();
  const candidates = [];
  for (const name of Object.keys(nets)) {
    for (const net of nets[name]) {
      const fam = net.family;
      const isIPv4 = fam === 'IPv4' || fam === 4;
      if (!isIPv4 || net.internal) continue;
      candidates.push({ name, address: net.address });
    }
  }
  if (candidates.length === 0) return null;
  const score = (addr) => {
    if (addr.startsWith('192.168.')) return 0;
    if (addr.startsWith('10.')) return 1;
    if (/^172\.(1[6-9]|2[0-9]|3[01])\./.test(addr)) return 2;
    return 3;
  };
  candidates.sort((a, b) => score(a.address) - score(b.address));
  return candidates[0].address;
}

function resolveExpoCliEntry(root) {
  const pkgPath = path.join(root, 'node_modules', 'expo', 'package.json');
  if (!fs.existsSync(pkgPath)) {
    throw new Error('expo package not found; run npm install in the frontend folder.');
  }
  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
  const expoBinField = pkg.bin && (pkg.bin.expo || pkg.bin['expo']);
  if (!expoBinField || typeof expoBinField !== 'string') {
    throw new Error('expo package.json has no "bin.expo" field.');
  }
  const rel = expoBinField.replace(/^\.\//, '');
  const entry = path.join(root, 'node_modules', 'expo', rel);
  if (!fs.existsSync(entry)) {
    const withJs = entry + '.js';
    if (fs.existsSync(withJs)) return withJs;
    throw new Error('Expo CLI entry missing at ' + entry);
  }
  return entry;
}

const root = path.join(__dirname, '..');
const bin = path.join(root, 'node_modules', '.bin');
const sep = path.delimiter;
const pathKey = process.platform === 'win32' ? 'Path' : 'PATH';
const mergedPath = [bin, process.env[pathKey] || process.env.PATH || '']
  .filter(Boolean)
  .join(sep);
process.env[pathKey] = mergedPath;
process.env.PATH = mergedPath;

const args = process.argv.slice(2);
const wantsLocalhost = args.some(
  (a) => a === '--localhost' || a.startsWith('--localhost='),
);

if (!wantsLocalhost) {
  const ip = pickLanAddress();
  if (ip) {
    process.env.REACT_NATIVE_PACKAGER_HOSTNAME = ip;
    process.env.EXPO_PACKAGER_HOSTNAME = ip;
    console.error('[expo-dev] REACT_NATIVE_PACKAGER_HOSTNAME=' + ip);
  } else {
    console.warn(
      '[expo-dev] No LAN IPv4 found; Expo may show exp://127.0.0.1.',
    );
  }
}

if (!process.env.EXPO_USE_BETA_CLI) {
  process.env.EXPO_USE_BETA_CLI = '1';
}

if (!process.env.EXPO_DEVTOOLS_LISTEN_ADDRESS) {
  process.env.EXPO_DEVTOOLS_LISTEN_ADDRESS = '0.0.0.0';
}

let expoCliEntry;
try {
  expoCliEntry = resolveExpoCliEntry(root);
} catch (e) {
  console.error(e.message);
  process.exit(1);
}

const child = spawn(process.execPath, [expoCliEntry, ...args], {
  stdio: 'inherit',
  env: process.env,
  cwd: root,
  windowsHide: true,
});

child.on('exit', (code, signal) => {
  if (signal) process.kill(process.pid, signal);
  process.exit(code === null ? 1 : code);
});
