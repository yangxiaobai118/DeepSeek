import readline from 'node:readline';
import crypto from 'node:crypto';
import { promises as dns } from 'node:dns';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn, spawnSync } from 'node:child_process';
import { loadConfig, validateConfig } from './config.js';
import { runDoctor, formatDoctor } from './doctor.js';
import { buildPlan, applyPlan, formatPlan } from './apply.js';
import { analyzePorts } from './ports.js';
import { resolveUsers } from './users.js';
import { certStatus, issue, normalizeCerts, providerAvailable, ensureCertbot } from './certs.js';
import { listBackups, createBackup, restoreBackup } from './backups.js';
import { collectAlerts } from './alerts.js';
import { normalizeNodes } from './nodes.js';
import { syncUnitPorts } from './units.js';
import { isPlaceholderAddress, normalizeBasePath } from './util.js';
import { version } from './version.js';
import { installXray, uninstallXray, installSingbox, uninstallSingbox, installNginx, uninstallNginx, isRoot } from './cores.js';

/**
 * Terminal menu, modelled on the 3x-ui management script: boxed sections,
 * numbered actions, live status footer. Everything it does is the same code
 * the CLI and the panel call, so behaviour cannot drift.
 */

const UI_UNIT = process.env.UNIPROXY_UI_UNIT || 'uniproxy-ui';
function unitDir() { return process.env.UNIPROXY_UNIT_DIR || '/etc/systemd/system'; }
const CORE_UNITS = { xray: 'xray', singbox: 'sing-box', nginx: 'nginx' };
const WIDTH = 46;

const COLOR = (Boolean(process.stdout.isTTY) || process.env.FORCE_COLOR === '1') && !process.env.NO_COLOR;
const GREEN = COLOR ? '\x1b[32m' : '';
const BRIGHT = COLOR ? '\x1b[92m' : '';
const YELLOW = COLOR ? '\x1b[33m' : '';
const RED = COLOR ? '\x1b[31m' : '';
const RESET = COLOR ? '\x1b[0m' : '';

const INSTALL_URL = 'https://raw.githubusercontent.com/yangxiaobai118/DeepSeek/feature/uniproxy/uniproxy/install.sh';

function isSea() {
  try {
    const sea = process.getBuiltinModule && process.getBuiltinModule('node:sea');
    return Boolean(sea && sea.isSea && sea.isSea());
  } catch (e) {
    return false;
  }
}

function run(command) {
  const res = spawnSync(command, { shell: true, timeout: 20000, encoding: 'utf8' });
  return { ok: res.status === 0, output: String((res.stdout || '') + (res.stderr || '')).trim(), error: res.error ? res.error.code : null };
}

function unitState(unit) {
  const res = run('systemctl is-active ' + unit);
  if (res.error) return 'unknown';
  const text = String(res.output || '').trim();
  if (!text) return 'unknown';
  if (/failed to|no such file|not-found/i.test(text)) return 'not-found';
  const first = text.split('\n')[0].trim();
  return first || 'unknown';
}

function unitEnabled(unit) {
  const res = run('systemctl is-enabled ' + unit);
  if (res.error) return 'unknown';
  const text = String(res.output || '').trim();
  if (!text || /failed to get unit file state|no such file|not-found/i.test(text)) return 'not-found';
  return text.split('\n')[0].trim();
}

/** Terminal columns used by one code point: CJK and fullwidth forms take 2. */
function charWidth(ch) {
  const code = ch.codePointAt(0);
  const wide =
    (code >= 0x1100 && code <= 0x115f) ||
    (code >= 0x2e80 && code <= 0xa4cf) ||
    (code >= 0xac00 && code <= 0xd7a3) ||
    (code >= 0xf900 && code <= 0xfaff) ||
    (code >= 0xfe30 && code <= 0xfe6f) ||
    (code >= 0xff00 && code <= 0xff60) ||
    (code >= 0xffe0 && code <= 0xffe6);
  return wide ? 2 : 1;
}

function dispWidth(s) {
  let w = 0;
  for (const ch of String(s)) w += charWidth(ch);
  return w;
}

function pad(text, width) {
  let s = String(text);
  let w = dispWidth(s);
  while (w > width) { s = Array.from(s).slice(0, -1).join(''); w = dispWidth(s); }
  return s + ' '.repeat(width - w);
}

function colorMenuItem(text) {
  const match = String(text).match(/^([0-9A-Za-z]+\.)\s/);
  if (!match) return text;
  return GREEN + match[1] + RESET + ' ' + String(text).slice(match[0].length);
}

export function box(title, lines) {
  const out = [];
  const dashes = Math.max(0, WIDTH - 3 - dispWidth(title) - 2);
  out.push(GREEN + '┌─ ' + RESET + BRIGHT + title + RESET + GREEN + ' ' + '─'.repeat(dashes) + '┐' + RESET);
  for (const line of lines) {
    out.push(GREEN + '│' + RESET + ' ' + colorMenuItem(pad(line, WIDTH - 3)) + GREEN + '│' + RESET);
  }
  out.push(GREEN + '└' + '─'.repeat(WIDTH - 2) + '┘' + RESET);
  return out.join('\n');
}

function colorState(value) {
  let text = String(value || 'unknown');
  if (text === 'not-found') text = '未安装';
  if (/^(active|enabled|running)/.test(text)) return GREEN + text + RESET;
  if (/^(activating|reloading|not installed|未安装|deactivating|unknown|static|masked|indirect)/.test(text)) return YELLOW + text + RESET;
  if (/^(inactive|failed|disabled)/.test(text)) return RED + text + RESET;
  return text;
}

function paintLines(text) {
  if (!COLOR) return String(text);
  return String(text).split('\n').map(function (line) {
    if (/^(ERROR|FAIL|错误|失败|执行失败|无效选项|无法读取|证书不可读)/.test(line)) return RED + line + RESET;
    if (/^(WARN|警告)/.test(line)) return YELLOW + line + RESET;
    if (/^(OK|成功|已)/.test(line)) return GREEN + line + RESET;
    return line;
  }).join('\n');
}

function readCfg(cfgPath) {
  const loaded = loadConfig(cfgPath);
  return loaded;
}

export function renderMenu(ctx) {
  const sections = buildMenu(ctx);
  const parts = [];
  parts.push(box('u-ui · uniproxy v' + version(), ['0. 退出菜单 (Exit)']));
  for (const section of sections) {
    parts.push(box(section.title, section.items.map(function (i) { return i.key + '. ' + i.label; })));
  }
  let cfg = null;
  try { cfg = readCfg(ctx.configPath).config; } catch (e) { /* unreadable config */ }
  const uiState = unitState(UI_UNIT);
  const coreLine = Object.keys(CORE_UNITS).map(function (k) { return CORE_UNITS[k] + ': ' + colorState(unitState(CORE_UNITS[k])); }).join('   ');
  const footer = [
    '面板状态: ' + colorState(uiState) + '   开机自启: ' + colorState(unitEnabled(UI_UNIT)),
    '配置文件: ' + (cfg ? ctx.configPath : '(读取失败)'),
    coreLine,
  ];
  parts.push(footer.join('\n'));
  return parts.join('\n\n');
}

