const status = document.querySelector('#agent-status');
try {
  const siteBase = new URL('./', import.meta.url);
  const { boot } = await import('./runtime/index.js');
  const { engine } = await boot('#agent-app', {
    originUrl: siteBase.href,
    sandboxWorkerUrl: new URL('./runtime/sandbox-worker.js', siteBase).href,
  });
  status.textContent = engine.byokKey
    ? 'Research assistant ready.'
    : 'Add a provider key in AI model settings to start a chat.';
} catch (error) {
  status.textContent = 'The assistant could not load. Use the research archive to open the local draft builder.';
  console.error('Innovator assistant startup failed', error);
}
