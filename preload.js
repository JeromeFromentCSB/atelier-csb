const { contextBridge, ipcRenderer } = require('electron');

// Le preload tourne dans la fenêtre principale ET dans chaque module (iframe,
// nodeIntegrationInSubFrames) : on corrige ici, une fois pour toute l'appli, le bug Electron où
// un clic dans un champ ne permet plus de taper (après un confirm()/alert() ou quand une
// <webview> a gardé le focus clavier). Si, juste après le clic, le champ n'a pas réellement le
// focus, on demande au processus principal de rendre le clavier à la fenêtre puis on le
// redonne au champ.
const EDITABLE_SELECTOR = 'input:not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]):not([type=file]):not([type=color]):not([type=range]), textarea, select, [contenteditable=""], [contenteditable="true"]';
window.addEventListener('mousedown', (e) => {
  const target = e.target && e.target.closest ? e.target.closest(EDITABLE_SELECTOR) : null;
  if (!target || target.disabled || target.readOnly) return;
  setTimeout(() => {
    if (!target.isConnected) return;
    if (document.hasFocus() && document.activeElement === target) return;
    ipcRenderer.invoke('csb:refocus-window').then(() => {
      if (target.isConnected) target.focus();
    }).catch(() => {});
  }, 0);
}, true);

contextBridge.exposeInMainWorld('csbHost', {
  getConfig: () => ipcRenderer.invoke('csb:get-config'),
  setConfig: (partial) => ipcRenderer.invoke('csb:set-config', partial),
  openExternal: (url) => ipcRenderer.invoke('csb:open-external', url),
  platform: process.platform,
  getAppVersion: () => ipcRenderer.invoke('csb:app-version'),
  installUpdate: () => ipcRenderer.invoke('csb:install-update'),
  onUpdateStatus: (callback) => {
    const listener = (_event, payload) => callback(payload);
    ipcRenderer.on('csb:update-status', listener);
    return () => ipcRenderer.removeListener('csb:update-status', listener);
  },
  vectorize: (rgba, width, height, options) => ipcRenderer.invoke('csb:vectorize', { rgba, width, height, options }),
  emailSetCredentials: (email, appPassword, host, port) => ipcRenderer.invoke('csb:email-set-credentials', { email, appPassword, host, port }),
  emailStatus: () => ipcRenderer.invoke('csb:email-status'),
  emailDisconnect: () => ipcRenderer.invoke('csb:email-disconnect'),
  emailTestConnection: () => ipcRenderer.invoke('csb:email-test-connection'),
  emailList: (query, limit, mailbox, offset) => ipcRenderer.invoke('csb:email-list', { query, limit, mailbox, offset }),
  emailGetByUids: (uids, mailbox) => ipcRenderer.invoke('csb:email-get-by-uids', { uids, mailbox }),
  emailPinnedUids: (mailbox, skip) => ipcRenderer.invoke('csb:email-pinned-uids', { mailbox, skip }),
  emailGetMessage: (uid, mailbox) => ipcRenderer.invoke('csb:email-get-message', { uid, mailbox }),
  emailGetMessageLight: (uid, mailbox, markSeen) => ipcRenderer.invoke('csb:email-get-message-light', { uid, mailbox, markSeen }),
  emailGetAttachment: (uid, mailbox, part) => ipcRenderer.invoke('csb:email-get-attachment', { uid, mailbox, part }),
  emailListFolders: () => ipcRenderer.invoke('csb:email-list-folders'),
  demandesSearch: (gmraw, limit) => ipcRenderer.invoke('csb:demandes-search', { gmraw, limit }),
  demandesThreads: (threadIds) => ipcRenderer.invoke('csb:demandes-threads', { threadIds }),
  pdfText: (base64, maxPages) => ipcRenderer.invoke('csb:pdf-text', { base64, maxPages }),
  demandesThreadOf: (uid, mailbox) => ipcRenderer.invoke('csb:demandes-thread-of', { uid, mailbox }),
  emailLabels: (uids, add, remove) => ipcRenderer.invoke('csb:email-labels', { uids, add, remove }),
  emailSetFlags: (uid, mailbox, addFlags, removeFlags) => ipcRenderer.invoke('csb:email-set-flags', { uid, mailbox, addFlags, removeFlags }),
  emailMoveToTrash: (uid, mailbox) => ipcRenderer.invoke('csb:email-move-to-trash', { uid, mailbox }),
  emailMoveToFolder: (uid, mailbox, targetPath) => ipcRenderer.invoke('csb:email-move-to-folder', { uid, mailbox, targetPath }),
  credGet: (origin) => ipcRenderer.invoke('csb:cred-get', origin),
  credSet: (origin, username, password) => ipcRenderer.invoke('csb:cred-set', origin, username, password),
  credDelete: (origin) => ipcRenderer.invoke('csb:cred-delete', origin),
  saveAxonautImage: (filename, dataBase64) => ipcRenderer.invoke('csb:save-axonaut-image', { filename, dataBase64 }),
  getAxonautImage: (reference) => ipcRenderer.invoke('csb:get-axonaut-image', reference),
  deleteAxonautImage: (reference) => ipcRenderer.invoke('csb:delete-axonaut-image', reference),
  renameAxonautImage: (from, to) => ipcRenderer.invoke('csb:rename-axonaut-image', { from, to }),
  listDrives: () => ipcRenderer.invoke('csb:list-drives'),
  detectDropbox: () => ipcRenderer.invoke('csb:detect-dropbox'),
  listNetworkComputers: () => ipcRenderer.invoke('csb:list-network-computers'),
  listNetworkShares: (computerName) => ipcRenderer.invoke('csb:list-network-shares', computerName),
  pickFolder: () => ipcRenderer.invoke('csb:pick-folder'),
  pickPaths: (kind) => ipcRenderer.invoke('csb:pick-paths', kind),
  listDir: (dirPath) => ipcRenderer.invoke('csb:list-dir', dirPath),
  readFileBytes: (filePath) => ipcRenderer.invoke('csb:read-file-bytes', filePath),
  clipboardContent: () => ipcRenderer.invoke('csb:clipboard-content'),
  attachClipSet: (files) => ipcRenderer.invoke('csb:attach-clip-set', files),
  attachClipGet: (take) => ipcRenderer.invoke('csb:attach-clip-get', !!take),
  startSearchFiles: (rootPath, query, exts, includeRecycle) => ipcRenderer.invoke('csb:search-files-start', { rootPath, query, exts, includeRecycle }),
  onSearchFilesProgress: (callback) => {
    const listener = (_event, payload) => callback(payload);
    ipcRenderer.on('csb:search-files-progress', listener);
    return () => ipcRenderer.removeListener('csb:search-files-progress', listener);
  },
  onSearchFilesDone: (callback) => {
    const listener = (_event, payload) => callback(payload);
    ipcRenderer.on('csb:search-files-done', listener);
    return () => ipcRenderer.removeListener('csb:search-files-done', listener);
  },
  openPath: (filePath) => ipcRenderer.invoke('csb:open-path', filePath),
  resolvePath: (p) => ipcRenderer.invoke('csb:resolve-path', p),
  portablePath: (p) => ipcRenderer.invoke('csb:portable-path', p),
  showInFolder: (filePath) => ipcRenderer.invoke('csb:show-in-folder', filePath),
  htmlToPdf: (html, footerHtml, headerHtml) => ipcRenderer.invoke('csb:html-to-pdf', { html, footerHtml, headerHtml }),
  savePdf: (base64, defaultName) => ipcRenderer.invoke('csb:save-pdf', { base64, defaultName }),
  printHtml: (html, title) => ipcRenderer.invoke('csb:print-html', { html, title }),
  bringToFront: () => ipcRenderer.invoke('csb:bring-to-front'),
  openTempPdf: (base64, name) => ipcRenderer.invoke('csb:open-temp-pdf', { base64, name }),
  openDocWindow: (doc) => ipcRenderer.invoke('csb:open-doc-window', doc),
  emailSend: (message) => ipcRenderer.invoke('csb:email-send', message),
  logoDataUrl: () => ipcRenderer.invoke('csb:logo-data-url'),
  trashFile: (filePath) => ipcRenderer.invoke('csb:trash-file', filePath),
  onScanCode: (callback) => {
    const listener = (_event, text) => callback(text);
    ipcRenderer.on('csb:scan-code', listener);
    return () => ipcRenderer.removeListener('csb:scan-code', listener);
  },
  onWebviewOpenTab: (callback) => {
    const listener = (_event, url) => callback(url);
    ipcRenderer.on('csb:webview-open-tab', listener);
    return () => ipcRenderer.removeListener('csb:webview-open-tab', listener);
  }
});