export function buildMenu(ctx) {
  const withCfg = async function (fn) {
    let loaded;
    try { loaded = readCfg(ctx.configPath); } catch (e) { ctx.io.print('无法读取配置: ' + e.message); return; }
    await fn(loaded.config, loaded.path);
  };

  const install = [
    { key: '1', label: '安装到系统路径 (Install)', run: function () { return installSystem(ctx); } },
    { key: '2', label: '卸载系统安装 (Uninstall)', run: function () { return uninstallSystem(ctx); } },
    { key: '3', label: '初始化向导 (Setup)', run: function () { return runSetupItem(ctx); } },
    { key: '4', label: '更新到最新版本 (Update)', run: function () { return updateSystem(ctx); } },
  ];

  const panel = [
    { key: '5', label: '查看当前设置 (Check Current Settings)', run: function () { return withCfg(showSettings(ctx)); } },
    { key: '6', label: '修改面板端口 (Change Panel Port)', run: function () { return withCfg(changePort(ctx)); } },
    { key: '7', label: '修改访问路径 (Change Base Path)', run: function () { return withCfg(changeBasePath(ctx)); } },
    { key: '8', label: '重置账号密码 (Reset Password)', run: function () { return withCfg(resetPassword(ctx)); } },
    { key: '9', label: '新增只读账号 (Add Viewer)', run: function () { return withCfg(addViewer(ctx)); } },
  ];

  const service = [
    { key: '10', label: '安装服务单元 (Install Units)', run: function () { return installService(ctx); } },
    { key: '11', label: '卸载服务单元 (Uninstall Units)', run: function () { return uninstallService(ctx); } },
    { key: '12', label: '启动面板 (Start Panel)', run: function () { return systemctl(ctx, 'start'); } },
    { key: '13', label: '停止面板 (Stop Panel)', run: function () { return systemctl(ctx, 'stop'); } },
    { key: '14', label: '重启面板 (Restart Panel)', run: function () { return systemctl(ctx, 'restart'); } },
    { key: '15', label: '查看状态 (All Unit Status)', run: function () { return showStatus(ctx); } },
    { key: '16', label: '查看日志 (Logs by Unit)', run: function () { return showLogs(ctx); } },
    { key: '17', label: '启用开机自启 (Enable Autostart)', run: function () { return systemctl(ctx, 'enable'); } },
    { key: '18', label: '关闭开机自启 (Disable Autostart)', run: function () { return systemctl(ctx, 'disable'); } },
  ];

  const config = [
    { key: '19', label: '校验配置 (Validate Config)', run: function () { return withCfg(runValidate(ctx)); } },
    { key: '20', label: '预检 (Doctor)', run: function () { return withCfg(runDoctorItem(ctx)); } },
    { key: '21', label: '生成并下发 (Apply)', run: function () { return withCfg(runApply(ctx)); } },
    { key: '22', label: '立即备份配置 (Backup Config)', run: function () { return withCfg(doBackup(ctx)); } },
    { key: '23', label: '恢复备份 (Restore Backup)', run: function () { return withCfg(restorePicker(ctx)); } },
  ];

  const cores = [
    { key: '24', label: '重启 xray (Restart Xray)', run: function () { return coreAction(ctx, 'xray', 'restart'); } },
    { key: '25', label: '重启 sing-box (Restart Sing-box)', run: function () { return coreAction(ctx, 'singbox', 'restart'); } },
    { key: '26', label: '重启 nginx (Restart Nginx)', run: function () { return coreAction(ctx, 'nginx', 'restart'); } },
    { key: '27', label: '停止 xray (Stop Xray)', run: function () { return coreAction(ctx, 'xray', 'stop'); } },
    { key: '28', label: '停止 sing-box (Stop Sing-box)', run: function () { return coreAction(ctx, 'singbox', 'stop'); } },
    { key: '29', label: '停止 nginx (Stop Nginx)', run: function () { return coreAction(ctx, 'nginx', 'stop'); } },
    { key: '30', label: '启动 xray (Start Xray)', run: function () { return coreAction(ctx, 'xray', 'start'); } },
    { key: '31', label: '启动 sing-box (Start Sing-box)', run: function () { return coreAction(ctx, 'singbox', 'start'); } },
    { key: '32', label: '启动 nginx (Start Nginx)', run: function () { return coreAction(ctx, 'nginx', 'start'); } },
    { key: '33', label: '安装/升级 xray (Install / Upgrade Xray)', run: function () { return coreInstall(ctx, 'xray'); } },
    { key: '34', label: '卸载 xray (Uninstall Xray)', run: function () { return coreUninstall(ctx, 'xray'); } },
    { key: '35', label: '安装/升级 sing-box (Install/Upgrade)', run: function () { return coreInstall(ctx, 'singbox'); } },
    { key: '36', label: '卸载 sing-box (Uninstall Sing-box)', run: function () { return coreUninstall(ctx, 'singbox'); } },
    { key: '37', label: '安装/升级 nginx (Install/Upgrade)', run: function () { return coreInstall(ctx, 'nginx'); } },
    { key: '38', label: '卸载 nginx (Uninstall Nginx)', run: function () { return coreUninstall(ctx, 'nginx'); } },
  ];

  const extra = [
    { key: '39', label: '证书状态 (Certificate Status)', run: function () { return withCfg(showCert(ctx)); } },
    { key: '40', label: '申请 / 续期证书 (Issue / Renew Cert)', run: function () { return withCfg(issueCert(ctx)); } },
    { key: '41', label: '查看告警 (Check Alerts)', run: function () { return withCfg(showAlerts(ctx)); } },
    { key: '42', label: '节点列表 (List Nodes)', run: function () { return withCfg(showNodes(ctx)); } },
    { key: '43', label: '设置探测回落 (Fallback Site)', run: function () { return withCfg(changeFallback(ctx)); } },
  ];

  return [
    { title: '安装 (Install)', items: install },
    { title: '面板 (Panel)', items: panel },
    { title: '服务 (Service)', items: service },
    { title: '配置 (Config)', items: config },
    { title: '内核 (Cores)', items: cores },
    { title: '其他 (Other)', items: extra },
  ];
}

function posix(s) { return String(s).replace(/\\/g, '/'); }

function pjoin(...parts) { return path.posix.join.apply(path.posix, parts.map(posix)); }

function pkgRoot() {
  const url = import.meta.url;
  if (!url) throw new Error('source tree is not available in this build');
  return path.resolve(path.dirname(fileURLToPath(url)), '..');
}

