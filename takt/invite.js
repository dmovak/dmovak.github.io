'use strict';
// No network lookup, storage, query strings or automatic redirection. The
// fragment belongs to this browser tab and is never part of the APK URL.
const byId = id => document.getElementById(id);
const site = 'https://dmovak.github.io/takt/#';
const download = byId('download');
const openChat = byId('open');
const statusLine = byId('status');
let key = '';

function render() {
  const hash = location.hash.slice(1);
  key = !location.search && /^(?:[A-Fa-f0-9]{64}|npub1[023456789acdefghjklmnpqrstuvwxyz]{58})$/.test(hash) ? hash.toLowerCase() : '';
  const broken = !key && (hash || location.search);
  byId('identity').hidden = byId('backup').hidden = openChat.hidden = !key;
  byId('identity').open = false;
  byId('short').textContent = key ? key.slice(0,10) + '…' + key.slice(-10) : '';
  byId('key').textContent = key;
  byId('manual').hidden = true;
  byId('manual').value = '';
  byId('copy').textContent = 'Скопировать приглашение';
  byId('actions').classList.remove('downloaded');
  openChat.removeAttribute('href');
  statusLine.textContent = '';
  byId('title').textContent = key ? 'Вас пригласили в Такт' : broken ? 'Ссылка неполная' : 'Такт для Android';
  byId('lead').textContent = key
    ? 'Личный чат со сквозным шифрованием. Номер телефона не нужен.'
    : broken ? 'В ссылке нет полного адреса. Попросите отправителя переслать приглашение целиком.'
    : 'Для перехода в личный чат после установки скопируйте сообщение с приглашением целиком и нажмите «Вставить приглашение» в Такте.';
  byId('how').textContent = 'Если Такт ещё не установлен';
  byId('how').parentElement.hidden = !key;
  download.hidden = Boolean(broken);
  if (!key) return;
  // An explicit package prevents a second custom-scheme handler from
  // intercepting the browser button. Only a tap may launch the app.
  openChat.href = 'intent://chat/' + key + '#Intent;scheme=takt;package=org.takt.trial;end';
}

byId('copy').addEventListener('click', async () => {
  if (!key) return;
  const link = site + key;
  try {
    await navigator.clipboard.writeText(link);
    if (link !== site + key) return;
    statusLine.textContent = 'Ссылка скопирована. В Такте нажмите «Вставить приглашение».';
    byId('copy').textContent = 'Приглашение скопировано';
  } catch {
    if (link !== site + key) return;
    const input = byId('manual');
    input.value = link;
    input.hidden = false;
    input.focus();
    input.select();
    byId('copy').textContent = 'Скопируйте ссылку из поля ниже';
  }
});
download.addEventListener('click', () => {
  if (!key) return;
  byId('actions').classList.add('downloaded');
  statusLine.textContent = 'После установки вернитесь сюда и нажмите «Открыть чат в Такте».';
  byId('how').textContent = 'Как вернуться в чат';
});
openChat.addEventListener('click', () => {
  statusLine.textContent = 'Если чат не открылся, скопируйте приглашение ниже и вставьте его в Такт.';
});
window.addEventListener('hashchange', render);
render();
