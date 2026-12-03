window.__ModuleLoader__.load({
  id: '@local/github-integration',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'github-integration'
    const TAB_ORDER = ['files', 'upload', 'search']

    const EN = {
      nav: 'GitHub',
      title: 'GitHub',
      intro: 'Bind a personal access token once for your account. The token covers every repository it can access; each task chooses its own repository and branch. The token stays in the local credential store, never in configuration.',
      connectedAs: 'Connected as {login}',
      connected: 'Connected',
      notConnected: 'Not connected',
      repoLine: '{repo} · branch {branch}',
      allRepos: 'All repositories',
      defaultBranch: 'default branch',
      tokenStored: 'Token stored locally',
      tokenEnv: 'Using {ref}',
      noToken: 'No token configured',
      bindingTitle: 'Account binding',
      bindingHint: 'Create a fine-grained or classic token with repository contents read and write. The token is account-wide; repository and branch are chosen per task with the Octocat button at the left of the composer. Leave the token blank to keep the current one, or to use GITHUB_TOKEN from the environment.',
      tokenLabel: 'Personal access token',
      showToken: 'Show token',
      hideToken: 'Hide token',
      tokenPlaceholder: 'github_pat_… or ghp_…',
      keepTokenPlaceholder: 'Leave blank to keep the current token',
      ownerLabel: 'Owner',
      repoLabel: 'Default repository',
      defaultRepoHint: 'Optional. New tasks start here and can switch repository or branch per task.',
      branchLabel: 'Branch',
      branchOptional: 'Optional; defaults to the repository default branch',
      taskRepo: 'Task repository',
      taskBranch: 'Task branch',
      chooseRepo: 'Choose repository',
      chooseBranch: 'Choose branch',
      taskPickerHint: 'Only this task uses this repository and branch. Binding only needs your GitHub account.',
      repoRowLabel: 'Repository',
      branchRowLabel: 'Branch',
      currentTask: 'Current task',
      noRepoSelected: 'No repository selected',
      searchRepos: 'Search repositories',
      noTaskRepos: 'No repositories match.',
      noTaskBranches: 'No branches are available.',
      taskBack: 'Back',
      taskPickerError: 'GitHub repositories could not be loaded.',
      connect: 'Bind account',
      disconnect: 'Disconnect',
      filesTab: 'Files',
      uploadTab: 'Upload',
      searchTab: 'Search',
      filesTitle: 'Repository files',
      refresh: 'Refresh',
      root: 'root',
      dir: 'folder',
      file: 'file',
      emptyDir: 'This folder is empty.',
      noBinding: 'Bind your account above to browse and upload files.',
      download: 'Download',
      save: 'Save file',
      close: 'Close',
      previewTitle: 'Preview',
      binaryPreview: 'Binary file. Save it to keep the full bytes.',
      previewTruncated: 'Preview truncated; saving keeps the full file.',
      uploadTitle: 'Upload a file',
      chooseFile: 'Choose a file',
      noFile: 'No file selected',
      remotePath: 'Repository path',
      remotePathRequired: 'Enter a repository path for the upload.',
      commitMessage: 'Commit message',
      upload: 'Upload',
      uploadDone: 'Uploaded {path}.',
      sizeHint: 'Files up to {size} are accepted.',
      uploadReplaceHint: 'A file at the same path is replaced.',
      overwriteConfirm: 'A file already exists at {path}. Replace it?',
      searchTitle: 'Search GitHub',
      searchPlaceholder: 'Search repositories, code, or issues',
      search: 'Search',
      searchResults: 'Showing {shown} of {total} results',
      noResults: 'No results.',
      openOnGithub: 'Open on GitHub',
      scopeRepos: 'Repositories',
      scopeCode: 'Code in default repository',
      scopeIssues: 'Issues and pull requests',
      scopeLabel: 'Scope',
      queryLabel: 'Query',
      statusLabel: 'Connection status',
      statusUnavailable: 'Status unavailable',
      statusUnavailableHint: 'The plugin route could not be read. Retry, or reload the page.',
      tokenCheckFailed: 'Connected, but the token check failed',
      tokenCheckFailedHint: 'The stored token was rejected. Bind again with a valid token.',
      errorNoBinding: 'Bind a GitHub account first.',
      boundNotice: 'GitHub account bound.',
      defaultRepoNeeded: 'No default repository is set. Choose a repository and branch at the left of the composer for each task, or set a default repository above to enable the settings browser.',
      unboundNotice: 'Binding removed.',
      unbindConfirm: 'Remove the locally stored binding and token? The token stays valid on GitHub until you revoke it at github.com/settings/tokens. A GITHUB_TOKEN from the environment is not removed.',
      loading: 'Working…',
      loadingFiles: 'Loading files…',
      filesUnavailable: 'Files could not be loaded.',
      retry: 'Retry',
      required: 'An owner is required.',
      codeHint: 'Code search runs inside the default repository; choose another repository in the task picker.',
      branchPlaceholder: 'main',
      pathPlaceholder: 'docs/guide.md',
      messagePlaceholder: 'Update docs/guide.md',
      defaultCommit: 'Upload {name}',
      fileTooLarge: 'This file exceeds the configured size limit.',
      errUnauthenticated: 'The GitHub token is missing or rejected. Bind again in Settings > GitHub.',
      errNotFound: 'GitHub did not find that resource, or the token cannot access it.',
      errRateLimited: 'GitHub rate limit reached. Wait and try again.',
      errTimeout: 'GitHub did not answer in time.',
      errNotBound: 'Bind a repository first.',
      errTooLarge: 'The file exceeds the size limit.',
      errValidation: 'GitHub rejected the request.',
      errNetwork: 'Cannot reach GitHub. Check the network or proxy.',
      errCancelled: 'The request was cancelled.',
      errInternal: 'The plugin failed to complete the request.',
      errSession: 'The browser session expired. Reload the page.',
      errUnknown: 'The request failed.',
    }

    const ZH = {
      nav: 'GitHub',
      title: 'GitHub',
      intro: '绑定个人访问令牌一次，即可覆盖令牌可访问的所有仓库。每个任务分别选择自己的仓库和分支；令牌保存在本地凭据库中，不会写入配置文件。',
      connectedAs: '已连接为 {login}',
      connected: '已连接',
      notConnected: '未连接',
      repoLine: '{repo} · 分支 {branch}',
      allRepos: '所有仓库',
      defaultBranch: '默认分支',
      tokenStored: '令牌已保存在本地',
      tokenEnv: '正在使用 {ref}',
      noToken: '未配置令牌',
      bindingTitle: '账户绑定',
      bindingHint: '请创建一个具有仓库内容读写权限的细粒度或经典令牌。令牌是账户级的；仓库和分支在输入框左侧的 Octocat 按钮中按任务选择。令牌留空表示沿用当前令牌，或使用环境变量 GITHUB_TOKEN。',
      tokenLabel: '个人访问令牌',
      showToken: '显示令牌',
      hideToken: '隐藏令牌',
      tokenPlaceholder: 'github_pat_… 或 ghp_…',
      keepTokenPlaceholder: '留空以沿用当前令牌',
      ownerLabel: '所有者',
      repoLabel: '默认仓库',
      defaultRepoHint: '可选。新任务默认使用它，也可以在任务中切换仓库或分支。',
      branchLabel: '分支',
      branchOptional: '可选，默认使用仓库默认分支',
      taskRepo: '任务仓库',
      taskBranch: '任务分支',
      chooseRepo: '选择仓库',
      chooseBranch: '选择分支',
      taskPickerHint: '只有当前任务使用这个仓库和分支；绑定只需要 GitHub 账户。',
      repoRowLabel: '仓库',
      branchRowLabel: '分支',
      currentTask: '当前任务',
      noRepoSelected: '尚未选择仓库',
      searchRepos: '搜索仓库',
      noTaskRepos: '没有匹配的仓库。',
      noTaskBranches: '没有可用的分支。',
      taskBack: '返回',
      taskPickerError: '无法加载 GitHub 仓库。',
      connect: '绑定账户',
      disconnect: '断开连接',
      filesTab: '文件',
      uploadTab: '上传',
      searchTab: '搜索',
      filesTitle: '仓库文件',
      refresh: '刷新',
      root: '根目录',
      dir: '目录',
      file: '文件',
      emptyDir: '此文件夹为空。',
      noBinding: '请在上方绑定账户后再浏览或上传文件。',
      download: '下载',
      save: '保存文件',
      close: '关闭',
      previewTitle: '预览',
      binaryPreview: '二进制文件，保存后可获得完整内容。',
      previewTruncated: '预览已截断，保存时会写入完整文件。',
      uploadTitle: '上传文件',
      chooseFile: '选择文件',
      noFile: '尚未选择文件',
      remotePath: '仓库内路径',
      remotePathRequired: '请输入上传到仓库的路径。',
      commitMessage: '提交说明',
      upload: '上传',
      uploadDone: '已上传 {path}。',
      sizeHint: '支持不超过 {size} 的文件。',
      uploadReplaceHint: '同一路径的已有文件会被替换。',
      overwriteConfirm: '{path} 已存在，要替换它吗？',
      searchTitle: '搜索 GitHub',
      searchPlaceholder: '搜索仓库、代码或议题',
      search: '搜索',
      searchResults: '显示 {shown} / {total} 条结果',
      noResults: '没有结果。',
      openOnGithub: '在 GitHub 中打开',
      scopeRepos: '仓库',
      scopeCode: '默认仓库中的代码',
      scopeIssues: '议题与合并请求',
      scopeLabel: '范围',
      queryLabel: '关键词',
      statusLabel: '连接状态',
      statusUnavailable: '无法读取状态',
      statusUnavailableHint: '无法访问插件路由。请重试，或刷新页面。',
      tokenCheckFailed: '已连接，但令牌校验失败',
      tokenCheckFailedHint: '保存的令牌被拒绝，请使用有效令牌重新绑定。',
      errorNoBinding: '请先绑定 GitHub 账户。',
      boundNotice: 'GitHub 账户已绑定。',
      defaultRepoNeeded: '尚未设置默认仓库。请在每个任务的输入框左侧选择仓库和分支；或在上方设置默认仓库以启用设置页浏览。',
      unboundNotice: '绑定已移除。',
      unbindConfirm: '要移除本地保存的绑定和令牌吗？令牌在 GitHub 上仍然有效，直到你在 github.com/settings/tokens 撤销它。环境变量中的 GITHUB_TOKEN 不会被移除。',
      loading: '处理中…',
      loadingFiles: '正在加载文件…',
      filesUnavailable: '无法加载文件。',
      retry: '重试',
      required: '必须填写所有者。',
      codeHint: '代码搜索在默认仓库内执行；可在任务选择器中切换仓库。',
      branchPlaceholder: 'main',
      pathPlaceholder: 'docs/guide.md',
      messagePlaceholder: '更新 docs/guide.md',
      defaultCommit: '上传 {name}',
      fileTooLarge: '文件超过了配置的大小限制。',
      errUnauthenticated: 'GitHub 令牌缺失或被拒绝，请在「设置 > GitHub」中重新绑定。',
      errNotFound: 'GitHub 未找到该资源，或令牌无权访问。',
      errRateLimited: '已触发 GitHub 频率限制，请稍后再试。',
      errTimeout: 'GitHub 响应超时。',
      errNotBound: '请先绑定仓库。',
      errTooLarge: '文件超过大小限制。',
      errValidation: 'GitHub 拒绝了该请求。',
      errNetwork: '无法连接 GitHub，请检查网络或代理。',
      errCancelled: '请求已取消。',
      errInternal: '插件执行请求失败。',
      errSession: '浏览器会话已过期，请刷新页面。',
      errUnknown: '请求失败。',
    }

    const CSS = `
.ghp-root { display: flex; flex-direction: column; gap: 12px; max-width: 760px; color: var(--dsw-alias-label-primary); }
.ghp-heading { margin: 0; font-size: 18px; line-height: 24px; font-weight: 600; }
.ghp-intro { margin: 0; font-size: 13px; line-height: 1.6; color: var(--dsw-alias-label-tertiary); }
.ghp-card { display: flex; flex-direction: column; gap: 12px; padding: 14px 16px; border: 0.5px solid var(--dsw-alias-settings-card-stroke); border-radius: var(--dsw-radius-md); background: var(--dsw-alias-settings-card-fill); }
.ghp-cardTitle { margin: 0; font-size: 14px; line-height: 20px; font-weight: 600; }
.ghp-statusRow { display: flex; align-items: center; gap: 12px; }
.ghp-dot { flex: none; width: 8px; height: 8px; border-radius: 50%; background: var(--dsw-alias-state-idle-primary); }
.ghp-dot-on { background: var(--dsw-alias-state-success-primary); }
.ghp-dot-warn { background: var(--dsw-alias-state-warn-primary); }
.ghp-statusText { display: flex; flex-direction: column; gap: 2px; min-width: 0; flex: 1; }
.ghp-statusTitle { font-size: 13px; font-weight: 600; line-height: 1.4; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ghp-statusMeta { font-size: 12px; line-height: 1.5; color: var(--dsw-alias-label-tertiary); }
.ghp-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px 12px; }
.ghp-full { grid-column: 1 / -1; }
.ghp-field { display: flex; flex-direction: column; gap: 5px; min-width: 0; }
.ghp-label { font-size: 12px; font-weight: 500; line-height: 1.5; color: var(--dsw-alias-label-secondary); }
.ghp-input, .ghp-select { height: 32px; padding: 0 10px; border: 0.5px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-sm); background: var(--dsw-alias-bg-layer-1); font: inherit; font-size: 13px; color: var(--dsw-alias-label-primary); min-width: 0; }
.ghp-input:disabled, .ghp-select:disabled { opacity: 0.6; }
.ghp-input:focus-visible, .ghp-select:focus-visible, .ghp-btn:focus-visible, .ghp-tab:focus-visible, .ghp-crumb:focus-visible, .ghp-result:focus-visible { outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary)); outline-offset: 2px; }
.ghp-row:focus-visible { outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary)); outline-offset: -2px; }
.ghp-secret { position: relative; display: flex; min-width: 0; }
.ghp-secretInput { width: 100%; padding-right: 38px; font-family: var(--dsw-font-mono); }
.ghp-secretInput.ghp-secretHidden { color: transparent; -webkit-text-fill-color: transparent; caret-color: var(--dsw-alias-label-primary); }
.ghp-secretMask { position: absolute; top: 0; left: 11px; right: 38px; height: 32px; line-height: 32px; overflow: hidden; white-space: nowrap; font-family: var(--dsw-font-mono); font-size: 13px; color: var(--dsw-alias-label-primary); pointer-events: none; user-select: none; }
.ghp-secretToggle { position: absolute; top: 4px; right: 4px; display: inline-flex; align-items: center; justify-content: center; width: 24px; height: 24px; padding: 0; border: 0; border-radius: var(--dsw-radius-xs); background: transparent; color: var(--dsw-alias-label-tertiary); cursor: pointer; }
.ghp-secretToggle:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.ghp-secretToggle:focus-visible { outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary)); outline-offset: 2px; }
.ghp-combo { position: relative; display: flex; align-items: center; gap: 6px; min-width: 0; }
.ghp-combo > .ghp-input { flex: 1 1 auto; }
.ghp-comboToggle { flex: none; display: inline-flex; align-items: center; justify-content: center; width: 30px; height: 32px; padding: 0; border: 0.5px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-sm); background: transparent; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 12px; line-height: 1; cursor: pointer; }
.ghp-comboToggle:not(:disabled):hover { background: var(--dsw-alias-interactive-bg-hover); }
.ghp-comboToggle:disabled { opacity: 0.5; cursor: default; }
.ghp-comboToggle:focus-visible { outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary)); outline-offset: 2px; }
.ghp-menu { position: absolute; top: calc(100% + 4px); right: 0; z-index: 40; min-width: 180px; max-height: 220px; margin: 0; padding: 4px; overflow: auto; list-style: none; border: 0.5px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-md); background: var(--dsw-alias-bg-layer-1); box-shadow: 0 6px 20px rgba(0, 0, 0, 0.18); }
.ghp-menuItem { display: block; width: 100%; padding: 6px 10px; border: 0; border-radius: var(--dsw-radius-xs); background: transparent; color: var(--dsw-alias-label-primary); font: inherit; font-size: 13px; line-height: 1.5; text-align: start; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; cursor: pointer; }
.ghp-menuItem:hover, .ghp-menuItem:focus-visible { background: var(--dsw-alias-interactive-bg-hover); }
.ghp-menuItem[data-selected='true'] { color: var(--dsw-alias-link); font-weight: 500; }
.ghp-taskButton { appearance: none; -webkit-appearance: none; position: relative; display: inline-flex !important; align-items: center; justify-content: center; width: 30px !important; min-width: 30px; height: 28px; padding: 0 !important; border: 0 !important; border-radius: var(--dsw-radius-sm); background: transparent !important; box-shadow: none !important; outline: none; color: var(--dsw-alias-label-secondary); cursor: pointer; }
.ghp-taskButton > svg { position: absolute; left: 3px; top: 50%; transform: translateY(-50%); }
.ghp-taskChevronSlot { position: absolute; right: 2px; top: 50%; transform: translateY(-50%); display: inline-flex; }
.ghp-taskButton:not(:disabled):hover { background: var(--dsw-alias-interactive-bg-hover) !important; color: var(--dsw-alias-label-primary); }
.ghp-taskButton:disabled { opacity: 0.55; cursor: default; }
.ghp-taskButton:focus-visible { outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary)); outline-offset: 2px; }
.ghp-taskChevron { display: inline-flex; flex: none; color: var(--dsw-alias-label-tertiary); transition: transform 0.12s ease; }
.ghp-taskChevronSlot .ghp-taskChevron { position: static; transform: none; }
.ghp-taskChevron svg { width: 9px; height: 9px; }
.ghp-taskChevronSlot .ghp-taskChevron[data-open='true'] { transform: rotate(180deg); }
.ghp-taskAnchor { position: relative; display: inline-flex; align-items: center; }
.ghp-taskMenu { box-sizing: border-box; position: absolute; left: 0; bottom: calc(100% + 8px); z-index: 80; display: flex; flex-direction: column; gap: 1px; width: min(272px, calc(100vw - 20px)); padding: 5px; border: 0.5px solid var(--dsw-alias-border-l2); border-radius: 10px; background: var(--dsw-alias-bg-layer-1); box-shadow: 0 10px 28px rgba(0, 0, 0, 0.20); }
.ghp-taskSubMenu { box-sizing: border-box; position: absolute; z-index: 85; display: flex; flex-direction: column; width: min(260px, calc(100vw - 20px)); max-height: 320px; padding: 5px; overflow: hidden; border: 0.5px solid var(--dsw-alias-border-l2); border-radius: 10px; background: var(--dsw-alias-bg-layer-1); box-shadow: 0 10px 28px rgba(0, 0, 0, 0.20); }
.ghp-taskMenuHead { display: flex; align-items: center; gap: 4px; padding: 2px 2px 4px; }
.ghp-taskMenuBack { display: inline-flex; align-items: center; justify-content: center; flex: none; width: 24px; height: 24px; padding: 0; border: 0; border-radius: var(--dsw-radius-xs); background: transparent; color: var(--dsw-alias-label-tertiary); font: inherit; font-size: 16px; line-height: 1; cursor: pointer; }
.ghp-taskMenuBack:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.ghp-taskMenuBack:focus-visible, .ghp-taskMenuRow:focus-visible, .ghp-taskMenuOption:focus-visible, .ghp-taskMenuSearch:focus-visible { outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary)); outline-offset: 1px; }
.ghp-taskMenuTitle { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 12px; font-weight: 600; line-height: 1.5; color: var(--dsw-alias-label-primary); }
.ghp-taskMenuRow { display: flex; align-items: center; gap: 9px; width: 100%; height: 32px; padding: 0 8px; border: 0; border-radius: 6px; background: transparent; color: var(--dsw-alias-label-primary); font: inherit; font-size: 13px; text-align: left; cursor: pointer; }
.ghp-taskMenuRowIcon { display: inline-flex; flex: none; color: var(--dsw-alias-label-secondary); }
.ghp-taskMenuRow:not(:disabled):hover { background: var(--dsw-alias-interactive-bg-hover); }
.ghp-taskMenuRow[data-open='true'] { background: var(--dsw-alias-interactive-bg-hover); }
.ghp-taskMenuRow:disabled { opacity: 0.55; cursor: default; }
.ghp-taskMenuRowLabel { flex: none; font-size: 13px; line-height: 1.5; color: var(--dsw-alias-label-primary); }
.ghp-taskMenuRowValue { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; text-align: right; font-size: 12px; line-height: 1.5; color: var(--dsw-alias-label-tertiary); }
.ghp-taskMenuRowChevron { display: inline-flex; flex: none; color: var(--dsw-alias-label-tertiary); }
.ghp-taskMenuRowChevron svg { width: 10px; height: 10px; }
.ghp-taskMenuFooterChip { display: inline-flex; align-items: center; align-self: flex-end; gap: 6px; max-width: 100%; margin: 3px 2px 1px auto; padding: 6px 9px; border-radius: var(--dsw-radius-sm); background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-secondary); font-size: 11px; line-height: 1.4; }
.ghp-taskMenuFooterValue { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 198px; }
.ghp-taskMenuFooterChevron { display: inline-flex; flex: none; color: var(--dsw-alias-label-tertiary); transform: rotate(180deg); }
.ghp-taskMenuFooterChevron svg { width: 9px; height: 9px; }
.ghp-taskMenuSearch { height: 30px; margin: 1px 4px 4px; padding: 0 9px; border: 0.5px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-sm); background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); font: inherit; font-size: 12px; }
.ghp-taskMenuList { display: flex; flex-direction: column; gap: 1px; flex: 1 1 auto; min-height: 0; overflow: auto; padding: 1px; }
.ghp-taskMenuOption { display: flex; align-items: center; gap: 8px; width: 100%; height: 30px; padding: 0 8px; border: 0; border-radius: 6px; background: transparent; color: var(--dsw-alias-label-primary); font: inherit; font-size: 13px; text-align: left; cursor: pointer; }
.ghp-taskMenuOption:not(:disabled):hover { background: var(--dsw-alias-interactive-bg-hover); }
.ghp-taskMenuOption[data-selected='true'] { color: var(--dsw-alias-link); }
.ghp-taskMenuOptionText { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ghp-taskMenuOptionCheck { display: inline-flex; flex: none; color: var(--dsw-alias-link); }
.ghp-taskMenuEmpty { margin: 0; padding: 12px 8px; font-size: 11px; line-height: 1.5; color: var(--dsw-alias-label-tertiary); text-align: center; }
.ghp-taskMenuError { margin: 2px 6px; font-size: 11px; line-height: 1.5; color: var(--dsw-alias-state-error-primary, #c0392b); }
.ghp-hint { margin: 0; font-size: 12px; line-height: 1.5; color: var(--dsw-alias-label-tertiary); }
.ghp-actions { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.ghp-btn { display: inline-flex; align-items: center; justify-content: center; height: 30px; padding: 0 12px; border: 0.5px solid transparent; border-radius: var(--dsw-radius-sm); font: inherit; font-size: 13px; line-height: 1; cursor: pointer; }
.ghp-btn:disabled { opacity: 0.55; cursor: default; }
.ghp-btn-primary { background: var(--dsw-alias-button-primary-fill); color: var(--dsw-alias-label-on-color); }
.ghp-btn-primary:not(:disabled):hover { background: var(--dsw-alias-button-primary-hover); }
.ghp-btn-ghost { background: transparent; border-color: var(--dsw-alias-border-l2); color: var(--dsw-alias-label-primary); }
.ghp-btn-ghost:not(:disabled):hover { background: var(--dsw-alias-interactive-bg-hover); }
.ghp-btn-link { height: auto; padding: 2px 0; border: 0; background: transparent; color: var(--dsw-alias-link); }
.ghp-btn-link:not(:disabled):hover { text-decoration: underline; }
.ghp-tabs { display: flex; align-items: flex-end; gap: 22px; margin-top: 2px; border-bottom: 0.5px solid var(--dsw-alias-border-l2); }
.ghp-tab { position: relative; border: 0; padding: 7px 1px 9px; background: transparent; color: var(--dsw-alias-label-tertiary); font: inherit; font-size: 13px; line-height: 20px; cursor: pointer; }
.ghp-tab[data-active='true'] { color: var(--dsw-alias-label-primary); }
.ghp-tab[data-active='true']::after, .ghp-tab:focus-visible::after { position: absolute; right: 0; bottom: -1px; left: 0; height: 2px; border-radius: 2px 2px 0 0; background: var(--dsw-alias-label-primary); content: ''; }
.ghp-tab:disabled { opacity: 0.6; cursor: default; }
.ghp-panel { display: flex; flex-direction: column; gap: 12px; }
.ghp-panel[hidden] { display: none; }
.ghp-toolbar { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.ghp-crumbs { display: flex; align-items: center; gap: 2px; flex-wrap: wrap; font-size: 12px; color: var(--dsw-alias-label-tertiary); }
.ghp-crumb { border: 0; background: transparent; padding: 2px 4px; border-radius: var(--dsw-radius-xs); color: var(--dsw-alias-label-secondary); font: inherit; font-size: 12px; cursor: pointer; }
.ghp-crumb:hover { background: var(--dsw-alias-interactive-bg-hover); }
.ghp-crumbSep { opacity: 0.6; }
.ghp-list { display: flex; flex-direction: column; border: 0.5px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-md); overflow: hidden; }
.ghp-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; width: 100%; padding: 8px 12px; border: 0; border-bottom: 0.5px solid var(--dsw-alias-border-l1); background: transparent; font: inherit; font-size: 13px; color: var(--dsw-alias-label-primary); text-align: start; cursor: pointer; }
.ghp-row:last-child { border-bottom: 0; }
.ghp-row:hover { background: var(--dsw-alias-interactive-bg-hover); }
.ghp-rowName { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ghp-rowNameDir { font-weight: 500; }
.ghp-rowMeta { flex: none; font-size: 12px; color: var(--dsw-alias-label-tertiary); }
.ghp-empty { margin: 0; padding: 10px 12px; font-size: 13px; color: var(--dsw-alias-label-tertiary); }
.ghp-preview { display: flex; flex-direction: column; gap: 8px; padding: 12px; border: 0.5px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-md); background: var(--dsw-alias-bg-layer-1); }
.ghp-previewHead { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
.ghp-previewName { font-size: 13px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ghp-pre { margin: 0; max-height: 320px; overflow: auto; padding: 10px 12px; border-radius: var(--dsw-radius-sm); background: var(--dsw-alias-markdown-code-block); font-family: var(--dsw-font-mono); font-size: 12px; line-height: 1.6; white-space: pre-wrap; word-break: break-word; }
.ghp-fileInput { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
.ghp-results { display: flex; flex-direction: column; border: 0.5px solid var(--dsw-alias-border-l2); border-radius: var(--dsw-radius-md); overflow: hidden; }
.ghp-result { display: flex; flex-direction: column; gap: 2px; padding: 10px 12px; border-bottom: 0.5px solid var(--dsw-alias-border-l1); text-decoration: none; color: inherit; }
.ghp-result:last-child { border-bottom: 0; }
.ghp-result:hover { background: var(--dsw-alias-interactive-bg-hover); }
.ghp-resultTitle { font-size: 13px; font-weight: 500; color: var(--dsw-alias-link); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ghp-resultSub { font-size: 12px; line-height: 1.5; color: var(--dsw-alias-label-secondary); }
.ghp-resultMeta { font-size: 11px; line-height: 1.5; color: var(--dsw-alias-label-tertiary); }
.ghp-link { font-size: 12px; color: var(--dsw-alias-link); text-decoration: none; }
.ghp-link:hover { text-decoration: underline; }
.ghp-error { margin: 0; padding: 9px 12px; border-radius: var(--dsw-radius-sm); background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-state-error-primary); font-size: 12px; line-height: 1.5; }
.ghp-notice { margin: 0; padding: 9px 12px; border-radius: var(--dsw-radius-sm); background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-state-success-primary); font-size: 12px; line-height: 1.5; }
@media (max-width: 560px) { .ghp-grid { grid-template-columns: 1fr; } }
`

    /** Stable failure codes mapped to localized copy. */
    const ERROR_KEYS = {
      unauthenticated: 'errUnauthenticated',
      'not-found': 'errNotFound',
      'rate-limited': 'errRateLimited',
      timeout: 'errTimeout',
      'not-bound': 'errNotBound',
      'too-large': 'errTooLarge',
      'payload-too-large': 'errTooLarge',
      validation: 'errValidation',
      network: 'errNetwork',
      cancelled: 'errCancelled',
      internal: 'errInternal',
      session: 'errSession',
    }

    /**
     * Format a byte count for compact metadata.
     * @param {number | null | undefined} value - bytes.
     * @returns {string} readable size, or an empty string when unknown.
     */
    function formatSize(value) {
      if (typeof value !== 'number' || !Number.isFinite(value) || value <= 0) return ''
      if (value < 1024) return `${value} B`
      if (value < 1024 * 1024) return `${(value / 1024).toFixed(1)} KB`
      return `${(value / (1024 * 1024)).toFixed(1)} MB`
    }

    /**
     * Eye glyph for the token visibility toggle.
     * @param {boolean} visible - whether the token text is visible.
     * @returns {import('react').ReactElement} inline SVG icon.
     */
    function eyeIcon(visible) {
      return h('svg', {
        width: 16,
        height: 16,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.8,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
        style: { display: 'block' },
      }, [
        h('path', { key: 'eye', d: 'M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z' }),
        h('circle', { key: 'pupil', cx: 12, cy: 12, r: 2.5 }),
        visible ? null : h('path', { key: 'slash', d: 'M4 4 20 20' }),
      ])
    }

    /**
     * Octocat mark for the task repository button.
     * @returns {import('react').ReactElement} inline SVG icon.
     */
    function octocatIcon() {
      return h('svg', {
        width: 14,
        height: 14,
        viewBox: '0 0 16 16',
        fill: 'currentColor',
        'aria-hidden': true,
        style: { display: 'block', flex: 'none' },
      }, h('path', {
        d: 'M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z',
      }))
    }

    /**
     * Small filled 16px icon from one path.
     * @param {string} path - SVG path.
     * @returns {import('react').ReactElement} inline SVG icon.
     */
    function menuIcon(path) {
      return h('svg', {
        width: 14,
        height: 14,
        viewBox: '0 0 16 16',
        fill: 'currentColor',
        'aria-hidden': true,
        style: { display: 'block', flex: 'none' },
      }, h('path', { d: path }))
    }

    /** @returns {import('react').ReactElement} repository icon. */
    function repoIcon() {
      return menuIcon('M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.25.25 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z')
    }

    /** @returns {import('react').ReactElement} branch icon. */
    function branchIcon() {
      return menuIcon('M9.5 3.25a2.25 2.25 0 1 1 3 2.122V6A2.5 2.5 0 0 1 10 8.5H6a1 1 0 0 0-1 1v1.128a2.251 2.251 0 1 1-1.5 0V5.372a2.25 2.25 0 1 1 1.5 0v1.836A2.493 2.493 0 0 1 6 7h4a1 1 0 0 0 1-1v-.628A2.25 2.25 0 0 1 9.5 3.25Zm-6 0a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Zm8.25-.75a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5ZM4.25 12a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Z')
    }

    /** @returns {import('react').ReactElement} right chevron icon. */
    function chevronIcon() {
      return menuIcon('m6.22 3.22 4.56 4.56a.75.75 0 0 1 0 1.06l-4.56 4.56a.749.749 0 1 1-1.06-1.06L8.69 8 5.16 4.47a.749.749 0 1 1 1.06-1.06Z')
    }

    /** @returns {import('react').ReactElement} down chevron icon. */
    function downChevronIcon() {
      return menuIcon('M3.22 5.72a.75.75 0 0 1 1.06 0L8 9.44l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L3.22 6.78a.75.75 0 0 1 0-1.06Z')
    }

    /** @returns {import('react').ReactElement} check icon. */
    function checkIcon() {
      return menuIcon('M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 1 1 1.06-1.06L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z')
    }

    /** @returns {import('react').ReactElement} back arrow icon. */
    function backIcon() {
      return menuIcon('M7.78 3.22a.75.75 0 0 1 0 1.06L4.06 8l3.72 3.72a.749.749 0 1 1-1.06 1.06L2.47 8.53a.75.75 0 0 1 0-1.06l4.25-4.25a.75.75 0 0 1 1.06 0Z')
    }

    /**
     * Decode standard base64 into bytes.
     * @param {string} base64 - encoded text.
     * @returns {Uint8Array} decoded bytes.
     */
    function base64ToBytes(base64) {
      const binary = atob(base64)
      const bytes = new Uint8Array(binary.length)
      for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index)
      return bytes
    }

    /**
     * Encode a browser File as standard base64.
     * @param {File} file - chosen file.
     * @returns {Promise<string>} base64 text.
     */
    async function fileToBase64(file) {
      const bytes = new Uint8Array(await file.arrayBuffer())
      const chunk = 0x8000
      let binary = ''
      for (let offset = 0; offset < bytes.length; offset += chunk) {
        binary += String.fromCharCode.apply(null, bytes.subarray(offset, offset + chunk))
      }
      return btoa(binary)
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        const t = ctx.locale.bind(NS)
        ctx.effect(() => ctx.locale.register(NS, 'en', EN), 'github-integration: en dictionary')
        ctx.effect(() => ctx.locale.register(NS, 'zh', ZH), 'github-integration: zh dictionary')

        /**
         * Call the plugin's Host route.
         * @param {string} op - operation name.
         * @param {Record<string, unknown>} params - operation parameters.
         * @returns {Promise<any>} operation result.
         */
        async function call(op, params) {
          let response
          try {
            response = await fetch(new URL('github-integration/rpc', document.baseURI), {
              method: 'POST',
              headers: { 'content-type': 'application/json' },
              body: JSON.stringify({ op, params }),
              signal: typeof AbortSignal.timeout === 'function' ? AbortSignal.timeout(90_000) : undefined,
            })
          } catch (failure) {
            const error = new Error(t('errNetwork'))
            error.code = failure?.name === 'TimeoutError' ? 'timeout' : 'network'
            throw error
          }
          let body
          try {
            body = await response.json()
          } catch {
            body = undefined
          }
          if (body === undefined) {
            const error = new Error(response.status === 401 ? t('errSession') : `HTTP ${response.status}`)
            error.code = response.status === 401 ? 'session' : 'http'
            throw error
          }
          if (body.ok !== true) {
            const error = new Error(typeof body.error?.message === 'string' ? body.error.message : t('errUnknown'))
            error.code = body.error?.code
            throw error
          }
          return body.data
        }

        /**
         * Compact repository/branch selector for the current task.
         * The Host persists this per session; the agent tool and the settings
         * browser stay independent.
         * @param {{ sessionId?: string }} props - session injection props.
         * @returns {import('react').ReactElement | null} the controls.
         */
        function TaskRepoPicker({ sessionId }) {
          const [ready, setReady] = React.useState(false)
          const [bound, setBound] = React.useState(false)
          const [repositories, setRepositories] = React.useState([])
          const [target, setTarget] = React.useState(null)
          const [fallback, setFallback] = React.useState(null)
          const [branches, setBranches] = React.useState([])
          const [busy, setBusy] = React.useState(false)
          const [error, setError] = React.useState('')
          const [login, setLogin] = React.useState('')
          const [menuOpen, setMenuOpen] = React.useState(false)
          const [submenu, setSubmenu] = React.useState('')
          const [submenuOffset, setSubmenuOffset] = React.useState({ left: 0, top: 0, maxHeight: 320, flipped: false })
          const [repoFilter, setRepoFilter] = React.useState('')
          const anchorRef = React.useRef(null)
          const buttonRef = React.useRef(null)
          const menuRef = React.useRef(null)
          const repoRowRef = React.useRef(null)
          const branchRowRef = React.useRef(null)
          const submenuTimer = React.useRef(null)

          const effective = target ?? fallback
          const repoFull = effective !== null && typeof effective?.owner === 'string' && typeof effective?.repo === 'string'
            ? `${effective.owner}/${effective.repo}`
            : ''
          const branch = typeof effective?.branch === 'string' ? effective.branch : ''

          async function loadBranches(repo) {
            if (repo === '') {
              setBranches([])
              return []
            }
            const view = await call('branches', { repo })
            const names = Array.isArray(view?.branches)
              ? view.branches.map((entry) => entry?.name).filter((name) => typeof name === 'string' && name !== '')
              : []
            setBranches([...new Set(names)])
            return names
          }

          React.useEffect(() => {
            let cancelled = false
            async function refresh() {
              setReady(false)
              setMenuOpen(false)
              setSubmenu('')
              setRepoFilter('')
              setError('')
              try {
                const statusView = await call('status', {})
                if (cancelled) return
                if (statusView?.bound !== true) {
                  setBound(false)
                  setReady(true)
                  return
                }
                const [reposView, targetView] = await Promise.all([
                  call('list_repos', {}),
                  typeof sessionId === 'string' && sessionId !== ''
                    ? call('session_target', { sessionId })
                    : Promise.resolve({ target: null }),
                ])
                if (cancelled) return
                const repos = Array.isArray(reposView?.repos) ? reposView.repos : []
                const nextFallback = typeof statusView.repo === 'string' && statusView.repo !== ''
                  ? { owner: statusView.owner, repo: statusView.repo, branch: statusView.branch ?? '' }
                  : null
                const nextTarget = targetView?.target ?? null
                setRepositories(repos)
                setFallback(nextFallback)
                setTarget(nextTarget)
                setLogin(typeof statusView.login === 'string' ? statusView.login : '')
                const current = nextTarget ?? nextFallback
                if (current !== null) {
                  const nextRepo = `${current.owner}/${current.repo}`
                  try {
                    const names = await loadBranches(nextRepo)
                    if (current.branch === '' && names.length > 0) {
                      const meta = repos.find((entry) => entry.fullName === nextRepo)
                      const defaultName = meta?.defaultBranch || names[0]
                      if (nextTarget === null) setFallback({ ...current, branch: defaultName })
                    }
                  } catch {
                    if (!cancelled) setBranches([])
                  }
                }
                setBound(true)
                setReady(true)
              } catch (failure) {
                if (!cancelled) {
                  setError(failure instanceof Error ? failure.message : String(failure))
                  setReady(true)
                }
              }
            }
            void refresh()
            return () => { cancelled = true }
          }, [sessionId])

          React.useEffect(() => () => {
            if (submenuTimer.current !== null) window.clearTimeout(submenuTimer.current)
          }, [])

          React.useEffect(() => {
            if (!menuOpen) return undefined
            const onKeyDown = (event) => {
              if (event.key === 'Escape') { setMenuOpen(false); setSubmenu('') }
            }
            if (typeof window?.addEventListener === 'function') window.addEventListener('keydown', onKeyDown)
            return () => {
              if (typeof window?.removeEventListener === 'function') window.removeEventListener('keydown', onKeyDown)
            }
          }, [menuOpen])

          React.useEffect(() => {
            if (!menuOpen) return undefined
            const onPointerDown = (event) => {
              const anchor = anchorRef.current
              if (anchor !== null && event.target instanceof Node && anchor.contains(event.target)) return
              setMenuOpen(false)
              setSubmenu('')
            }
            document.addEventListener('pointerdown', onPointerDown, true)
            return () => document.removeEventListener('pointerdown', onPointerDown, true)
          }, [menuOpen])

          const toggleMenu = () => {
            if (menuOpen) {
              setMenuOpen(false)
              setSubmenu('')
              return
            }
            setSubmenu('')
            setRepoFilter('')
            setMenuOpen(true)
          }

          const chooseRepo = (nextRepo) => {
            if (busy || nextRepo === '') return
            const meta = repositories.find((entry) => entry.fullName === nextRepo)
            const nextBranch = meta?.defaultBranch || branches[0] || ''
            setBusy(true)
            setError('')
            void (async () => {
              try {
                const view = await call('session_target', { sessionId, repo: nextRepo, branch: nextBranch })
                setTarget(view?.target ?? null)
                await loadBranches(nextRepo)
                setSubmenu('')
                setRepoFilter('')
              } catch (failure) {
                setError(failure instanceof Error ? failure.message : String(failure))
              } finally {
                setBusy(false)
              }
            })()
          }

          const chooseBranch = (nextBranch) => {
            if (busy || nextBranch === '' || repoFull === '') return
            setBusy(true)
            setError('')
            void (async () => {
              try {
                const view = await call('session_target', { sessionId, repo: repoFull, branch: nextBranch })
                setTarget(view?.target ?? null)
                setSubmenu('')
                setMenuOpen(false)
              } catch (failure) {
                setError(failure instanceof Error ? failure.message : String(failure))
              } finally {
                setBusy(false)
              }
            })()
          }

          if (!ready || !bound) return null
          const repoOptions = repositories.slice()
          if (repoFull !== '' && !repoOptions.some((entry) => entry.fullName === repoFull)) {
            repoOptions.unshift({ fullName: repoFull, defaultBranch: branch })
          }
          const branchOptions = branches.slice()
          if (branch !== '' && !branchOptions.includes(branch)) branchOptions.unshift(branch)
          const filter = repoFilter.trim().toLowerCase()
          const filteredRepos = filter === ''
            ? repoOptions
            : repoOptions.filter((entry) => entry.fullName.toLowerCase().includes(filter))
          const openSubmenu = (kind) => {
            const hasContent = kind === 'repos'
              ? filteredRepos.length > 0
              : repoFull !== '' && branchOptions.length > 0
            if (!hasContent) {
              setSubmenu('')
              return
            }
            const menuRect = menuRef.current?.getBoundingClientRect?.()
            const rowRect = (kind === 'repos' ? repoRowRef.current : branchRowRef.current)?.getBoundingClientRect?.()
            if (menuRect === undefined || menuRect === null || rowRect === undefined || rowRect === null) {
              setSubmenu(kind)
              return
            }
            const viewportWidth = typeof window?.innerWidth === 'number' ? window.innerWidth : 360
            const viewportHeight = typeof window?.innerHeight === 'number' ? window.innerHeight : 640
            const width = Math.min(260, Math.max(200, viewportWidth - 20))
            const left = menuRect.left + menuRect.width + 6 + width > viewportWidth - 8
              ? -width - 6
              : menuRect.width + 6
            const spaceBelow = viewportHeight - rowRect.bottom - 8
            const spaceAbove = rowRect.top - 8
            const flipped = spaceBelow < 200
            const maxHeight = Math.max(120, Math.min(320, Math.round(flipped ? spaceAbove : spaceBelow)))
            setSubmenuOffset({
              left,
              top: Math.round((flipped ? rowRect.bottom : rowRect.top) - menuRect.top),
              maxHeight,
              flipped,
            })
            setSubmenu(kind)
          }
          const cancelSubmenuClose = () => {
            if (submenuTimer.current !== null) {
              window.clearTimeout(submenuTimer.current)
              submenuTimer.current = null
            }
          }
          const closeSubmenuSoon = () => {
            cancelSubmenuClose()
            submenuTimer.current = window.setTimeout(() => { setSubmenu('') }, 180)
          }
          const menuRow = (kind, rowRef, icon, label, value, disabled) => h('button', {
            ref: rowRef,
            type: 'button',
            className: 'ghp-taskMenuRow',
            role: 'menuitem',
            'aria-haspopup': 'menu',
            'aria-expanded': submenu === kind,
            'data-open': submenu === kind ? 'true' : undefined,
            disabled,
            onMouseEnter: () => { if (!disabled) { cancelSubmenuClose(); openSubmenu(kind) } },
            onClick: () => { if (!disabled) openSubmenu(kind) },
          },
            h('span', { className: 'ghp-taskMenuRowIcon' }, icon),
            h('span', { className: 'ghp-taskMenuRowLabel' }, label),
            h('span', { className: 'ghp-taskMenuRowValue' }, value),
            h('span', { className: 'ghp-taskMenuRowChevron' }, chevronIcon()),
          )
          const reposPanel = h(React.Fragment, null,
            h('input', {
              className: 'ghp-taskMenuSearch',
              type: 'search',
              placeholder: t('searchRepos'),
              'aria-label': t('searchRepos'),
              value: repoFilter,
              disabled: busy,
              onChange: (event) => { setRepoFilter(event.target.value) },
            }),
            h('div', { className: 'ghp-taskMenuList' },
              filteredRepos.length === 0
                ? h('p', { className: 'ghp-taskMenuEmpty' }, t('noTaskRepos'))
                : filteredRepos.map((entry) => h('button', {
                    key: entry.fullName,
                    type: 'button',
                    className: 'ghp-taskMenuOption',
                    'data-selected': entry.fullName === repoFull ? 'true' : undefined,
                    disabled: busy,
                    onClick: () => chooseRepo(entry.fullName),
                  },
                    h('span', { className: 'ghp-taskMenuOptionText' }, entry.fullName),
                    entry.fullName === repoFull ? h('span', { className: 'ghp-taskMenuOptionCheck' }, checkIcon()) : null,
                  )),
            ),
          )
          const branchesPanel = repoFull === ''
            ? h('p', { className: 'ghp-taskMenuEmpty' }, t('chooseRepo'))
            : h('div', { className: 'ghp-taskMenuList' },
                branchOptions.length === 0
                  ? h('p', { className: 'ghp-taskMenuEmpty' }, t('noTaskBranches'))
                  : branchOptions.map((name) => h('button', {
                      key: name,
                      type: 'button',
                      className: 'ghp-taskMenuOption',
                      'data-selected': name === branch ? 'true' : undefined,
                      disabled: busy,
                      onClick: () => chooseBranch(name),
                    },
                      h('span', { className: 'ghp-taskMenuOptionText' }, name),
                      name === branch ? h('span', { className: 'ghp-taskMenuOptionCheck' }, checkIcon()) : null,
                    )),
              )
          const menuTitle = t('taskRepo')
          const submenuPanel = (panel, label) => h('div', {
            className: 'ghp-taskSubMenu',
            role: 'menu',
            'aria-label': label,
            style: {
              left: submenuOffset.left,
              top: submenuOffset.top,
              maxHeight: submenuOffset.maxHeight,
              transform: submenuOffset.flipped ? 'translateY(-100%)' : undefined,
            },
            onMouseEnter: cancelSubmenuClose,
            onMouseLeave: closeSubmenuSoon,
          }, panel)
          return h(React.Fragment, null,
            h('style', { key: 'task-styles' }, CSS),
            h('div', { ref: anchorRef, className: 'ghp-taskAnchor' },
              h('button', {
                ref: buttonRef,
                type: 'button',
                className: 'ghp-taskButton',
                disabled: busy,
                'aria-haspopup': 'menu',
                'aria-expanded': menuOpen,
                'aria-label': login === '' ? t('taskRepo') : `${t('taskRepo')} @${login}`,
                title: error !== ''
                  ? error
                  : repoFull === ''
                    ? t('chooseRepo')
                    : `${repoFull}${branch === '' ? '' : ` · ${branch}`}`,
                onClick: toggleMenu,
              },
                octocatIcon(),
                h('span', { className: 'ghp-taskChevronSlot' },
                  h('span', { className: 'ghp-taskChevron', 'data-open': menuOpen ? 'true' : undefined }, downChevronIcon()),
                ),
              ),
              menuOpen
                ? h('div', {
                    ref: menuRef,
                    className: 'ghp-taskMenu',
                    role: 'menu',
                    'aria-label': menuTitle,
                    onMouseLeave: closeSubmenuSoon,
                  },
                    menuRow('repos', repoRowRef, repoIcon(), t('repoRowLabel'), repoFull === '' ? t('chooseRepo') : repoFull, false),
                    menuRow('branches', branchRowRef, branchIcon(), t('branchRowLabel'), branch === '' ? t('chooseBranch') : branch, repoFull === ''),
                    error === '' ? null : h('p', { className: 'ghp-taskMenuError' }, error),
                    submenu === 'repos' ? submenuPanel(reposPanel, t('chooseRepo')) : null,
                    submenu === 'branches' ? submenuPanel(branchesPanel, t('chooseBranch')) : null,
                  )
                : null,
            ),
          )

        }

        /**
         * The Settings > GitHub page.
         * @returns {import('react').ReactElement} the page.
         */
        function GithubSection() {
          React.useSyncExternalStore(
            (listener) => ctx.locale.subscribe(listener),
            () => ctx.locale.getSnapshot().revision,
            () => 0,
          )
          const [status, setStatus] = React.useState(null)
          const [statusState, setStatusState] = React.useState('loading')
          const [busy, setBusy] = React.useState(false)
          const [message, setMessage] = React.useState(null)
          const [tab, setTab] = React.useState('files')
          const [form, setForm] = React.useState({ token: '', owner: '', repo: '', branch: '' })
          const [tokenVisible, setTokenVisible] = React.useState(false)
          const [files, setFiles] = React.useState(null)
          const [path, setPath] = React.useState('')
          const [refInput, setRefInput] = React.useState('')
          const [uploadRef, setUploadRef] = React.useState('')
          const [branchNames, setBranchNames] = React.useState([])
          const [openBranchMenu, setOpenBranchMenu] = React.useState('')
          const [preview, setPreview] = React.useState(null)
          const [uploadFile, setUploadFile] = React.useState(null)
          const [uploadPath, setUploadPath] = React.useState('')
          const [uploadMessage, setUploadMessage] = React.useState('')
          const [searchScope, setSearchScope] = React.useState('repositories')
          const [searchQuery, setSearchQuery] = React.useState('')
          const [searchResult, setSearchResult] = React.useState(null)
          const fileInput = React.useRef(null)
          const tokenInputRef = React.useRef(null)
          const previewRef = React.useRef(null)
          const tabRefs = React.useRef({})
          const inFlight = React.useRef(0)

          /**
           * Turn one failure into localized, user-facing text.
           * @param {any} failure - thrown value.
           * @returns {string} display text.
           */
          function describeFailure(failure) {
            const key = ERROR_KEYS[failure?.code]
            if (key === undefined) {
              return failure instanceof Error ? failure.message : String(failure)
            }
            const base = t(key)
            if ((failure.code === 'validation' || failure.code === 'internal') && typeof failure.message === 'string' && failure.message !== '') {
              return `${base} ${failure.message}`
            }
            return base
          }

          /**
           * Run one interaction with busy and message bookkeeping.
           * @param {() => Promise<void>} task - the interaction.
           * @param {'bind'|'files'|'upload'|'search'} area - where failures appear.
           * @returns {Promise<void>} when it settles.
           */
          async function run(task, area = 'bind') {
            inFlight.current += 1
            setBusy(true)
            setMessage(null)
            try {
              await task()
            } catch (failure) {
              setMessage({ kind: 'error', text: describeFailure(failure), area })
            } finally {
              inFlight.current -= 1
              if (inFlight.current === 0) setBusy(false)
            }
          }

          /**
           * Show a success line in one area.
           * @param {string} text - message.
           * @param {'bind'|'files'|'upload'|'search'} area - target area.
           * @returns {void}
           */
          function notify(text, area) {
            setMessage({ kind: 'notice', text, area })
          }

          /**
           * Apply a status view to the page and both ref inputs.
           * @param {any} view - status returned by the Host.
           * @returns {void}
           */
          function applyStatus(view) {
            setStatus(view)
            setStatusState('ready')
            setTokenVisible(false)
            setForm((current) => ({
              token: '',
              owner: view.owner ?? current.owner,
              repo: view.repo ?? '',
              branch: view.branch ?? '',
            }))
            setRefInput(view.branch ?? '')
            setUploadRef((current) => view.branch ?? current)
          }

          /**
           * Load one repository directory.
           * @param {string} nextPath - repository path.
           * @param {string} [nextRef] - branch for this read.
           * @returns {Promise<any>} the listing view.
           */
          async function loadFiles(nextPath, nextRef = refInput) {
            const view = await call('list_files', { path: nextPath, ref: nextRef })
            setFiles(view)
            setPath(view.path ?? '')
            setPreview(null)
            return view
          }

          /**
           * Refresh the branch names offered by the branch inputs.
           * @returns {Promise<void>} when the suggestion list settles.
           */
          async function loadBranchNames() {
            try {
              const view = await call('branches', {})
              const names = Array.isArray(view?.branches)
                ? view.branches.map((entry) => entry?.name).filter((name) => typeof name === 'string' && name !== '')
                : []
              setBranchNames([...new Set(names)])
            } catch {
              setBranchNames([])
            }
          }

          /**
           * Read status and, for a bound repository, its root listing.
           * @returns {Promise<void>} when the page has its baseline.
           */
          async function refreshStatus() {
            setStatusState('loading')
            let view
            try {
              view = await call('status', { verify: true })
            } catch (failure) {
              setStatusState('failed')
              throw failure
            }
            applyStatus(view)
            setFiles(null)
            setPreview(null)
            setPath('')
            setSearchResult(null)
            setBranchNames([])
          }

          React.useEffect(() => {
            void run(refreshStatus, 'bind')
            // The baseline read runs once per mounted page.
            // eslint-disable-next-line react-hooks/exhaustive-deps
          }, [])

          React.useEffect(() => {
            if (preview !== null) previewRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
          }, [preview])

          const bind = () => run(async () => {
            if (form.owner.trim() === '') {
              throw new Error(t('required'))
            }
            const submittedToken = form.token.trim()
            const view = await call('bind', {
              token: submittedToken === '' ? undefined : submittedToken,
              owner: form.owner,
            })
            applyStatus(view)
            if (submittedToken !== '') {
              setForm((current) => ({ ...current, token: submittedToken }))
              setTokenVisible(false)
            }
            setFiles(null)
            setPreview(null)
            setPath('')
            setSearchResult(null)
            setBranchNames([])
            notify(t('boundNotice'), 'bind')
          }, 'bind')

          const unbind = () => run(async () => {
            if (typeof window.confirm === 'function' && !window.confirm(t('unbindConfirm'))) return
            const view = await call('unbind', {})
            applyStatus(view)
            setFiles(null)
            setPreview(null)
            setPath('')
            setSearchResult(null)
            setBranchNames([])
            notify(t('unboundNotice'), 'bind')
          }, 'bind')

          const openDirectory = (nextPath) => run(async () => {
            await loadFiles(nextPath)
          }, 'files')

          const openFile = (entry) => run(async () => {
            const view = await call('download', { path: entry.path, ref: refInput })
            setPreview(view)
          }, 'files')

          const savePreview = () => {
            if (preview === null) return
            const bytes = preview.encoding === 'base64'
              ? base64ToBytes(preview.content)
              : new TextEncoder().encode(preview.content)
            const url = URL.createObjectURL(new Blob([bytes]))
            const anchor = document.createElement('a')
            anchor.href = url
            anchor.download = preview.name
            anchor.click()
            window.setTimeout(() => URL.revokeObjectURL(url), 1000)
          }

          const chooseFile = (event) => {
            const file = event.target.files?.[0] ?? null
            setUploadFile(file)
            if (file === null) return
            setUploadPath((current) => (current.trim() === '' ? file.name : current))
            setUploadMessage(t('defaultCommit', { name: file.name }))
          }

          const upload = () => run(async () => {
            if (uploadFile === null) return
            if (uploadFile.size > (status?.maxFileBytes ?? 0)) throw new Error(t('fileTooLarge'))
            if (uploadPath.trim() === '') throw new Error(t('remotePathRequired'))
            const cleanPath = uploadPath.trim().replace(/^\/+/, '')
            const slash = cleanPath.lastIndexOf('/')
            const directory = slash === -1 ? '' : cleanPath.slice(0, slash)
            const name = slash === -1 ? cleanPath : cleanPath.slice(slash + 1)
            let exists = false
            try {
              const listing = await call('list_files', { path: directory, ref: uploadRef })
              exists = listing.entries.some((entry) => entry.type !== 'directory' && entry.name === name)
            } catch {
              // A listing failure must not block the upload; the Host reports the real write failure.
            }
            if (exists && typeof window.confirm === 'function' && !window.confirm(t('overwriteConfirm', { path: cleanPath }))) {
              return
            }
            const content = await fileToBase64(uploadFile)
            const view = await call('upload', {
              path: cleanPath,
              content,
              encoding: 'base64',
              message: uploadMessage,
              branch: uploadRef,
            })
            setUploadFile(null)
            setUploadPath('')
            setUploadMessage('')
            if (fileInput.current !== null) fileInput.current.value = ''
            notify(t('uploadDone', { path: view.path ?? cleanPath }), 'upload')
            if (files !== null) await loadFiles(path, refInput)
          }, 'upload')

          const search = () => run(async () => {
            if (searchQuery.trim() === '') return
            const view = await call('search', { scope: searchScope, query: searchQuery })
            setSearchResult(view)
          }, 'search')

          const selectTab = (next) => {
            setTab(next)
            if (next === 'files' && status?.bound === true && files === null) {
              void run(async () => { await loadFiles('') }, 'files')
            }
          }

          const activateTab = (next) => {
            selectTab(next)
            const button = tabRefs.current[next]
            if (button !== undefined && button !== null) button.focus()
          }

          const onTabKeyDown = (id, event) => {
            const index = TAB_ORDER.indexOf(id)
            let next
            switch (event.key) {
              case 'ArrowRight': next = TAB_ORDER[(index + 1) % TAB_ORDER.length]; break
              case 'ArrowLeft': next = TAB_ORDER[(index + TAB_ORDER.length - 1) % TAB_ORDER.length]; break
              case 'Home': next = TAB_ORDER[0]; break
              case 'End': next = TAB_ORDER[TAB_ORDER.length - 1]; break
              default: return
            }
            event.preventDefault()
            activateTab(next)
          }

          const messageFor = (area) => {
            if (message === null || message.area !== area) return null
            return h('p', {
              className: message.kind === 'error' ? 'ghp-error' : 'ghp-notice',
              role: message.kind === 'error' ? 'alert' : 'status',
            }, message.text)
          }

          const repoFull = status?.owner !== undefined && status?.owner !== null && status?.repo !== undefined && status?.repo !== null
            ? `${status.owner}/${status.repo}`
            : ''

          const tokenLine = status === null
            ? ''
            : status.tokenConfigured !== true
              ? t('noToken')
              : status.tokenSource === 'stored'
                ? t('tokenStored')
                : t('tokenEnv', { ref: String(status.tokenSource ?? '').replace(/^environment:/, '') })

          const statusTitle = statusState === 'loading'
            ? t('loading')
            : statusState === 'failed'
              ? t('statusUnavailable')
              : status?.identityError !== undefined
                ? t('tokenCheckFailed')
                : status?.bound === true
                  ? (status.login !== null && status.login !== undefined ? t('connectedAs', { login: status.login }) : t('connected'))
                  : t('notConnected')

          const statusMeta = statusState === 'failed'
            ? t('statusUnavailableHint')
            : status === null
              ? ''
              : [
                  t('allRepos'),
                  tokenLine,
                  status.identityError !== undefined ? `${t('tokenCheckFailedHint')} ${status.identityError}` : '',
                ].filter(Boolean).join(' · ')

          const dotClass = 'ghp-dot'
            + (status?.bound === true && status?.identityError === undefined && statusState === 'ready' ? ' ghp-dot-on' : '')
            + (statusState === 'failed' || (statusState === 'ready' && status?.identityError !== undefined) ? ' ghp-dot-warn' : '')

          const statusCard = h('div', { className: 'ghp-card' },
            h('div', { className: 'ghp-statusRow' },
              h('span', { className: dotClass, 'aria-hidden': true }),
              h('div', { className: 'ghp-statusText', role: 'status', 'aria-live': 'polite' },
                h('span', { className: 'ghp-statusTitle' }, statusTitle),
                statusMeta === '' ? null : h('span', { className: 'ghp-statusMeta' }, statusMeta),
              ),
              statusState === 'failed'
                ? h('button', {
                    type: 'button',
                    className: 'ghp-btn ghp-btn-ghost',
                    disabled: busy,
                    onClick: () => { void run(refreshStatus, 'bind') },
                  }, t('retry'))
                : status?.bound === true
                  ? h('button', {
                      type: 'button',
                      className: 'ghp-btn ghp-btn-ghost',
                      disabled: busy,
                      onClick: () => { void unbind() },
                    }, t('disconnect'))
                  : null,
            ),
          )

          const field = (label, input, key) => h('label', { className: 'ghp-field', key }, h('span', { className: 'ghp-label' }, label), input)

          /**
           * Wrap a branch text input with a menu that lists every repository branch.
           * @param {string} kind - which input owns the open menu.
           * @param {any} input - the text input element.
           * @param {string} current - current branch value.
           * @param {(name: string) => void} apply - setter for the value.
           * @returns {any} the wrapped input.
           */
          const branchPicker = (kind, input, current, apply) => h('div', { className: 'ghp-combo' },
            input,
            h('button', {
              type: 'button',
              className: 'ghp-comboToggle',
              disabled: busy || branchNames.length === 0,
              'aria-haspopup': 'listbox',
              'aria-expanded': openBranchMenu === kind,
              title: t('branchLabel'),
              onClick: () => { setOpenBranchMenu((open) => (open === kind ? '' : kind)) },
            }, '▾'),
            openBranchMenu === kind && branchNames.length > 0
              ? h('ul', { className: 'ghp-menu', role: 'listbox' },
                  branchNames.map((name) => h('li', { key: name, role: 'option', 'aria-selected': current === name },
                    h('button', {
                      type: 'button',
                      className: 'ghp-menuItem',
                      'data-selected': current === name ? 'true' : undefined,
                      onClick: () => { apply(name); setOpenBranchMenu('') },
                    }, name))))
              : null,
          )

          const namespaceHint = status !== null && typeof status.maxFileBytes === 'number'
            ? t('sizeHint', { size: formatSize(status.maxFileBytes) })
            : ''

          const storedTokenMask = !tokenVisible && form.token === '' && (status?.tokenLength ?? 0) > 0
          const tokenMask = !tokenVisible
            ? (form.token !== ''
                ? '*'.repeat(form.token.length)
                : storedTokenMask ? '*'.repeat(status.tokenLength) : '')
            : ''
          const tokenRevealable = form.token !== '' || (status?.tokenLength ?? 0) > 0

          const hideToken = () => {
            setTokenVisible(false)
            if (typeof window?.requestAnimationFrame === 'function') {
              window.requestAnimationFrame(() => {
                tokenInputRef.current?.setSelectionRange?.(0, 0)
              })
            }
          }

          const toggleToken = () => {
            if (busy) return
            if (form.token === '' && (status?.tokenLength ?? 0) > 0) {
              if (tokenVisible) {
                hideToken()
                return
              }
              void run(async () => {
                const data = await call('reveal_token', {})
                if (typeof data?.token !== 'string' || data.token === '') throw new Error(t('errUnknown'))
                setForm((current) => ({ ...current, token: data.token }))
                setTokenVisible(true)
              }, 'bind')
              return
            }
            if (tokenVisible) hideToken()
            else setTokenVisible(true)
          }

          const bindingCard = h('div', { className: 'ghp-card' },
            h('h3', { className: 'ghp-cardTitle' }, t('bindingTitle')),
            h('p', { className: 'ghp-hint' }, t('bindingHint')),
            h('div', { className: 'ghp-grid' },
              h('div', { className: 'ghp-full' },
                h('div', { className: 'ghp-field' },
                  h('label', { className: 'ghp-label', htmlFor: 'ghp-token' }, t('tokenLabel')),
                  h('div', { className: 'ghp-secret' },
                    h('input', {
                      id: 'ghp-token',
                      ref: tokenInputRef,
                      className: 'ghp-input ghp-secretInput' + (tokenVisible || form.token === '' ? '' : ' ghp-secretHidden'),
                      type: tokenVisible ? 'text' : 'password',
                      autoComplete: 'new-password',
                      spellCheck: false,
                      placeholder: storedTokenMask ? '' : (status?.tokenConfigured === true ? t('keepTokenPlaceholder') : t('tokenPlaceholder')),
                      value: form.token,
                      disabled: busy,
                      onChange: (event) => { setForm((current) => ({ ...current, token: event.target.value })) },
                      onCopy: (event) => { if (!tokenVisible) event.preventDefault() },
                      onCut: (event) => { if (!tokenVisible) event.preventDefault() },
                    }),
                    tokenMask !== ''
                      ? h('span', { className: 'ghp-secretMask', 'aria-hidden': true }, tokenMask)
                      : null,
                    h('button', {
                      type: 'button',
                      className: 'ghp-secretToggle',
                      disabled: busy || !tokenRevealable,
                      'aria-label': tokenVisible ? t('hideToken') : t('showToken'),
                      'aria-pressed': tokenVisible,
                      title: tokenVisible ? t('hideToken') : t('showToken'),
                      onClick: toggleToken,
                    }, eyeIcon(tokenVisible)),
                  ),
                ),
              ),
              h('div', { className: 'ghp-full' },
                field(t('ownerLabel'), h('input', {
                  className: 'ghp-input',
                  type: 'text',
                  autoComplete: 'off',
                  spellCheck: false,
                  placeholder: 'octocat',
                  value: form.owner,
                  disabled: busy,
                  onChange: (event) => { setForm((current) => ({ ...current, owner: event.target.value })) },
                }), 'owner'),
              ),
            ),
            h('p', { className: 'ghp-hint' }, t('taskPickerHint')),
            h('div', { className: 'ghp-actions' },
              h('button', {
                type: 'button',
                className: 'ghp-btn ghp-btn-primary',
                disabled: busy || form.owner.trim() === '',
                onClick: () => { void bind() },
              }, t('connect')),
              busy ? h('span', { className: 'ghp-hint' }, t('loading')) : null,
              namespaceHint === '' ? null : h('span', { className: 'ghp-hint' }, namespaceHint),
            ),
          )

          const tabButton = (id, label) => h('button', {
            key: id,
            ref: (element) => { tabRefs.current[id] = element },
            type: 'button',
            role: 'tab',
            id: `ghp-tab-${id}`,
            'aria-selected': tab === id,
            'aria-controls': `ghp-panel-${id}`,
            tabIndex: tab === id ? 0 : -1,
            disabled: busy,
            className: 'ghp-tab',
            'data-active': tab === id ? 'true' : undefined,
            onClick: () => { selectTab(id) },
            onKeyDown: (event) => { onTabKeyDown(id, event) },
          }, label)

          const tabs = h('div', { className: 'ghp-tabs', role: 'tablist', 'aria-label': t('title') },
            tabButton('files', t('filesTab')),
            tabButton('upload', t('uploadTab')),
            tabButton('search', t('searchTab')),
          )

          const crumbs = []
          crumbs.push(h('button', {
            key: 'root',
            type: 'button',
            className: 'ghp-crumb',
            disabled: busy,
            onClick: () => { void openDirectory('') },
          }, t('root')))
          const parts = path === '' ? [] : path.split('/')
          parts.forEach((part, index) => {
            const target = parts.slice(0, index + 1).join('/')
            crumbs.push(h('span', { key: `sep-${target}`, className: 'ghp-crumbSep', 'aria-hidden': true }, '/'))
            crumbs.push(h('button', {
              key: `crumb-${target}`,
              type: 'button',
              className: 'ghp-crumb',
              disabled: busy,
              'aria-current': index === parts.length - 1 ? 'location' : undefined,
              onClick: () => { void openDirectory(target) },
            }, part))
          })

          const fileRows = files === null
            ? [h('div', { key: 'state', className: 'ghp-empty' },
                busy
                  ? t('loadingFiles')
                  : h('button', {
                      type: 'button',
                      className: 'ghp-btn ghp-btn-link',
                      onClick: () => { void run(async () => { await loadFiles(path, refInput) }, 'files') },
                    }, `${t('filesUnavailable')} ${t('retry')}`),
              )]
            : files.entries.length === 0
              ? [h('p', { key: 'empty', className: 'ghp-empty' }, t('emptyDir'))]
              : files.entries.map((entry) => h('button', {
                  key: entry.path,
                  type: 'button',
                  className: 'ghp-row',
                  disabled: busy,
                  onClick: () => {
                    if (entry.type === 'directory') void openDirectory(entry.path)
                    else void openFile(entry)
                  },
                },
                h('span', { className: 'ghp-rowName' + (entry.type === 'directory' ? ' ghp-rowNameDir' : '') }, entry.name + (entry.type === 'directory' ? '/' : '')),
                h('span', { className: 'ghp-rowMeta' }, entry.type === 'directory' ? t('dir') : formatSize(entry.size)),
              ))

          const previewCard = preview === null ? null : h('div', {
            ref: previewRef,
            className: 'ghp-preview',
            role: 'region',
            'aria-label': t('previewTitle'),
          },
            h('div', { className: 'ghp-previewHead' },
              h('span', { className: 'ghp-previewName' }, preview.name),
              h('div', { className: 'ghp-actions' },
                h('button', { type: 'button', className: 'ghp-btn ghp-btn-primary', onClick: savePreview }, t('save')),
                preview.htmlUrl === undefined ? null : h('a', {
                  className: 'ghp-link',
                  href: preview.htmlUrl,
                  target: '_blank',
                  rel: 'noreferrer noopener',
                }, t('openOnGithub')),
                h('button', { type: 'button', className: 'ghp-btn ghp-btn-ghost', onClick: () => { setPreview(null) } }, t('close')),
              ),
            ),
            h('span', { className: 'ghp-hint' }, `${formatSize(preview.size)}${preview.ref === null ? '' : ` · ${preview.ref}`}`),
            preview.encoding === 'utf8'
              ? h('pre', { className: 'ghp-pre' }, preview.content.length > 200_000 ? preview.content.slice(0, 200_000) : preview.content)
              : h('p', { className: 'ghp-hint' }, t('binaryPreview')),
            preview.encoding === 'utf8' && preview.content.length > 200_000
              ? h('p', { className: 'ghp-hint' }, t('previewTruncated'))
              : null,
          )

          const filesPanel = h('div', { className: 'ghp-panel', role: 'tabpanel', id: 'ghp-panel-files', 'aria-labelledby': 'ghp-tab-files', hidden: tab !== 'files', 'aria-busy': busy },
            messageFor('files'),
            h('div', { className: 'ghp-toolbar' },
              h('span', { className: 'ghp-hint' }, t('filesTitle')),
              h('label', { className: 'ghp-field', style: { flexDirection: 'row', alignItems: 'center', gap: '6px' } },
                h('span', { className: 'ghp-label' }, t('branchLabel')),
                branchPicker('files', h('input', {
                  className: 'ghp-input',
                  style: { width: '160px' },
                  type: 'text',
                  spellCheck: false,
                  value: refInput,
                  disabled: busy,
                  placeholder: t('branchPlaceholder'),
                  onChange: (event) => { setRefInput(event.target.value) },
                  onKeyDown: (event) => {
                    if (event.key !== 'Enter') return
                    event.preventDefault()
                    void run(async () => { await loadFiles(path, refInput) }, 'files')
                  },
                }), refInput, setRefInput),
              ),
              h('button', {
                type: 'button',
                className: 'ghp-btn ghp-btn-ghost',
                disabled: busy,
                onClick: () => { void run(async () => { await loadFiles(path, refInput) }, 'files') },
              }, t('refresh')),
            ),
            h('nav', { className: 'ghp-crumbs', 'aria-label': t('filesTitle') }, crumbs),
            previewCard,
            h('div', { className: 'ghp-list' }, fileRows),
          )

          const uploadPanel = h('div', { className: 'ghp-panel', role: 'tabpanel', id: 'ghp-panel-upload', 'aria-labelledby': 'ghp-tab-upload', hidden: tab !== 'upload', 'aria-busy': busy },
            messageFor('upload'),
            h('div', { className: 'ghp-card' },
              h('h3', { className: 'ghp-cardTitle' }, t('uploadTitle')),
              h('input', {
                ref: fileInput,
                className: 'ghp-fileInput',
                type: 'file',
                tabIndex: -1,
                'aria-hidden': true,
                disabled: busy,
                onChange: chooseFile,
              }),
              h('div', { className: 'ghp-actions' },
                h('button', {
                  type: 'button',
                  className: 'ghp-btn ghp-btn-ghost',
                  disabled: busy,
                  onClick: () => { fileInput.current?.click() },
                }, t('chooseFile')),
                h('span', { className: 'ghp-hint' }, uploadFile === null ? t('noFile') : `${uploadFile.name} · ${formatSize(uploadFile.size)}`),
              ),
              h('div', { className: 'ghp-grid' },
                h('div', { className: 'ghp-full' },
                  field(t('remotePath'), h('input', {
                    className: 'ghp-input',
                    type: 'text',
                    spellCheck: false,
                    placeholder: t('pathPlaceholder'),
                    value: uploadPath,
                    disabled: busy,
                    onChange: (event) => { setUploadPath(event.target.value) },
                  }), 'upload-path'),
                ),
                field(t('branchLabel'), branchPicker('upload', h('input', {
                  className: 'ghp-input',
                  type: 'text',
                  spellCheck: false,
                  placeholder: t('branchPlaceholder'),
                  value: uploadRef,
                  disabled: busy,
                  onChange: (event) => { setUploadRef(event.target.value) },
                }), uploadRef, setUploadRef), 'upload-branch'),
                field(t('commitMessage'), h('input', {
                  className: 'ghp-input',
                  type: 'text',
                  placeholder: t('messagePlaceholder'),
                  value: uploadMessage,
                  disabled: busy,
                  onChange: (event) => { setUploadMessage(event.target.value) },
                }), 'upload-message'),
              ),
              h('p', { className: 'ghp-hint' }, [
                namespaceHint,
                t('uploadReplaceHint'),
              ].filter(Boolean).join(' ')),
              h('div', { className: 'ghp-actions' },
                h('button', {
                  type: 'button',
                  className: 'ghp-btn ghp-btn-primary',
                  disabled: busy || uploadFile === null,
                  onClick: () => { void upload() },
                }, t('upload')),
              ),
            ),
          )

          const results = searchResult === null
            ? null
            : h('div', { className: 'ghp-results' },
                searchResult.items.length === 0
                  ? h('p', { className: 'ghp-empty' }, t('noResults'))
                  : searchResult.items.map((item, index) => h('a', {
                      key: `${item.url}-${index}`,
                      className: 'ghp-result',
                      href: item.url,
                      target: '_blank',
                      rel: 'noreferrer noopener',
                    },
                    h('span', { className: 'ghp-resultTitle' }, item.title),
                    item.subtitle === '' ? null : h('span', { className: 'ghp-resultSub' }, item.subtitle),
                    item.meta === '' ? null : h('span', { className: 'ghp-resultMeta' }, item.meta),
                  )),
              )

          const searchPanel = h('div', { className: 'ghp-panel', role: 'tabpanel', id: 'ghp-panel-search', 'aria-labelledby': 'ghp-tab-search', hidden: tab !== 'search', 'aria-busy': busy },
            messageFor('search'),
            h('div', { className: 'ghp-card' },
              h('h3', { className: 'ghp-cardTitle' }, t('searchTitle')),
              h('div', { className: 'ghp-grid' },
                field(t('scopeLabel'), h('select', {
                  className: 'ghp-select',
                  value: searchScope,
                  disabled: busy,
                  onChange: (event) => { setSearchScope(event.target.value) },
                },
                  h('option', { value: 'repositories' }, t('scopeRepos')),
                  h('option', { value: 'code' }, t('scopeCode')),
                  h('option', { value: 'issues' }, t('scopeIssues')),
                ), 'search-scope'),
                field(t('queryLabel'), h('input', {
                  className: 'ghp-input',
                  type: 'search',
                  placeholder: t('searchPlaceholder'),
                  value: searchQuery,
                  disabled: busy,
                  onChange: (event) => { setSearchQuery(event.target.value) },
                  onKeyDown: (event) => { if (event.key === 'Enter') { event.preventDefault(); void search() } },
                }), 'search-query'),
              ),
              searchScope === 'code' ? h('p', { className: 'ghp-hint' }, t('codeHint')) : null,
              h('div', { className: 'ghp-actions' },
                h('button', {
                  type: 'button',
                  className: 'ghp-btn ghp-btn-primary',
                  disabled: busy || searchQuery.trim() === '',
                  onClick: () => { void search() },
                }, t('search')),
                searchResult === null ? null : h('span', { className: 'ghp-hint' }, t('searchResults', {
                  shown: searchResult.items.length,
                  total: searchResult.total,
                })),
              ),
            ),
            results,
          )

          return h('div', { className: 'ghp-root' },
            h('style', { key: 'styles' }, CSS),
            h('h2', { className: 'ghp-heading' }, t('title')),
            h('p', { className: 'ghp-intro' }, t('intro')),
            statusCard,
            bindingCard,
            messageFor('bind'),
            statusState === 'ready' && status?.bound === true
              ? null
              : statusState === 'ready'
                ? h('p', { className: 'ghp-empty' }, t('noBinding'))
                : null,
          )
        }

        ctx.slots.inject('settings.section', () => ctx.slots.register({
          name: 'settings.section',
          id: 'github',
          order: 30,
          label: () => t('nav'),
          locale: NS,
        }, GithubSection))

        ctx.slots.inject('conversation.input.left', () => ctx.slots.register({
          name: 'conversation.input.left',
          id: 'github',
          order: 20,
          label: () => t('taskRepo'),
          locale: NS,
        }, TaskRepoPicker))
      },
    }
  },
})