function paths() {
  return {
    prefix: process.env.UNIPROXY_PREFIX || '/usr/local/uniproxy',
    binDir: process.env.UNIPROXY_BIN_DIR || '/usr/local/bin',
    etcDir: process.env.UNIPROXY_ETC_DIR || (process.env.UNIPROXY_PREFIX ? path.join(process.env.UNIPROXY_PREFIX, 'etc') : '/etc/uniproxy'),
    unitDir: unitDir(),
  };
}

/** Describe a system install without touching the filesystem. */
export function installPlan(opts = {}) {
  const p = Object.assign(paths(), opts);
  const sea = opts.sea != null ? Boolean(opts.sea) : isSea();
  const root = opts.sourceDir || (sea ? null : pkgRoot());
  const configPath = pjoin(p.etcDir, 'config.json');
  const exe = opts.exe || (sea ? pjoin(p.prefix, 'uniproxy') : ('node ' + pjoin(p.prefix, 'src', 'index.js')));
  const launchers = {};
  if (sea) {
    launchers[pjoin(p.binDir, 'uniproxy')] = '#!/bin/sh\n# uniproxy launcher\nexec "' + pjoin(p.prefix, 'uniproxy') + '" "$@"\n';
    launchers[pjoin(p.binDir, 'u-ui')] = '#!/bin/sh\n# uniproxy menu launcher\nexec "' + pjoin(p.prefix, 'uniproxy') + '" menu "$@"\n';
  } else {
    launchers[pjoin(p.binDir, 'uniproxy')] = '#!/bin/sh\n# uniproxy launcher\nexec node "' + pjoin(p.prefix, 'src', 'index.js') + '" "$@"\n';
    launchers[pjoin(p.binDir, 'u-ui')] = '#!/bin/sh\n# uniproxy menu launcher\nexec node "' + pjoin(p.prefix, 'src', 'u-ui.js') + '" "$@"\n';
  }
  return {
    prefix: p.prefix,
    binDir: p.binDir,
    etcDir: p.etcDir,
    unitDir: p.unitDir,
    configPath: configPath,
    sourceDir: root,
    binary: sea ? process.execPath : null,
    copy: sea ? [] : ['src', 'package.json', 'README.md', 'CHANGELOG.md', 'DISCLAIMER.md', 'LICENSE', 'config.example.json'],
    launchers: launchers,
    units: unitFiles({ configPath: configPath, exe: exe }),
  };
}

export async function installSystem(ctx) {
  const plan = installPlan();
  ctx.io.print('目标目录: ' + plan.prefix);
  try {
    fs.mkdirSync(plan.prefix, { recursive: true });
    if (plan.binary) {
      const target = pjoin(plan.prefix, 'uniproxy');
      const staging = target + '.new';
      fs.copyFileSync(plan.binary, staging);
      fs.chmodSync(staging, 0o755);
      fs.renameSync(staging, target);
      ctx.io.print('写入 ' + target);
    } else {
      for (const item of plan.copy) {
        const from = path.join(plan.sourceDir, item);
        if (!fs.existsSync(from)) continue;
        fs.cpSync(from, pjoin(plan.prefix, item), { recursive: true });
      }
    }
    fs.mkdirSync(plan.binDir, { recursive: true });
    for (const file of Object.keys(plan.launchers)) {
      fs.writeFileSync(file, plan.launchers[file]);
      fs.chmodSync(file, 0o755);
      ctx.io.print('写入 ' + file);
    }
    fs.mkdirSync(plan.etcDir, { recursive: true });
    if (!fs.existsSync(plan.configPath)) {
      const sample = pjoin(plan.prefix, 'config.example.json');
      if (fs.existsSync(sample)) { fs.copyFileSync(sample, plan.configPath); ctx.io.print('生成 ' + plan.configPath + '（请编辑后使用）'); }
    }
    fs.mkdirSync(plan.unitDir, { recursive: true });
    for (const name of Object.keys(plan.units)) {
      fs.writeFileSync(pjoin(plan.unitDir, name), plan.units[name]);
      ctx.io.print('写入 ' + pjoin(plan.unitDir, name));
    }
    run('systemctl daemon-reload');
    ctx.io.print('安装完成。下一步：编辑 ' + plan.configPath + '，然后菜单 19 validate / 21 apply，或 17 启用自启后 12 启动');
  } catch (e) {
    ctx.io.print('安装失败: ' + e.message + '（需要 root 权限）');
  }
}

function runInstaller(mirror) {
  return new Promise(function (resolve) {
    const env = Object.assign({}, process.env, { UNIPROXY_NO_MENU: '1' });
    // Update always means latest: a pinned UNIPROXY_VERSION in the shell must
    // not keep reinstalling the old release.
    delete env.UNIPROXY_VERSION;
    if (mirror) env.UNIPROXY_MIRROR = mirror;
    const child = spawn('sh', ['-c', 'curl -fsSL --retry 3 --http1.1 ' + INSTALL_URL + ' | sh'], {
      stdio: 'inherit',
      env: env,
    });
    child.on('error', function (e) { resolve({ ok: false, error: e.message }); });
    child.on('close', function (code) { resolve({ ok: code === 0, code: code }); });
  });
}

async function updateSystem(ctx) {
  const answer = String((await ctx.io.question('从 GitHub 安装最新版本? [Y/n]: ')) || '').trim().toLowerCase();
  if (answer === 'n' || answer === 'no') return ctx.io.print('已取消');
  const currentMirror = process.env.UNIPROXY_MIRROR || '';
  const input = String((await ctx.io.question('镜像前缀（如 https://ghfast.top/；回车=' + (currentMirror || '直连') + '）: ')) || '').trim();
  const mirror = input || currentMirror;
  if (mirror) ctx.io.print('使用镜像: ' + mirror);
  ctx.io.print('正在下载并安装最新版本（完成后会重启面板服务）…');
  const result = await runInstaller(mirror);
  if (result.error) return ctx.io.print('更新失败: ' + result.error);
  if (!result.ok) return ctx.io.print('更新失败: exit ' + result.code);
  const installed = installedVersion();
  ctx.io.print('更新完成' + (installed ? '（已安装 v' + installed + '）' : ''));
  ctx.restart = true;
}

function installedVersion() {
  const p = paths();
  try {
    const pkg = JSON.parse(fs.readFileSync(path.join(p.prefix, 'package.json'), 'utf8'));
    if (pkg && pkg.version) return pkg.version;
  } catch (e) { /* SEA install may not ship package.json */ }
  try {
    const bin = path.join(p.prefix, 'uniproxy');
    if (!fs.existsSync(bin)) return '';
    const res = spawnSync(bin, ['--version'], { encoding: 'utf8', timeout: 10000 });
    const m = /uniproxy\s+(\S+)/.exec(String(res.stdout || '').trim());
    return m ? m[1] : '';
  } catch (e) { return ''; }
}

