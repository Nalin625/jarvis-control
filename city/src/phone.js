// The in-game phone: call your friends. A call rings, they pick up with a line, then they come to you.
export function createPhone({ contacts, faces, onCall, onDone }) {
  const $ = (id) => document.getElementById(id);
  const root = $('phone'), list = $('ph-list'), box = $('ph-call'), who = $('ph-who'), status = $('ph-status');
  let stage = null, t = 0, cur = null, answered = false;

  for (const c of contacts) {
    const row = document.createElement('div');
    row.className = 'ph-row';
    const av = document.createElement('div');
    av.className = 'ph-av';
    if (faces[c.idx]) av.style.backgroundImage = `url("${faces[c.idx]}")`;
    else av.textContent = c.name[0];
    const nm = document.createElement('div');
    nm.className = 'ph-name';
    nm.textContent = c.name;
    const btn = document.createElement('button');
    btn.className = 'ph-call-btn';
    btn.textContent = 'CALL';
    btn.addEventListener('click', () => ring(c));
    row.append(av, nm, btn);
    list.appendChild(row);
  }

  function showList() {
    stage = null; cur = null;
    box.classList.add('hidden');
    list.classList.remove('hidden');
  }
  function showCall(c, text) {
    list.classList.add('hidden');
    box.classList.remove('hidden');
    who.textContent = c.name;
    status.textContent = text;
  }
  function ring(c) {
    if (stage) return;
    cur = c; stage = 'ringing'; t = 0;
    showCall(c, 'Calling...');
  }
  function update(dt) {
    if (!stage) return;
    t += dt;
    if (stage === 'ringing' && t > 2.2) {
      answered = !!onCall(cur.idx);
      stage = 'talk'; t = 0;
      status.textContent = answered ? '"' + cur.line + '"' : cur.name + ' is not picking up';
    } else if (stage === 'talk' && t > 2.6) {
      const name = cur.name;
      showList();
      root.classList.add('hidden');
      onDone(name, answered);
    }
  }
  return {
    update,
    open() { root.classList.remove('hidden'); },
    close() { root.classList.add('hidden'); },
    toggle() { root.classList.toggle('hidden'); },
    hangUp() { if (stage) showList(); },
    isCalling() { return !!stage; },
    bind() {
      $('ph-close').addEventListener('click', () => root.classList.add('hidden'));
      $('ph-end').addEventListener('click', () => showList());
    },
  };
}
