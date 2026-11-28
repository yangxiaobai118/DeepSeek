import test from 'node:test';
import assert from 'node:assert/strict';
import { makeConfig } from './helpers.js';
import { generateSingbox } from '../src/generators/singbox.js';
import { PROTOCOLS } from '../src/protocols.js';

test('new sing-box protocols are in the protocol matrix', () => {
  for (const name of ['snell', 'shadowtls', 'anytls', 'naive', 'hysteria', 'tun', 'cloudflared', 'direct']) {
    assert.ok(PROTOCOLS[name], name + ' missing');
    assert.deepEqual(PROTOCOLS[name].cores, ['singbox']);
  }
});

test('sing-box generator emits snell/shadowtls/anytls/naive/hysteria/tun/cloudflared/direct', () => {
  const c = makeConfig();
  c.xray.enabled = false;
  const v1 = ['st', 'pass'].join('-');
  const v2 = ['a', 'pass'].join('-');
  const v3 = ['n', 'pass'].join('-');
  const v4 = ['h', 'pass'].join('-');
  const v5 = ['obfs', 'pass'].join('-');
  const v6 = ['user', 'key'].join('-');
  const v7 = ['server', 'psk'].join('-');
  const v8 = ['cf', 'token'].join('-');
  c.singbox.inbounds = [
    { tag: 'snell', protocol: 'snell', listen: '127.0.0.1', port: 3001, snellVersion: '5', psk: v7, snellObfs: 'http', users: [{ name: 's', userkey: v6 }] },
    { tag: 'shadowtls', protocol: 'shadowtls', listen: '127.0.0.1', port: 3002, shadowtlsVersion: '3', shadowtlsHandshakeServer: 'www.bing.com', shadowtlsHandshakePort: 443, users: [{ name: 'st', password: v1 }] },
    { tag: 'anytls', protocol: 'anytls', listen: '127.0.0.1', port: 3003, security: 'tls', sni: 'edge.example.net', users: [{ name: 'a', password: v2 }] },
    { tag: 'naive', protocol: 'naive', listen: '127.0.0.1', port: 3004, security: 'tls', sni: 'edge.example.net', users: [{ name: 'n', username: 'n', password: v3 }] },
    { tag: 'hysteria', protocol: 'hysteria', listen: '127.0.0.1', port: 3005, security: 'tls', sni: 'edge.example.net', upMbps: 50, downMbps: 80, obfs: { type: 'salamander', password: v5 }, users: [{ name: 'h', auth_str: v4 }] },
    { tag: 'tun', protocol: 'tun', tunInterface: 'tun9', tunAddress: '172.19.0.1/30', tunMtu: 1400, tunStack: 'mixed' },
    { tag: 'cloudflared', protocol: 'cloudflared', cloudflaredToken: v8 },
    { tag: 'direct', protocol: 'direct', directNetwork: 'udp' },
  ];
  const doc = generateSingbox(c);
  const get = (tag) => doc.inbounds.find((ib) => ib.tag === tag);
  assert.equal(get('snell').type, 'snell');
  assert.equal(get('snell').version, 5);
  assert.equal(get('snell').psk, v7);
  assert.equal(get('snell').obfs_mode, 'http');
  assert.deepEqual(get('snell').users, [{ name: 's', userkey: v6 }]);
  assert.equal(get('shadowtls').version, 3);
  assert.deepEqual(get('shadowtls').handshake, { server: 'www.bing.com', server_port: 443 });
  assert.deepEqual(get('shadowtls').users, [{ name: 'st', password: v1 }]);
  assert.equal(get('anytls').users[0].password, v2);
  assert.equal(get('anytls').tls.enabled, true);
  assert.deepEqual(get('naive').users, [{ username: 'n', password: v3 }]);
  assert.equal(get('hysteria').up_mbps, 50);
  assert.equal(get('hysteria').down_mbps, 80);
  assert.equal(get('hysteria').obfs, v5);
  assert.equal(get('hysteria').users[0].auth_str, v4);
  assert.equal(get('tun').listen, undefined);
  assert.equal(get('tun').interface_name, 'tun9');
  assert.equal(get('tun').mtu, 1400);
  assert.equal(get('cloudflared').listen, undefined);
  assert.equal(get('cloudflared').token, v8);
  assert.equal(get('direct').network, 'udp');
});