function restartMenuProcess() {
  const p = paths();
  const launcher = path.join(p.binDir, 'u-ui');
  if (!fs.existsSync(launcher)) return Promise.resolve();
  process.stdout.write('\n正在用新版本重新打开菜单…\n');
  return new Promise(function (resolve) {
    const child = spawn(launcher, ['menu'], { stdio: 'inherit' });
    child.on('error', function () { resolve(); });
    child.on('close', function () { process.exit(0); });
  });
}

export async function runSetupItem(ctx) {
  const mod = await import('./setup.js');
  await mod.runSetup({ configPath: ctx.configPath, io: ctx.io });
}

export async function uninstallSystem(ctx) {
  const p = paths();
  const configPath = pjoin(p.etcDir, 'config.json');
  for (const name of ['uniproxy-ui.service', 'uniproxy-sub.service']) {
    run('systemctl disable --now ' + name);
    try { fs.unlinkSync(path.join(p.unitDir, name)); } catch (e) { /* missing */ }
  }
  run('systemctl daemon-reload');
  for (const name of ['uniproxy', 'u-ui']) {
    try { fs.unlinkSync(pjoin(p.binDir, name)); ctx.io.print('已删除 ' + pjoin(p.binDir, name)); } catch (e) { /* missing */ }
  }
  try { fs.rmSync(p.prefix, { recursive: true, force: true }); } catch (e) { /* missing */ }
  ctx.io.print('已卸载程序与 unit；配置目录 ' + path.dirname(configPath) + ' 保留（需要时手动删除）');
  ctx.io.print('uniproxy 已卸载，菜单退出');
  ctx.quit = true;
}

/** Where the service should point: a node script needs the interpreter in front. */
export function executable() {
  if (isSea()) return process.execPath;
  const script = process.argv[1] || '';
  if (/\.(js|mjs|cjs)$/.test(script)) return process.execPath + ' ' + script;
  return script || 'uniproxy';
}

export function unitFiles(opts) {
  const exe = opts.exe || executable();
  const cfg = opts.configPath;
  const uiPort = opts.uiPort || 8788;
  const subPort = opts.subPort || 8787;
  // unit files are Linux-only: keep POSIX semantics even when generated on Windows
  const workDir = cfg.indexOf('/') === 0 ? (cfg.replace(/\/[^/]*$/, '') || '/') : path.dirname(path.resolve(cfg));
  const make = function (desc, args) {
    return [
      '[Unit]',
      'Description=' + desc,
      'After=network.target',
      '',
      '[Service]',
      'Type=simple',
      'WorkingDirectory=' + workDir,
      'ExecStart=' + exe + ' ' + args,
      'Restart=on-failure',
      'RestartSec=3',
      '',
      '[Install]',
      'WantedBy=multi-user.target',
      '',
    ].join('\n');
  };
  return {
    'uniproxy-ui.service': make('uniproxy u-ui panel', 'ui -c ' + cfg + ' -p ' + uiPort),
    'uniproxy-sub.service': make('uniproxy subscription server', 'serve -c ' + cfg + ' -p ' + subPort),
  };
}

async function installService(ctx) {
  let config = {};
  try {
    config = readCfg(ctx.configPath).config;
  } catch (e) {
    ctx.io.print('无法读取配置，使用默认端口: ' + e.message);
  }
  const files = unitFiles({
    configPath: cfgPathOf(ctx),
    uiPort: (config.ui && config.ui.port) || 8788,
    subPort: (config.subscription && config.subscription.port) || 8787,
  });
  try { fs.mkdirSync(unitDir(), { recursive: true }); } catch (e) { /* exists */ }
  for (const name of Object.keys(files)) {
    const file = path.join(unitDir(), name);
    try { fs.writeFileSync(file, files[name]); ctx.io.print('写入 ' + file); }
    catch (e) { ctx.io.print('写入失败 ' + file + ': ' + e.message); return; }
  }
  const r = run('systemctl daemon-reload');
  ctx.io.print(r.ok ? 'daemon-reload 完成' : ('daemon-reload 失败: ' + (r.output || r.error)));
  ctx.io.print('下一步：菜单 17 启用开机自启，或 systemctl enable --now uniproxy-ui');
}

async function uninstallService(ctx) {
  for (const name of ['uniproxy-ui.service', 'uniproxy-sub.service']) {
    run('systemctl disable --now ' + name);
    try { fs.unlinkSync(path.join(unitDir(), name)); ctx.io.print('已删除 ' + name); }
    catch (e) { ctx.io.print('未找到 ' + name); }
  }
  run('systemctl daemon-reload');
  ctx.io.print('服务单元已卸载');
}

function cfgPathOf(ctx) { return path.resolve(ctx.configPath || 'config.json'); }

function showSettings(ctx) {
  return function (c) {
    const ports = analyzePorts(c);
    const users = resolveUsers(c);
    const cert = certStatus(c);
    const ui = c.ui || {};
    const sub = c.subscription || {};
    const accounts = ui.users || [];
    const admins = accounts.filter(function (u) { return u.role !== 'viewer'; });
    const viewers = accounts.length - admins.length;
    const adminName = admins.length ? admins[0].username : '';
    const uiPort = ui.port || 8788;
    const subPort = sub.port || 8787;
    const subBase = sub.publicBase ? String(sub.publicBase).replace(/\/+$/, '') : ('http://' + (c.server.publicIp || '<server-ip>') + ':' + subPort);
    const siteNames = (c.nginx.sites || []).map(function (s) { return s.serverName; }).filter(Boolean).join(', ') || '(未设置)';
    const panelNames = [
      c.panels.xui && c.panels.xui.enabled !== false ? c.panels.xui.domain : '',
      c.panels.sui && c.panels.sui.enabled !== false ? c.panels.sui.domain : '',
      c.panels.sui && c.panels.sui.enabled !== false && c.panels.sui.sub && c.panels.sui.sub.enabled !== false ? c.panels.sui.sub.domain : '',
    ].filter(Boolean).join(', ') || '(未设置)';
    const apply = c.apply || {};
    const certLine = cert.ok
      ? (cert.file + '（剩余 ' + cert.daysLeft + ' 天；SAN: ' + (cert.sans || '-') + '）')
      : ('不可读 (' + (cert.error || '') + ')');
    const ipLine = isPlaceholderAddress(c.server.publicIp)
      ? (YELLOW + (c.server.publicIp || '(未设置)') + '（占位符，请先运行 3. 初始化向导）' + RESET)
      : c.server.publicIp;
    ctx.io.print([
      '配置: ' + ctx.configPath,
      '数据存储: JSON 配置文件（u-ui 无数据库）',
      '面板地址: ' + (ui.domain ? ('https://' + ui.domain) : ('http://127.0.0.1:' + uiPort)) + ((ui.basePath && ui.basePath !== '/') ? ui.basePath : '/') + (ui.domain ? '（nginx 反代 -> 127.0.0.1:' + uiPort + '）' : '（仅本机；建议 SSH 隧道）'),
      '面板监听: 127.0.0.1:' + uiPort + '  HTTPS: 否（对外由 nginx 终止）',
      '访问路径: ' + ((ui.basePath && ui.basePath !== '/') ? ui.basePath : '/（根路径）'),
      '订阅端口: ' + (sub.port || 8787) + (sub.enabled ? '' : '（订阅服务已关闭）'),
      '管理员: ' + (adminName ? (adminName + '（' + admins.length + ' 个管理员）') : '未初始化（运行 3 初始化向导）'),
      '只读账号: ' + viewers + ' 个',
      '管理员密码: ' + (admins.some(function (u) { return u.hash; }) ? '已设置（scrypt 哈希）' : ((ui.password || ui.viewerPassword) ? '使用旧版明文密码，建议重置' : '未设置')),
      '公网 IP: ' + ipLine,
      '域名: ' + ((c.server.domains && c.server.domains.web) || '(未设置)'),
      'u-ui 域名: ' + ((ui.domain) || '未设置（可在菜单 3 设置；当前仅 SSH 隧道）'),
      '证书: ' + certLine,
      '订阅服务: ' + (sub.enabled ? (subBase + (sub.basePath || '/sub/') + '（' + users.length + ' 个用户）') : '未启用'),
      'nginx: ' + c.nginx.mode + '，站点: ' + siteNames + '；x-ui/s-ui 反代: ' + panelNames,
      '探测回落: ' + ((c.nginx.fallback && (c.nginx.fallback.upstream || c.nginx.fallback.root)) ? (c.nginx.fallback.upstream ? ('反代 ' + c.nginx.fallback.upstream) : ('静态 ' + c.nginx.fallback.root)) : '未设置'),
      '内核: xray ' + (c.xray.enabled ? '启用' : '关闭') + '（' + ((c.xray.inbounds || []).length) + ' 入站）；sing-box ' + (c.singbox.enabled ? '启用' : '关闭') + '（' + ((c.singbox.inbounds || []).length) + ' 入站）',
      '监听端口: ' + ports.entries.length + ' 个',
      'apply: xray=' + (apply.xrayConfig || '-') + '；sing-box=' + (apply.singboxConfig || '-') + '；nginx=' + (apply.nginxConfig || '-'),
    ].join('\n'));
  };
}

