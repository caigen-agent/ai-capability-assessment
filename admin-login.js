const $ = id => document.getElementById(id);

$('togglePassword').addEventListener('click', () => {
  const input = $('adminPassword');
  const shouldShow = input.type === 'password';
  input.type = shouldShow ? 'text' : 'password';
  $('togglePassword').textContent = shouldShow ? '隐藏' : '显示';
  $('togglePassword').setAttribute('aria-label', shouldShow ? '隐藏密码' : '显示密码');
  input.focus();
});

$('loginForm').addEventListener('submit', async event => {
  event.preventDefault();
  const password = $('adminPassword').value;
  if (!password) {
    $('loginError').textContent = '请输入管理密码。';
    $('adminPassword').focus();
    return;
  }

  $('loginSubmit').disabled = true;
  $('loginError').textContent = '';
  try {
    const response = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    if (!response.ok) {
      $('loginError').textContent = response.status === 401 ? '密码不正确，请重新输入。' : '登录失败，请稍后重试。';
      $('adminPassword').select();
      return;
    }
    window.location.replace('/admin.html');
  } catch {
    $('loginError').textContent = '无法连接服务器，请稍后重试。';
  } finally {
    $('loginSubmit').disabled = false;
  }
});

fetch('/api/admin/session', { cache: 'no-store' })
  .then(response => response.json())
  .then(data => { if (data.authenticated) window.location.replace('/admin.html'); })
  .catch(() => {});
