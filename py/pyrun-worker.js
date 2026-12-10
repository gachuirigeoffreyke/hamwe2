/* HAMWE learn engine · runs Python (Pyodide) in a worker, so a stuck program can be stopped. */
let py = null, ready = null;
function boot(base) {
  if (!ready) ready = (async () => {
    const { loadPyodide } = await import(base + 'pyodide.mjs');
    py = await loadPyodide({ indexURL: base, fullStdLib: false });
    return py.runPython('import sys; sys.version.split()[0]');
  })();
  return ready;
}
self.onmessage = async (ev) => {
  const m = ev.data;
  if (m.type === 'boot') {
    try { const v = await boot(m.base); self.postMessage({ type: 'ready', version: v }); }
    catch (e) { self.postMessage({ type: 'fail', error: String(e && e.message || e) }); }
    return;
  }
  if (m.type === 'run') {
    const out = [], t0 = Date.now();
    try {
      await boot(m.base);
      const lines = (m.stdin || '').split('\n'); if (lines.length && lines[lines.length - 1] === '') lines.pop();
      let asked = 0, buf = '';
      // stdout is kept character by character, so a prompt and the typed answer share a line, as in a terminal
      const flush = () => { if (buf) { for (const s of buf.replace(/\n$/, '').split('\n')) out.push({ t: 'out', s }); buf = ''; } };
      py.setStdout({ raw: c => { buf += String.fromCharCode(c); } });
      py.setStderr({ batched: s => { flush(); out.push({ t: 'err', s }); } });
      py.setStdin({ stdin: () => { asked++; if (!lines.length) return undefined; const l = lines.shift(); buf += l + '\n'; return l; } });
      // a lesson's files (P06 on): each run starts in a fresh folder holding just them; other runs start at home
      if (m.files) { py.globals.set('__files', py.toPy(m.files)); py.runPython("import os, shutil\nos.chdir('/home/pyodide')\nd = '/home/pyodide/lesson'\nshutil.rmtree(d, ignore_errors=True)\nos.makedirs(d)\nfor k, v in __files.items():\n    p = os.path.join(d, k)\n    os.makedirs(os.path.dirname(p), exist_ok=True)\n    open(p, 'w').write(v)\nos.chdir(d)\ndel __files"); }
      else py.runPython("import os\nos.chdir('/home/pyodide')");
      // a fresh namespace per run, so one Try it doesn't leak into the next
      const ns = py.globals.get('dict')();
      try {
        py.runPython(m.code, { globals: ns, filename: m.filename || 'main.py' });
        flush();
        self.postMessage({ type: 'done', id: m.id, out, ok: true, ms: Date.now() - t0, asked });
      } catch (e) {
        // keep only the part of the traceback that is about the learner's own code
        let msg = String(e && e.message || e);
        const i = msg.indexOf('File "' + (m.filename || 'main.py') + '"');
        if (i > 0) msg = 'Traceback (most recent call last):\n  ' + msg.slice(i);
        if (/EOFError/.test(msg)) msg += '\n(The program asked for more input than you typed in the input box.)';
        flush();
        out.push({ t: 'err', s: msg.replace(/\s+$/, '') });
        self.postMessage({ type: 'done', id: m.id, out, ok: false, ms: Date.now() - t0, asked });
      } finally { ns.destroy(); }
    } catch (e) {
      self.postMessage({ type: 'done', id: m.id, out: [{ t: 'err', s: String(e && e.message || e) }], ok: false, ms: Date.now() - t0 });
    }
  }
};