function changeFallback(ctx) {
  return async function (c, cfgPath) {
    const fb = (c.nginx && c.nginx.fallback) || {};
    const current = fb.upstream ? ('反代 ' + fb.upstream) : (fb.root ? ('静态 ' + fb.root) : '未设置');
    ctx.io.print('当前探测回落: ' + current);
    const answer = String((await ctx.io.question('回落站点地址（域名会自动补 https://；也可填完整 URL 或 /var/www/site；回车=保留；- = 关闭）: ')) || '').trim();
    if (!answer) return ctx.io.print('已保留当前探测回落');
    const raw = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
    raw.nginx = raw.nginx || {};
    if (answer === '-') {
      raw.nginx.fallback = { upstream: '', root: '' };
    } else if (answer.startsWith('/')) {
      if (!fs.existsSync(answer)) ctx.io.print('提示: 目录 ' + answer + ' 还不存在，nginx 启动后仍会返回 404。');
      raw.nginx.fallback = { upstream: '', root: answer };
    } else {
      let candidate = answer;
      if (!/^https?:\/\//i.test(candidate) && /^[A-Za-z0-9.-]+(:\d+)?$/.test(candidate)) {
        const host = candidate.split(':')[0];
        const scheme = /^\d{1,3}(\.\d{1,3}){3}$/.test(host) ? 'http://' : 'https://';
        candidate = scheme + candidate;
        ctx.io.print('已补全为 ' + candidate);
      }
      try {
        const u = new URL(candidate);
        if ((u.protocol !== 'http:' && u.protocol !== 'https:') || !u.hostname) throw new Error('bad');
      } catch (e) {
        return ctx.io.print('地址不合法：填写域名、http(s):// 开头的 URL，或 / 开头的本机绝对目录。');
      }
      raw.nginx.fallback = { upstream: candidate.replace(/\/+$/, ''), root: '' };
    }
    fs.writeFileSync(cfgPath, JSON.stringify(raw, null, 2) + '\n');
    ctx.io.print('已保存探测回落，按 21 apply 下发 nginx 配置。');
  };
}

function changeBasePath(ctx) {
  return async function (c, cfgPath) {
    const current = (c.ui && c.ui.basePath && c.ui.basePath !== '/') ? c.ui.basePath : '/';
    const answer = String((await ctx.io.question('新访问路径（如 /uui/；回车取消；r = 随机） [' + current + ']: ')) || '').trim();
    if (!answer) return ctx.io.print('已取消');
    let next;
    if (answer.toLowerCase() === 'r') {
      next = normalizeBasePath('/uui-' + crypto.randomBytes(2).toString('hex') + '/');
    } else {
      next = normalizeBasePath(answer);
      if (next === '/' && answer !== '/') return ctx.io.print('路径不合法（需 / 开头和结尾，且不能是 /api/、/login/、/logout/）');
    }
    const raw = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
    raw.ui = raw.ui || {};
    raw.ui.basePath = next;
    fs.writeFileSync(cfgPath, JSON.stringify(raw, null, 2) + '\n');
    ctx.io.print('已保存访问路径 ' + next + '，重启面板后生效（菜单 14）');
  };
}

function changePort(ctx) {
  return async function (c, cfgPath) {
    const answer = (await ctx.io.question('新面板端口 [1-65535]: ')).trim();
    const port = Number(answer);
    if (!Number.isInteger(port) || port < 1 || port > 65535) return ctx.io.print('端口无效');
    const raw = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
    raw.ui = raw.ui || {};
    raw.ui.port = port;
    fs.writeFileSync(cfgPath, JSON.stringify(raw, null, 2) + '\n');
    const synced = syncUnitPorts({ uiPort: port });
    let msg = '已保存面板端口 ' + port;
    if (synced.updated.length) msg += '，已同步服务单元';
    if (synced.errors.length) msg += '，服务单元同步失败（需要 root）: ' + synced.errors.join('; ');
    ctx.io.print(msg + '；重启面板后生效（菜单 14）');
  };
}

async function resetPassword(ctx) {
  const { hashPassword, USERNAME_RE } = await import('./auth.js');
  return async function (c, cfgPath) {
    const first = (c.ui && c.ui.users && c.ui.users[0] && c.ui.users[0].username) || 'admin';
    const username = (await ctx.io.question('用户名 [' + first + ']: ')).trim() || first;
    if (!USERNAME_RE.test(username)) return ctx.io.print('用户名不合法');
    const value = (await ctx.io.question('新密码（回车 = 随机）: ')).trim();
    const password = value || (await import('./setup.js')).randomPassword();
    const raw = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
    raw.ui = raw.ui || {};
    raw.ui.users = raw.ui.users || [];
    const idx = raw.ui.users.findIndex(function (u) { return String(u.username) === username; });
    if (idx < 0) return ctx.io.print('没有这个账号: ' + username);
    raw.ui.users[idx].hash = hashPassword(password);
    fs.writeFileSync(cfgPath, JSON.stringify(raw, null, 2) + '\n');
    ctx.io.print('已更新 ' + username + ' 的密码: ' + password);
  };
}

