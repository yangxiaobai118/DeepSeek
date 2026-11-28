import { stripUndefined } from '../util.js';
import { effectiveFlow, singboxTransportName } from '../clients.js';

/** Build a complete sing-box config.json from the unified config. */
export function generateSingbox(c) {
  if (!c.singbox || !c.singbox.enabled) return null;
  const ctx = {
    certFile: c.server.cert.certFile,
    keyFile: c.server.cert.keyFile,
  };

  const clashOn = c.singbox.clashApi !== false;
  const clashPort = Number(c.singbox.clashPort || 9090);

  return stripUndefined({
    log: { level: c.singbox.logLevel || 'warn', timestamp: true },
    inbounds: (c.singbox.inbounds || []).filter((ib) => ib.enabled !== false).map((ib) => buildInbound(ib, ctx)),
    outbounds: [{ type: 'direct', tag: 'direct' }],
    route: { rules: [{ ip_is_private: true, outbound: 'direct' }] },
    experimental: clashOn
      ? { clash_api: { external_controller: '127.0.0.1:' + clashPort, default_mode: 'direct' } }
      : undefined,
  });
}

function buildInbound(ib, ctx) {
  const type = ib.protocol || 'vless';
  const inbound = { type, tag: ib.tag };
  if (type !== 'tun' && type !== 'cloudflared') {
    inbound.listen = ib.listen || '0.0.0.0';
    inbound.listen_port = Number(ib.port);
  }

  if (ib.tcpFastOpen) inbound.tcp_fast_open = true;
  if (ib.tcpMultiPath) inbound.tcp_multi_path = true;
  if (ib.udpFragment) inbound.udp_fragment = true;
  if (ib.disableTcpKeepAlive) inbound.disable_tcp_keep_alive = true;
  if (ib.udpTimeout) inbound.udp_timeout = String(ib.udpTimeout);
  if (ib.detour) inbound.detour = String(ib.detour);
  if (ib.tcpKeepAlive) inbound.tcp_keep_alive = String(ib.tcpKeepAlive);
  if (ib.tcpKeepAliveInterval) inbound.tcp_keep_alive_interval = String(ib.tcpKeepAliveInterval);

  const users = (Array.isArray(ib.users) ? ib.users : ib.clients || []).filter((cl) => cl.enabled !== false);

  if (type === 'vless') {
    inbound.users = users.map((u) =>
      stripUndefined({ uuid: u.uuid || u.id, name: u.name || u.email, flow: effectiveFlow(ib, u) || undefined }),
    );
  } else if (type === 'vmess') {
    inbound.users = users.map((u) =>
      stripUndefined({
        uuid: u.uuid || u.id,
        name: u.name || u.email,
        alterId: u.alterId == null ? 0 : u.alterId,
      }),
    );
  } else if (type === 'trojan') {
    // sing-box has no top-level trojan password: only per-user "users".
    inbound.users = users.map((u) =>
      stripUndefined({ password: u.password, name: u.name || u.email }),
    );
  } else if (type === 'shadowsocks') {
    inbound.method = ib.method || '2022-blake3-aes-128-gcm';
    inbound.password = ib.password || (users[0] && users[0].password) || '';
  } else if (type === 'hysteria2') {
    inbound.users = users.map((u) =>
      stripUndefined({ password: u.password || u.uuid || '', name: u.name || u.email }),
    );
    inbound.up_mbps = Number(ib.upMbps) || undefined;
    inbound.down_mbps = Number(ib.downMbps) || undefined;
    inbound.obfs = ib.obfs && ib.obfs.password ? { type: ib.obfs.type || 'salamander', password: String(ib.obfs.password) } : undefined;
    inbound.ignore_client_bandwidth = !!ib.ignoreClientBandwidth;
  } else if (type === 'tuic') {
    inbound.users = users.map((u) =>
      stripUndefined({ uuid: u.uuid || u.id || '', password: u.password || '', name: u.name || u.email }),
    );
    inbound.congestion_control = ib.congestionControl || undefined;
    inbound.zero_rtt_handshake = !!ib.zeroRttHandshake;
    inbound.auth_timeout = ib.authTimeout || undefined;
    inbound.heartbeat = ib.heartbeat || undefined;
  } else if (type === 'socks' || type === 'http') {
    if (users.length) {
      inbound.users = users.map((u) => stripUndefined({ username: u.name || u.email, password: u.password }));
    }
  } else if (type === 'snell') {
    inbound.version = Number(ib.snellVersion) || 5;
    inbound.psk = ib.psk || '';
    if (ib.snellVersion === '5' && ib.snellObfs) inbound.obfs_mode = ib.snellObfs;
    if (ib.snellVersion === '6' && ib.snellMode) inbound.mode = ib.snellMode;
    if (users.length) inbound.users = users.map((u) => ({ name: u.name || u.email, userkey: u.userkey || u.id || u.password || '' }));
  } else if (type === 'shadowtls') {
    inbound.version = Number(ib.shadowtlsVersion) || 3;
    if (inbound.version === 2) inbound.password = ib.shadowtlsPassword || '';
    inbound.handshake = {
      server: ib.shadowtlsHandshakeServer || 'www.bing.com',
      server_port: Number(ib.shadowtlsHandshakePort) || 443,
    };
    if (ib.shadowtlsWildcardSni) inbound.wildcard_sni = ib.shadowtlsWildcardSni;
    if (ib.shadowtlsStrict) inbound.strict_mode = true;
    if (inbound.version === 3) {
      inbound.users = users.map((u) => ({ name: u.name || u.email, password: u.password || u.id || '' }));
    }
  } else if (type === 'anytls') {
    inbound.users = users.map((u) => ({ name: u.name || u.email, password: u.password || u.id || '' }));
  } else if (type === 'naive') {
    inbound.users = users.map((u) => ({ username: u.username || u.name || u.email, password: u.password || u.id || '' }));
  } else if (type === 'hysteria') {
    inbound.up_mbps = Number(ib.upMbps) || 0;
    inbound.down_mbps = Number(ib.downMbps) || 0;
    if (ib.obfs && ib.obfs.password) inbound.obfs = String(ib.obfs.password);
    inbound.users = users.map((u) => ({ name: u.name || u.email, auth_str: u.authStr || u.auth_str || u.id || u.password || '' }));
  } else if (type === 'tun') {
    inbound.interface_name = ib.tunInterface || 'tun0';
    inbound.address = String(ib.tunAddress || '172.19.0.1/30').split(',').map((s) => s.trim()).filter(Boolean);
    inbound.mtu = Number(ib.tunMtu) || 9000;
    inbound.stack = ib.tunStack || 'system';
  } else if (type === 'cloudflared') {
    inbound.token = ib.cloudflaredToken || '';
  } else if (type === 'direct') {
    if (ib.directNetwork) inbound.network = ib.directNetwork;
  } else {
    throw new Error('unsupported sing-box protocol: ' + type);
  }

  if (ib.security === 'tls') {
    inbound.tls = stripUndefined({
      enabled: true,
      certificate_path: ctx.certFile,
      key_path: ctx.keyFile,
      server_name: ib.sni,
      alpn: (ib.network || 'tcp') === 'h2' ? ['h2', 'http/1.1'] : undefined,
    });
  } else if (ib.security === 'reality') {
    const dest = (ib.reality && ib.reality.dest) || '';
    const idx = dest.lastIndexOf(':');
    const host = idx >= 0 ? dest.slice(0, idx) : dest;
    const port = idx >= 0 ? Number(dest.slice(idx + 1)) : 443;
    inbound.tls = stripUndefined({
      enabled: true,
      server_name: ib.sni,
      alpn: (ib.network || 'tcp') === 'h2' ? ['h2', 'http/1.1'] : undefined,
      reality: stripUndefined({
        enabled: true,
        handshake: stripUndefined({ server: host, server_port: port }),
        private_key: ib.reality && ib.reality.privateKey,
        short_id: (ib.reality && ib.reality.shortIds && ib.reality.shortIds[0]) || '',
      }),
    });
  }

  if (['hysteria2', 'tuic', 'hysteria', 'snell', 'shadowtls', 'anytls', 'naive', 'tun', 'cloudflared', 'direct'].includes(type)) return inbound;
  const network = ib.network || 'tcp';
  const host = ib.host || ib.wsHost || ib.httpHost;
  const path = ib.path || ib.wsPath || ib.h2Path || (network === 'ws' ? '/ws' : '/');
  const transportType = singboxTransportName(network);

  if (network === 'ws') {
    inbound.transport = stripUndefined({
      type: 'ws',
      path,
      headers: host ? { Host: host } : undefined,
    });
  } else if (network === 'grpc') {
    inbound.transport = { type: 'grpc', service_name: ib.grpcService || 'grpc' };
  } else if (network === 'h2') {
    inbound.transport = stripUndefined({
      type: 'http',
      path,
      host: host ? [host] : undefined,
    });
  } else if (network === 'httpupgrade') {
    inbound.transport = stripUndefined({
      type: 'httpupgrade',
      path,
      host: host ? [host] : undefined,
    });
  } else if (network === 'xhttp') {
    throw new Error('sing-box does not support the xhttp transport; use it only under xray');
  }
  if (transportType === 'tcp') delete inbound.transport;

  return inbound;
}
