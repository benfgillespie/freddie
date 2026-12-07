// "Tell me when it's back" pop-up, shared by the shop and the hamper page.
// window.gfpNotify.open({ id, choice, name })  -> asks for an email, posts it to /api/notify
(function () {
  const css = `
  .gn-back{position:fixed;inset:0;background:rgba(0,0,0,.72);display:none;align-items:center;justify-content:center;z-index:99999;padding:16px}
  .gn-back.on{display:flex}
  .gn-box{background:#141413;border:2px solid #FFAC00;max-width:420px;width:100%;padding:26px 24px;position:relative;color:#fff;font-family:'Barlow',sans-serif;box-shadow:6px 6px 0 #000}
  .gn-x{position:absolute;top:8px;right:12px;background:none;border:0;color:#fff;font-size:28px;cursor:pointer;line-height:1}
  .gn-box h3{font:700 26px 'Barlow Condensed',sans-serif;letter-spacing:.04em;text-transform:uppercase;color:#FFAC00;margin:0 0 6px}
  .gn-item{font-weight:700;margin:0 0 10px}
  .gn-box p{margin:0 0 14px;font-size:15px;line-height:1.45;color:#d6d6d2}
  .gn-box input[type=email]{width:100%;box-sizing:border-box;background:#0f0f0e;border:1.5px solid #555;color:#fff;font:inherit;font-size:16px;padding:12px 14px;margin-bottom:12px}
  .gn-box input[type=email]:focus{outline:2px solid #FFAC00;outline-offset:1px}
  .gn-go{display:block;width:100%;background:#FFAC00;color:#0B0B0C;border:0;font:700 18px 'Barlow Condensed',sans-serif;letter-spacing:.08em;text-transform:uppercase;padding:13px;cursor:pointer}
  .gn-go:disabled{opacity:.5;cursor:default}
  .gn-fine{font-size:12px!important;color:#9a9a96!important;margin:12px 0 0!important}
  .gn-msg{min-height:18px;font-size:14px;color:#ff8a7a;margin:8px 0 0}
  .gn-opt{margin:0 0 12px}
  .gn-opt label{display:block;font-size:13px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#d6d6d2;margin-bottom:4px}
  .gn-opt select{width:100%;box-sizing:border-box;background:#0f0f0e;border:1.5px solid #555;color:#fff;font:inherit;font-size:16px;padding:11px 12px}
  .gn-trap{position:absolute;left:-9999px;opacity:0;height:0;width:0}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const wrap = document.createElement('div');
  wrap.className = 'gn-back';
  wrap.innerHTML = `<div class="gn-box" role="dialog" aria-modal="true" aria-labelledby="gnTitle">
    <button class="gn-x" type="button" aria-label="Close">&times;</button>
    <div id="gnForm">
      <h3 id="gnTitle">Not in stock right now</h3>
      <p class="gn-item" id="gnItem"></p>
      <p>Leave your email and we&rsquo;ll let you know if it comes back, or if we make more.</p>
      <form id="gnF" novalidate>
        <div id="gnOpts"></div>
        <input type="email" id="gnEmail" placeholder="Your email address" autocomplete="email" required>
        <input class="gn-trap" type="text" id="gnTrap" tabindex="-1" autocomplete="off" aria-hidden="true">
        <button class="gn-go" type="submit" id="gnGo">Keep me posted</button>
        <div class="gn-msg" id="gnMsg" aria-live="polite"></div>
      </form>
      <p class="gn-fine">By pressing the button you&rsquo;re also joining our newsletter (the odd email, unsubscribe any time). See our <a href="/privacy" style="color:#FFAC00">privacy policy</a>.</p>
    </div>
    <div id="gnDone" hidden>
      <h3>You&rsquo;re on the list</h3>
      <p>Thanks! We&rsquo;ll be in touch. Keep an eye out for a confirmation email from our newsletter.</p>
      <button class="gn-go" type="button" id="gnClose">Close</button>
    </div>
  </div>`;
  document.body.appendChild(wrap);

  const $ = id => wrap.querySelector('#' + id);
  let ctx = null, opened = 0;
  function close() { wrap.classList.remove('on'); }
  wrap.addEventListener('click', e => { if (e.target === wrap) close(); });
  wrap.querySelector('.gn-x').addEventListener('click', close);
  $('gnClose').addEventListener('click', close);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  $('gnF').addEventListener('submit', async e => {
    e.preventDefault();
    const go = $('gnGo'), msg = $('gnMsg');
    msg.textContent = '';
    go.disabled = true; go.textContent = 'Sending…';
    try {
      const res = await fetch('/api/notify', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: $('gnEmail').value, website: $('gnTrap').value, t: opened, id: ctx.id, choice: pickedChoice(), item: ctx.name }),
      });
      const j = await res.json().catch(() => ({}));
      if (res.ok) { $('gnForm').hidden = true; $('gnDone').hidden = false; return; }
      msg.textContent = j.error || 'Something went wrong. Please try again.';
    } catch (err) { msg.textContent = 'Something went wrong. Please try again.'; }
    go.disabled = false; go.textContent = 'Keep me posted';
  });

  // Size / colour drop-downs, so we always know which one they want
  function pickedChoice() {
    const out = Object.assign({}, (ctx && ctx.choice) || {});
    wrap.querySelectorAll('#gnOpts select').forEach(sel => { if (sel.value) out[sel.dataset.opt] = sel.value; });
    return out;
  }
  function buildOpts(c) {
    const box = $('gnOpts'); box.innerHTML = '';
    Object.keys(c.options || {}).forEach(name => {
      const d = document.createElement('div'); d.className = 'gn-opt';
      const lab = document.createElement('label'); lab.textContent = name;
      const sel = document.createElement('select'); sel.dataset.opt = name;
      const first = document.createElement('option'); first.value = ''; first.textContent = 'Not sure / any ' + name.toLowerCase();
      sel.appendChild(first);
      c.options[name].forEach(v => { const o = document.createElement('option'); o.value = v; o.textContent = v; sel.appendChild(o); });
      if (c.choice && c.choice[name]) sel.value = c.choice[name];
      d.appendChild(lab); d.appendChild(sel); box.appendChild(d);
    });
  }

  window.gfpNotify = {
    open(c) {
      ctx = c; opened = Date.now();
      $('gnItem').textContent = c.name;
      buildOpts(c);
      $('gnForm').hidden = false; $('gnDone').hidden = true;
      $('gnGo').disabled = false; $('gnGo').textContent = 'Keep me posted'; $('gnMsg').textContent = '';
      wrap.classList.add('on');
      setTimeout(() => $('gnEmail').focus(), 50);
    },
  };
})();