async function addViewer(ctx) {
  const { hashPassword, USERNAME_RE } = await import('./auth.js');
  return async function (c, cfgPath) {
    const username = String(await ctx.io.question('用户名: ')).trim();
    if (!USERNAME_RE.test(username)) return ctx.io.print('用户名不合法');
    const value = String(await ctx.io.question('密码（回车 = 随机）: ')).trim();
    const password = value || (await import('./setup.js')).randomPassword();
    const raw = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
    raw.ui = raw.ui || {};
    raw.ui.users = raw.ui.users || [];
    if (raw.ui.users.some(function (u) { return String(u.username) === username; })) return ctx.io.print('账号已存在');
    raw.ui.users.push({ username: username, role: 'viewer', hash: hashPassword(password), addedAt: new Date().toISOString() });
    fs.writeFileSync(cfgPath, JSON.stringify(raw, null, 2) + '\n');
    ctx.io.print('已新增只读账号 ' + username + '，密码: ' + password);
  };
}

function setPassword(ctx, key) {
  return async function (c, cfgPath) {
    const value = (await ctx.io.question('新密码（输入可见）: ')).trim();
    if (!value) return ctx.io.print('已取消');
    const raw = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
    raw.ui = raw.ui || {};
    raw.ui[key] = value;
    fs.writeFileSync(cfgPath, JSON.stringify(raw, null, 2) + '\n');
    ctx.io.print('已更新 ' + key + '，重启面板后生效（菜单 14）');
  };
}

function systemctl(ctx, action) {
  const res = run('systemctl ' + action + ' ' + UI_UNIT);
  ctx.io.print(res.ok ? (action + ' 成功') : (action + ' 失败: ' + (res.output || res.error)));
}

function showStatus(ctx) {
  const lines = [
    '面板(' + UI_UNIT + '): ' + colorState(unitState(UI_UNIT)),
    '开机自启: ' + colorState(unitEnabled(UI_UNIT)),
  ];
  for (const name of Object.keys(CORE_UNITS)) lines.push(CORE_UNITS[name] + ': ' + colorState(unitState(CORE_UNITS[name])));
  ctx.io.print(lines.join('\n'));
  const showUnit = function (unit) {
    const res = run('systemctl status ' + unit + ' --no-pager');
    ctx.io.print('');
    ctx.io.print('---- ' + unit + ' ----');
    const text = res.output || '';
    ctx.io.print(paintSystemctl(text || '(无输出)'));
    if (/status=1\/FAILURE|failed/i.test(text)) {
      ctx.io.print('提示: 查看 ' + unit + ' 日志请按 16，选择对应内核');
    }
    if (/no such file|failed to load config/i.test(text) && /xray|sing-box/.test(unit)) {
      ctx.io.print('提示: ' + unit + ' 的配置文件不存在，请先按 21 apply 生成并下发配置。');
    }
  };
  showUnit(UI_UNIT);
  for (const name of Object.keys(CORE_UNITS)) showUnit(CORE_UNITS[name]);
}

function paintSystemctl(text) {
  if (!COLOR) return String(text);
  return String(text).split('\n').map(function (line) {
    let out = line;
    out = out.replace(/Active: (active \(running\)|active[^\n]*)/, function (m, state) { return 'Active: ' + GREEN + state + RESET; });
    out = out.replace(/Active: (activating|reloading|deactivating)[^\n]*/, function (m, state) { return 'Active: ' + YELLOW + m.slice(8) + RESET; });
    out = out.replace(/Active: (failed|inactive|dead)[^\n]*/, function (m, state) { return 'Active: ' + RED + m.slice(8) + RESET; });
    out = out.replace(/\b(enabled)\b/g, GREEN + '$1' + RESET);
    out = out.replace(/\b(disabled)\b/g, RED + '$1' + RESET);
    out = out.replace(/\b(Started|Starting)\b/, GREEN + '$1' + RESET);
    out = out.replace(/\b(Stopped|Stopping|Deactivated)\b/, YELLOW + '$1' + RESET);
    out = out.replace(/\(code=exited,[^)]*\)/, RED + '$&' + RESET);
    return out;
  }).join('\n');
}

async function showLogs(ctx) {
  const units = { u: UI_UNIT, s: 'uniproxy-sub', x: 'xray', b: 'sing-box', n: 'nginx' };
  const answer = String((await ctx.io.question('查看哪个日志？[u=u-ui s=订阅 x=xray b=sing-box n=nginx，可组合如 xb；回车=xray]: ')) || '').trim().toLowerCase();
  const cleaned = answer.replace(/[\s,]+/g, '');
  const chars = Array.from(cleaned);
  const keys = answer === '' ? ['x'] : Array.from(new Set(chars));
  if (!keys.length || keys.some(function (k) { return !units[k]; })) {
    return ctx.io.print('无效选择，可选 u/s/x/b/n，可组合，例如 x、b、xb');
  }
  for (const key of keys) {
    const unit = units[key];
    const res = run('journalctl -u ' + unit + ' -n 80 --no-pager -o cat');
    ctx.io.print('---- ' + unit + ' ----');
    ctx.io.print(paintJournal(res.output || '(无日志)'));
  }
}

function paintJournal(text) {
  if (!COLOR) return String(text);
  return String(text).split('\n').map(function (line) {
    if (/\b(Failed|failed|ERROR|error|fatal)\b/.test(line)) return RED + line + RESET;
    if (/\b(Started|Starting)\b/.test(line)) return GREEN + line + RESET;
    if (/\b(Stopped|Stopping|Deactivated)\b/.test(line)) return YELLOW + line + RESET;
    return line;
  }).join('\n');
}

function runValidate(ctx) {
  return function (c) {
    const result = validateConfig(c);
    const ports = analyzePorts(c);
    const errors = result.errors.concat(ports.errors);
    ctx.io.print(errors.length ? ('错误:\n' + errors.join('\n')) : '配置校验通过');
    if (result.warnings.length) ctx.io.print('警告:\n' + result.warnings.join('\n'));
  };
}

function runDoctorItem(ctx) {
  return function (c) {
    const report = runDoctor(c, ctx.configPath);
    ctx.io.print(formatDoctor(report));
  };
}

function runApply(ctx) {
  return async function (c) {
    const cert = (c.server && c.server.cert) || {};
    const tlsInbound = (c.xray.inbounds || []).some(function (ib) { return ib.security === 'tls'; })
      || (c.singbox.inbounds || []).some(function (ib) { return ib.security === 'tls'; });
    const nginxNeedsCert = Boolean(c.apply && c.apply.nginxConfig);
    if ((tlsInbound || nginxNeedsCert) && cert.certFile && !fs.existsSync(cert.certFile)) {
      ctx.io.print('失败: 证书文件不存在: ' + cert.certFile);
      ctx.io.print('请先按 40 申请证书（首次签发会自动使用 standalone），或修改 server.cert 路径；证书就绪后再执行 apply。');
      return;
    }
    const targets = buildPlan(c);
    ctx.io.print(formatPlan(targets));
    const answer = (await ctx.io.question('输入 APPLY 执行下发: ')).trim();
    if (answer !== 'APPLY') return ctx.io.print('已取消');
    const result = applyPlan(c, targets, {});
    for (const a of result.actions) ctx.io.print(a.level.toUpperCase() + '  ' + a.text);
  };
}

function doBackup(ctx) {
  return function (c, cfgPath) {
    const name = createBackup(cfgPath, 'menu');
    ctx.io.print('已备份: ' + name);
  };
}

function restorePicker(ctx) {
  return async function (c, cfgPath) {
    const list = listBackups(cfgPath);
    if (!list.length) return ctx.io.print('没有备份');
    list.slice(0, 10).forEach(function (b, i) { ctx.io.print('[' + (i + 1) + '] ' + b.name); });
    const answer = (await ctx.io.question('恢复哪一份 [1-' + Math.min(10, list.length) + ']: ')).trim();
    const idx = Number(answer) - 1;
    if (!Number.isInteger(idx) || idx < 0 || idx >= Math.min(10, list.length)) return ctx.io.print('已取消');
    const result = restoreBackup(cfgPath, list[idx].name);
    ctx.io.print('已恢复 ' + list[idx].name + '（安全备份 ' + result.safety + '）');
  };
}

async function coreInstall(ctx, kind) {
  const label = kind === 'xray' ? 'Xray' : (kind === 'singbox' ? 'sing-box' : 'nginx');
  const answer = String((await ctx.io.question('安装/升级 ' + label + ' 到最新版? [Y/n]: ')) || '').trim().toLowerCase();
  if (answer === 'n' || answer === 'no') return ctx.io.print('已取消');
  if (!isRoot()) return ctx.io.print('失败: 需要 root 权限');
  ctx.io.print('正在安装/升级 ' + label + '，请稍候…');
  const log = function (s) { ctx.io.print(s); };
  try {
    const res = kind === 'xray' ? installXray(log) : (kind === 'singbox' ? await installSingbox(log) : installNginx(log));
    if (res.ok) {
      ctx.io.print('成功: ' + label + ' 已安装/升级' + (res.version ? ' (' + res.version + ')' : ''));
    } else {
      ctx.io.print('失败: ' + label + ' 安装/升级失败: ' + (res.error || res.output || 'unknown'));
    }
  } catch (e) {
    ctx.io.print('失败: ' + e.message);
  }
}

async function coreUninstall(ctx, kind) {
  const label = kind === 'xray' ? 'Xray' : (kind === 'singbox' ? 'sing-box' : 'nginx');
  const answer = String((await ctx.io.question('卸载 ' + label + '? 会删除程序和 systemd 单元 [y/N]: ')) || '').trim().toLowerCase();
  if (answer !== 'y' && answer !== 'yes') return ctx.io.print('已取消');
  if (!isRoot()) return ctx.io.print('失败: 需要 root 权限');
  try {
    const log = function (s) { ctx.io.print(s); };
    const res = kind === 'xray' ? uninstallXray(log) : (kind === 'singbox' ? uninstallSingbox(log) : uninstallNginx(log));
    ctx.io.print(res.ok ? '成功: ' + label + ' 已卸载' : '失败: ' + label + ' 卸载失败: ' + (res.error || res.output || 'unknown'));
  } catch (e) {
    ctx.io.print('失败: ' + e.message);
  }
}

function coreAction(ctx, kind, action) {
  const unit = CORE_UNITS[kind];
  const verb = action === 'start' ? '启动' : (action === 'stop' ? '停止' : '重启');
  const res = run('systemctl ' + action + ' ' + unit);
  ctx.io.print(res.ok ? (verb + ' ' + unit + ' 成功') : (verb + ' ' + unit + ' 失败: ' + (res.output || res.error)));
}

function showCert(ctx) {
  return function (c) {
    const s = certStatus(c);
    ctx.io.print(s.ok ? ('subject: ' + s.subject + '\n到期: ' + s.validTo + '（' + s.daysLeft + ' 天）') : ('证书不可读: ' + (s.error || '')));
  };
}

async function lookupDomain(domain) {
  try {
    const result = await Promise.race([
      dns.lookup(domain, { all: true }),
      new Promise(function (resolve) { setTimeout(function () { resolve([]); }, 3000); }),
    ]);
    return Array.isArray(result) ? result : [];
  } catch (e) {
    return [];
  }
}

async function checkCertDomains(c, cfg) {
  const ip = (c.server && c.server.publicIp) || '';
  const good = [];
  const bad = [];
  for (const domain of cfg.domains) {
    if (domain.startsWith('*.')) {
      bad.push({ domain: domain, reason: '通配符证书需要 DNS-01，不能使用 HTTP-01' });
      continue;
    }
    const addresses = await lookupDomain(domain);
    if (!addresses.length) {
      bad.push({ domain: domain, reason: '没有 A/AAAA 解析（NXDOMAIN）' });
      continue;
    }
    if (ip && !addresses.some(function (a) { return a.address === ip; })) {
      bad.push({ domain: domain, reason: '解析到 ' + addresses.map(function (a) { return a.address; }).join(', ') + '，不是本机 ' + ip });
      continue;
    }
    good.push(domain);
  }
  return { good: good, bad: bad };
}

function issueCert(ctx) {
  return async function (c) {
    const answer = (await ctx.io.question('i=申请  r=续期  (回车取消): ')).trim().toLowerCase();
    if (answer !== 'i' && answer !== 'r') return ctx.io.print('已取消');

    const cfg = normalizeCerts(c);
    let targetConfig = c;
    let challenge = cfg.challenge;
    if (challenge !== 'standalone' && challenge !== 'dns-01' && !fs.existsSync(cfg.certFile)) {
      ctx.io.print('证书文件还不存在，首次签发改用 standalone 验证（会临时停止 nginx）…');
      targetConfig = JSON.parse(JSON.stringify(c));
      targetConfig.certs = targetConfig.certs || {};
      targetConfig.certs.challenge = 'standalone';
      challenge = 'standalone';
    }
    if (cfg.provider === 'certbot' && !cfg.command) {
      const dnsReport = await checkCertDomains(c, cfg);
      if (dnsReport.bad.length) {
        ctx.io.print('以下证书域名无法通过当前服务器的 HTTP-01 验证：');
        for (const item of dnsReport.bad) ctx.io.print('  - ' + item.domain + ': ' + item.reason);
        const choice = String((await ctx.io.question('是否只申请解析到本机的域名 ' + (dnsReport.good.join(', ') || '(无)') + '? [Y/n]: ')) || '').trim().toLowerCase();
        if (choice === 'n' || choice === 'no') {
          return ctx.io.print('已取消：请先把这些域名的 A 记录指向本机，或从 certs.domains 中删除后再申请。');
        }
        if (!dnsReport.good.length) return ctx.io.print('失败: 没有解析到本机的域名，无法申请证书。');
        targetConfig = JSON.parse(JSON.stringify(targetConfig));
        targetConfig.certs = targetConfig.certs || {};
        targetConfig.certs.domains = dnsReport.good;
        ctx.io.print('本次只申请: ' + dnsReport.good.join(', '));
      }
    }
    if (cfg.provider === 'certbot' && !cfg.command && !providerAvailable('certbot')) {
      const auto = String((await ctx.io.question('未安装 certbot，是否自动安装? [Y/n]: ')) || '').trim().toLowerCase();
      if (auto === 'n' || auto === 'no') return ctx.io.print('已取消：请先安装 certbot');
      const installed = ensureCertbot(function (s) { ctx.io.print(s); });
      if (!installed.ok) return ctx.io.print('失败: certbot 安装失败: ' + (installed.error || ''));
    }

    if (challenge !== 'standalone' && cfg.webroot) {
      try { fs.mkdirSync(cfg.webroot, { recursive: true }); } catch (e) { /* existing or not permitted */ }
    }

    const standalone = challenge === 'standalone';
    let nginxWasActive = false;
    if (standalone) {
      nginxWasActive = run('systemctl is-active nginx').output === 'active';
      if (nginxWasActive) {
        ctx.io.print('停止 nginx 以释放 80 端口…');
        run('systemctl stop nginx');
      }
    }

    let result;
    try {
      result = issue(targetConfig, { mode: answer === 'r' ? 'renew' : 'issue', reload: standalone ? false : undefined });
    } finally {
      if (standalone && nginxWasActive) {
        ctx.io.print('恢复 nginx…');
        run('systemctl start nginx');
      }
    }
    ctx.io.print((result.command ? '$ ' + result.command + '\n' : '') + (result.output || '') + '\n' + (result.ok ? 'OK' : ('FAILED ' + (result.error || ''))));
    if (result.ok && standalone) {
      ctx.io.print('提示: 证书已签发，按 21 apply 下发包含新证书的 nginx 配置。');
    }
  };
}

function showAlerts(ctx) {
  return function (c) {
    const alerts = collectAlerts(c, ctx.configPath);
    ctx.io.print(alerts.length ? alerts.map(function (a) { return a.level.toUpperCase() + '  ' + a.title + '  ' + a.detail; }).join('\n') : '没有告警');
  };
}

function showNodes(ctx) {
  return function (c) {
    const nodes = normalizeNodes(c);
    ctx.io.print(nodes.length ? nodes.map(function (n) { return n.id + '  ' + n.user + '@' + n.host + ':' + n.port + '  group=' + n.group; }).join('\n') : '没有节点');
  };
}

function defaultIO() {
  let rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const reopen = function () {
    rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  };

  function choose(prompt) {
    if (!process.stdin.isTTY || !process.stdout.isTTY) {
      return new Promise(function (resolve) { rl.question(prompt, resolve); });
    }
    return new Promise(function (resolve) {
      let buffer = '';
      let escape = '';
      let active = true;
      const erase = function () {
        if (!buffer) return;
        buffer = buffer.slice(0, -1);
        process.stdout.write('\b \b');
      };
      const finish = function (value) {
        if (!active) return;
        active = false;
        process.stdin.removeListener('data', onData);
        try { process.stdin.setRawMode(false); } catch (e) { /* not a tty */ }
        process.stdout.write('\n');
        reopen();
        resolve(value);
      };
      const onData = function (chunk) {
        for (const ch of String(chunk)) {
          if (!active) break;
          if (ch === '\r' || ch === '\n') { finish(buffer); return; }
          if (ch === '\x03') { finish('0'); return; }
          if (ch === '\x1b') { escape = '\x1b'; continue; }
          if (escape) {
            escape += ch;
            if (/^\x1b\[[0-9;]*[A-Za-z~]$/.test(escape)) {
              if (escape === '\x1b[3~') erase();
              escape = '';
            } else if (escape.length > 8) {
              escape = '';
            }
            continue;
          }
          if (ch === '\x7f' || ch === '\x08') { erase(); continue; }
          if (/^[0-9qQ]$/.test(ch)) { buffer += ch; process.stdout.write(ch); }
        }
      };
      rl.close();
      process.stdout.write(prompt);
      try { process.stdin.setRawMode(true); } catch (e) { /* fall back */ }
      process.stdin.resume();
      process.stdin.on('data', onData);
    });
  }

  return {
    question: function (q) { return new Promise(function (resolve) { rl.question(q, resolve); }); },
    choose: choose,
    print: function (s) { process.stdout.write(paintLines(String(s)) + '\n'); },
    close: function () { rl.close(); },
  };
}

export async function runMenu(options = {}) {
  const pause = options.pause !== false;
  let configPath = options.configPath || 'config.json';
  if (!fs.existsSync(configPath)) {
    const etc = process.env.UNIPROXY_ETC_DIR || '/etc/uniproxy';
    const installed = path.join(etc, 'config.json');
    if (fs.existsSync(installed)) configPath = installed;
  }
  const ctx = {
    configPath: configPath,
    io: options.io || defaultIO(),
  };
  const items = buildMenu(ctx).reduce(function (acc, s) { return acc.concat(s.items); }, []);
  for (;;) {
    ctx.io.print(renderMenu(ctx));
    const chooser = typeof ctx.io.choose === 'function' ? ctx.io.choose.bind(ctx.io) : ctx.io.question.bind(ctx.io);
    const answer = String((await chooser('\n' + GREEN + '请选择 [0-43]: ' + RESET)) || '').trim();
    if (answer === '0' || answer.toLowerCase() === 'q') { ctx.io.print('已退出'); break; }
    const item = items.find(function (i) { return i.key === answer; });
    if (!item) { ctx.io.print('无效选项: ' + answer); continue; }
    try {
      await item.run();
    } catch (e) {
      ctx.io.print('执行失败: ' + e.message);
    }
    if (ctx.restart) {
      if (ctx.io.close) ctx.io.close();
      await restartMenuProcess();
      return;
    }
    if (ctx.quit) {
      if (ctx.io.close) ctx.io.close();
      return;
    }
    if (pause && answer !== '0') {
      ctx.io.print('\n' + YELLOW + '按回车返回主菜单' + RESET);
      await ctx.io.question('');
    }
  }
  if (ctx.io.close) ctx.io.close();
}