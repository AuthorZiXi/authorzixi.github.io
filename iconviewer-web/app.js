(() => {
  'use strict';

  // ------------------------------------------------------------------ i18n
  const I18N = {
    zh: {
      subtitle: '在浏览器里查看程序、库和图标文件中的每一个图标',
      openTitle: '打开文件（Ctrl+O）\n支持 .exe、.dll、.ocx、.cpl、.scr、.mui、.ico、.cur',
      open: '打开文件',
      export: '导出',
      exportSelected: '所选图标 (.ico)',
      exportFile: '当前文件 (.zip)',
      exportAll: '全部文件 (.zip)',
      exportOptions: '导出选项',
      exportSelectedTitle: (n) => `导出所选的 ${n} 个图标（.ico）`,
      exportFileTitle: '导出当前文件为 ZIP',
      exportAllTitle: '导出全部文件为 ZIP',
      about: '关于',
      files: '文件',
      clear: '清空',
      allFiles: '全部文件',
      noFilesYet: '尚未打开文件',
      statusWelcome: '打开一个文件，或把文件拖到这里。',
      search: '搜索图标',
      orderTitle: '设备图像排序',
      orderStored: '存储顺序',
      orderSizeDesc: '尺寸：大到小',
      orderSizeAsc: '尺寸：小到大',
      orderColorDesc: '颜色：多到少',
      orderColorAsc: '颜色：少到多',
      sizeTitle: '图标显示大小',
      sizeSmall: '小图标',
      sizeMedium: '中图标',
      sizeLarge: '大图标',
      bgTitle: '导出 BMP 时用于填充透明像素的颜色',
      bg: 'BMP 背景',
      emptyTitle: '拖入文件，即刻查看图标',
      emptyText: '打开 Windows 程序、DLL 或 .ico / .cur 文件，查看其中所有尺寸与色深的图标。',
      chooseFile: '选择文件',
      deviceImages: '设备图像',
      preview: '预览',
      previewHint: '选择一个图标和图像以预览',
      save: '保存',
      savePngMenu: '图像为 PNG',
      saveBmpMenu: '图像为 BMP',
      saveIcoMenu: '整个图标为 ICO',
      saveTitle: '保存当前图像为 PNG',
      saveOptions: '保存选项',
      resizeHeightTitle: '拖动调整设备图像与预览的高度',
      resizeWidthTitle: '拖动调整设备图像与预览的宽度',
      actualSize: '1:1',
      fit: '适应',
      footerReady: '就绪',
      footerLocal: '本地解析',
      dropTitle: '松开以查看图标',
      dropText: '支持 PE 程序、库和 .ico / .cur',
      aboutVersion: '版本 1.0.0 · Rust + WebAssembly',
      aboutDesc: 'IconViewer Rebuild 的网页版：用 Rust 编写、编译为 WebAssembly，在任意平台的浏览器中查看 Windows 程序、库和图标文件里的图标。',
      aboutLi1: '读取 PE 资源中的 RT_GROUP_ICON / RT_ICON，以及独立的 .ico / .cur 文件',
      aboutLi2: '解码 1/4/8/16/24/32 位 DIB、PNG 帧与 AND 透明掩码',
      aboutLi3: '预览每个尺寸与色深，导出 .ico / .png / .bmp 或 ZIP',
      aboutLi4: '全部本地运行，文件不会离开你的设备',
      aboutCredit: '界面与解析逻辑参考 MIT 许可的 IconViewer Rebuild（独立 Win32 复刻版）。',
      close: '关闭',
      iconUnit: '个图标',
      imageUnit: '个图像',
      fileUnit: '个文件',
      unreadable: '无法读取',
      muiFileSub: '图标在 .mui 中',
      selectedCount: (n) => `已选 ${n} 个图标`,
      statusFile: (name, n) => `${name} · ${n} 个图标`,
      statusAll: (files, icons) => `${files} 个文件 · ${icons} 个图标`,
      statusSelected: (n) => `已选 ${n} 个图标`,
      footerIcons: (icons, images) => `${icons} 个图标 · ${images} 个图像`,
      removeFile: '移除此文件',
      noMatches: '没有匹配的图标',
      noMatchesHint: '试试其他关键词，或切换文件。',
      noIconsHere: '这里没有可显示的图标',
      loading: '正在解析…',
      loadingProgress: (i, n) => `正在解析 ${i}/${n}…`,
      wasmLoading: '正在加载解析引擎…',
      wasmFailed: '解析引擎加载失败',
      wasmFailedHint: '请通过 HTTP 服务器打开此页面（例如在项目目录运行 python3 -m http.server），不要直接双击 index.html。',
      decodeFailed: '无法解码此图像。',
      deviceEmpty: '选择一个图标，查看它的设备图像。',
      deviceEmptyFile: '当前文件没有可用的图像。',
      exportNone: '没有可导出的图标。',
      exportSelectedHint: '请先选择图标。',
      exportedOne: (name) => `已导出 ${name}`,
      exportedMany: (n) => `已导出 ${n} 个图标`,
      exportedZip: (n, name) => `已导出 ${n} 个图标到 ${name}`,
      exportFailed: '导出失败，请重试。',
      errNotPeTitle: '这不像是程序或图标文件',
      errNotPeText: '该文件不是 PE 程序、库，也不是 .ico / .cur 文件。',
      errIcoTitle: '图标文件无效',
      errIcoText: '该文件不包含有效的图标图像。',
      errNoneTitle: '没有找到图标',
      errNoneText: '该文件不包含任何图标。',
      errMuiTitle: '图标可能在 .mui 中',
      errMuiText: '这个 DLL 是 MUI 存根，本身不包含图标。Windows 11 把图标放在同名的 .mui 语言资源里——请打开旁边的 .mui 文件（例如 shell32.dll.mui）。',
      muiToast: (name, mui) => `未在 ${name} 中找到图标，可能在 ${mui} 中。`,
      muiSuggestion: (mui) => `尝试打开 ${mui}`,
      errBrokenTitle: '文件不完整',
      errBrokenText: '文件已损坏或被截断，无法读取资源。',
      errLargeTitle: '文件过大',
      errLargeText: '文件或图像尺寸超出可处理范围。',
      muiHint: '提示：如果这是一个 Windows 11 系统 DLL，图标可能在同名的 .mui 语言资源里。可以尝试打开对应的 .mui 文件。',
      bitUnit: '位',
      colorUnit: '色',
      bytes: 'B',
      png: 'PNG',
      dib: 'DIB',
      allFilesSub: (n) => `${n} 个图标`,
      fileSummary: (n, size) => `${n} 个图标 · ${size}`,
      chooseFileTitle: '选择要查看的文件',
    },
    en: {
      subtitle: 'Inspect every icon inside programs, libraries and icon files',
      openTitle: 'Open a file (Ctrl+O)\nSupports .exe, .dll, .ocx, .cpl, .scr, .mui, .ico, .cur',
      open: 'Open file',
      export: 'Export',
      exportSelected: 'Selected icons (.ico)',
      exportFile: 'This file (.zip)',
      exportAll: 'Everything (.zip)',
      exportOptions: 'Export options',
      exportSelectedTitle: (n) => `Export the ${n} selected icon${n === 1 ? '' : 's'} (.ico)`,
      exportFileTitle: 'Export this file as ZIP',
      exportAllTitle: 'Export all files as ZIP',
      about: 'About',
      files: 'Files',
      clear: 'Clear',
      allFiles: 'All files',
      noFilesYet: 'No files opened yet',
      statusWelcome: 'Open a file, or drop files here.',
      search: 'Search icons',
      orderTitle: 'Device image order',
      orderStored: 'Stored order',
      orderSizeDesc: 'Size: largest first',
      orderSizeAsc: 'Size: smallest first',
      orderColorDesc: 'Colors: most first',
      orderColorAsc: 'Colors: least first',
      sizeTitle: 'Icon display size',
      sizeSmall: 'Small',
      sizeMedium: 'Medium',
      sizeLarge: 'Large',
      bgTitle: 'Colour used for transparent pixels when exporting BMP',
      bg: 'BMP background',
      emptyTitle: 'Drop a file to see its icons',
      emptyText: 'Open a Windows program, DLL or .ico / .cur file to browse every size and colour depth it contains.',
      chooseFile: 'Choose a file',
      deviceImages: 'Device images',
      preview: 'Preview',
      previewHint: 'Select an icon and an image to preview',
      save: 'Save',
      savePngMenu: 'Image as PNG',
      saveBmpMenu: 'Image as BMP',
      saveIcoMenu: 'Whole icon as ICO',
      saveTitle: 'Save the current image as PNG',
      saveOptions: 'Save options',
      resizeHeightTitle: 'Drag to resize the device images and preview',
      resizeWidthTitle: 'Drag to resize the device image and preview panes',
      actualSize: '1:1',
      fit: 'Fit',
      footerReady: 'Ready',
      footerLocal: 'Parsed locally',
      dropTitle: 'Drop to inspect the icons',
      dropText: 'PE programs, libraries and .ico / .cur',
      aboutVersion: 'Version 1.0.0 · Rust + WebAssembly',
      aboutDesc: 'The web edition of IconViewer Rebuild: written in Rust, compiled to WebAssembly, and able to inspect icons inside Windows programs, libraries and icon files on any platform.',
      aboutLi1: 'Reads RT_GROUP_ICON / RT_ICON resources from PE files, plus standalone .ico / .cur files',
      aboutLi2: 'Decodes 1/4/8/16/24/32-bit DIBs, PNG frames and AND transparency masks',
      aboutLi3: 'Preview every size and colour depth; export .ico / .png / .bmp or ZIP',
      aboutLi4: 'Runs entirely locally — your files never leave your device',
      aboutCredit: 'UI and parsing logic informed by the MIT-licensed IconViewer Rebuild (an independent Win32 reimplementation).',
      close: 'Close',
      iconUnit: 'icons',
      imageUnit: 'images',
      fileUnit: 'files',
      unreadable: 'Unreadable',
      muiFileSub: 'Icons in .mui',
      selectedCount: (n) => `${n} selected`,
      statusFile: (name, n) => `${name} · ${n} ${n === 1 ? 'icon' : 'icons'}`,
      statusAll: (files, icons) => `${files} ${files === 1 ? 'file' : 'files'} · ${icons} ${icons === 1 ? 'icon' : 'icons'}`,
      statusSelected: (n) => `${n} selected`,
      footerIcons: (icons, images) => `${icons} ${icons === 1 ? 'icon' : 'icons'} · ${images} ${images === 1 ? 'image' : 'images'}`,
      removeFile: 'Remove this file',
      noMatches: 'No matching icons',
      noMatchesHint: 'Try a different search or switch files.',
      noIconsHere: 'Nothing to show here',
      loading: 'Parsing…',
      loadingProgress: (i, n) => `Parsing ${i}/${n}…`,
      wasmLoading: 'Loading the parser…',
      wasmFailed: 'Could not load the parser',
      wasmFailedHint: 'Serve this page over HTTP (for example python3 -m http.server in the project folder) instead of opening index.html directly.',
      decodeFailed: 'This image could not be decoded.',
      deviceEmpty: 'Select an icon to see its device images.',
      deviceEmptyFile: 'This file has no usable images.',
      exportNone: 'There is nothing to export.',
      exportSelectedHint: 'Select some icons first.',
      exportedOne: (name) => `Exported ${name}`,
      exportedMany: (n) => `Exported ${n} ${n === 1 ? 'icon' : 'icons'}`,
      exportedZip: (n, name) => `Exported ${n} ${n === 1 ? 'icon' : 'icons'} to ${name}`,
      exportFailed: 'Export failed. Please try again.',
      errNotPeTitle: 'Not a program or icon file',
      errNotPeText: 'This is not a PE program or library, nor an .ico / .cur file.',
      errIcoTitle: 'Invalid icon file',
      errIcoText: 'This file does not contain any valid icon images.',
      errNoneTitle: 'No icons found',
      errNoneText: 'This file does not contain any icons.',
      errMuiTitle: 'Icons may be in the .mui file',
      errMuiText: 'This DLL is an MUI stub and contains no icons itself. Windows 11 keeps the icons in a matching .mui language resource — open the neighbouring .mui file (for example shell32.dll.mui).',
      muiToast: (name, mui) => `No icons in ${name}; they may be in ${mui}.`,
      muiSuggestion: (mui) => `Try opening ${mui}`,
      errBrokenTitle: 'File is incomplete',
      errBrokenText: 'The file is damaged or truncated, so its resources cannot be read.',
      errLargeTitle: 'File is too large',
      errLargeText: 'The file or one of its images exceeds the supported size.',
      muiHint: 'Tip: if this is a Windows 11 system DLL, its icons may live in a matching .mui language resource. Try opening the corresponding .mui file.',
      bitUnit: 'bit',
      colorUnit: 'colors',
      bytes: 'B',
      png: 'PNG',
      dib: 'DIB',
      allFilesSub: (n) => `${n} ${n === 1 ? 'icon' : 'icons'}`,
      fileSummary: (n, size) => `${n} ${n === 1 ? 'icon' : 'icons'} · ${size}`,
      chooseFileTitle: 'Choose a file to inspect',
    },
  };

  const ERROR_KEYS = {
    not_pe: ['errNotPeTitle', 'errNotPeText'],
    invalid_ico: ['errIcoTitle', 'errIcoText'],
    no_icons: ['errNoneTitle', 'errNoneText'],
    mui_stub: ['errMuiTitle', 'errMuiText'],
    truncated: ['errBrokenTitle', 'errBrokenText'],
    too_large: ['errLargeTitle', 'errLargeText'],
  };

  const THUMB_GEN = 128;
  const encoder = new TextEncoder();
  const decoder = new TextDecoder('utf-8');

  const $ = (id) => document.getElementById(id);

  const els = {
    brand: document.querySelector('.brand-text p'),
    openBtn: $('openBtn'),
    emptyOpenBtn: $('emptyOpenBtn'),
    exportBtn: $('exportBtn'),
    exportToggle: $('exportToggle'),
    exportSplit: $('exportSplit'),
    exportMenu: $('exportMenu'),
    langSelect: $('langSelect'),
    aboutBtn: $('aboutBtn'),
    aboutDialog: $('aboutDialog'),
    aboutClose: $('aboutClose'),
    aboutOk: $('aboutOk'),
    clearBtn: $('clearBtn'),
    fileList: $('fileList'),
    statusLine: $('statusLine'),
    searchInput: $('searchInput'),
    orderSelect: $('orderSelect'),
    sizeSelect: $('sizeSelect'),
    bgColor: $('bgColor'),
    iconScroll: $('iconScroll'),
    iconGrid: $('iconGrid'),
    emptyState: $('emptyState'),
    errorState: $('errorState'),
    loadingOverlay: $('loadingOverlay'),
    loadingText: $('loadingText'),
    deviceCount: $('deviceCount'),
    deviceList: $('deviceList'),
    deviceActions: $('deviceActions'),
    saveBtn: $('saveBtn'),
    saveToggle: $('saveToggle'),
    saveSplit: $('saveSplit'),
    saveMenu: $('saveMenu'),
    splitterH: $('splitterH'),
    splitterV: $('splitterV'),
    detailsPane: $('detailsPane'),
    previewMeta: $('previewMeta'),
    previewBox: $('previewBox'),
    previewCanvas: $('previewCanvas'),
    previewHint: $('previewHint'),
    zoomBtn: $('zoomBtn'),
    footerStatus: $('footerStatus'),
    fileInput: $('fileInput'),
    dropOverlay: $('dropOverlay'),
    toast: $('toast'),
  };

  const state = {
    lang: 'zh',
    ready: false,
    files: [],
    totalIcons: 0,
    totalImages: 0,
    activeFile: null,
    selected: new Set(),
    current: null,
    currentImage: 0,
    order: 'stored',
    iconSize: 48,
    bg: '#ffffff',
    search: '',
    thumbCache: new Map(),
    lastClickKey: null,
    zoomActual: false,
    loading: false,
  };

  let wasm = null;
  let toastTimer = 0;

  // ----------------------------------------------------------------- helpers
  const t = (key) => {
    const table = I18N[state.lang] || I18N.en;
    const value = table[key];
    return value != null ? value : key;
  };

  const tFn = (key, ...args) => {
    const table = I18N[state.lang] || I18N.en;
    const value = table[key];
    return typeof value === 'function' ? value(...args) : String(value ?? key);
  };

  const keyOf = (file, icon) => `${file}:${icon}`;

  const nextFrame = () => new Promise((resolve) => requestAnimationFrame(() => resolve()));

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  function formatBytes(n) {
    if (n < 1024) return `${n} B`;
    if (n < 1024 * 1024) return `${(n / 1024).toFixed(n < 10240 ? 1 : 0)} KB`;
    return `${(n / (1024 * 1024)).toFixed(1)} MB`;
  }

  function sanitizeName(name) {
    const cleaned = String(name || '')
      .replace(/[\\/:*?"<>|\u0000-\u001f]/g, '_')
      .replace(/^[ .]+|[ .]+$/g, '');
    return cleaned || 'icon';
  }

  function iconLabel(icon) {
    if (icon.name) return icon.name;
    if (icon.id != null) return `#${icon.id}`;
    return '?';
  }

  function bitsFromColors(colors) {
    return colors > 0 ? Math.round(Math.log2(colors)) : 0;
  }

  function depthText(img) {
    const bits = img.bits || bitsFromColors(img.colors);
    if (bits >= 16) return `${bits} ${t('bitUnit')}`;
    if (img.colors) return `${img.colors} ${t('colorUnit')}`;
    if (bits > 0) return `${1 << bits} ${t('colorUnit')}`;
    return '';
  }

  function fileKindTag(file) {
    if (file.error) return { text: 'ERR', cls: 'err' };
    if (file.kind === 'ico') return { text: 'ICO', cls: 'ico' };
    if (file.kind === 'cur') return { text: 'CUR', cls: 'cur' };
    const ext = (file.name.split('.').pop() || '').toLowerCase();
    const known = ['exe', 'dll', 'ocx', 'cpl', 'scr', 'mui', 'sys', 'cpl'];
    const text = known.includes(ext) ? ext.toUpperCase() : 'PE';
    return { text, cls: 'pe' };
  }

  function currentIcon() {
    if (!state.current) return null;
    const { file, icon } = state.current;
    const fileData = state.files[file];
    if (!fileData) return null;
    const iconData = fileData.icons[icon];
    if (!iconData) return null;
    return { file, icon, fileData, iconData };
  }

  function viewFiles() {
    if (state.activeFile !== null) {
      const f = state.files[state.activeFile];
      return f ? [{ fileData: f, index: state.activeFile }] : [];
    }
    return state.files.map((fileData, index) => ({ fileData, index }));
  }

  function visibleIcons() {
    const out = [];
    const query = state.search.trim().toLowerCase();
    for (const { fileData, index: fi } of viewFiles()) {
      fileData.icons.forEach((icon, ii) => {
        if (query) {
          const hay = `${iconLabel(icon)} ${fileData.name}`.toLowerCase();
          if (!hay.includes(query)) return;
        }
        out.push({ file: fi, icon: ii, data: icon, fileData });
      });
    }
    return out;
  }

  function sortedImages(images) {
    const arr = images.map((img, index) => ({ ...img, index }));
    const bits = (img) => img.bits || bitsFromColors(img.colors);
    const area = (img) => img.w * img.h;
    switch (state.order) {
      case 'sizeDesc':
        arr.sort((a, b) => area(b) - area(a) || bits(b) - bits(a));
        break;
      case 'sizeAsc':
        arr.sort((a, b) => area(a) - area(b) || bits(b) - bits(a));
        break;
      case 'colorDesc':
        arr.sort((a, b) => bits(b) - bits(a) || area(b) - area(a));
        break;
      case 'colorAsc':
        arr.sort((a, b) => bits(a) - bits(b) || area(b) - area(a));
        break;
      default:
        break;
    }
    return arr;
  }

  // ------------------------------------------------------------- wasm glue
  function readOut(len) {
    if (!len) return new Uint8Array(0);
    const ptr = wasm.iv_out_ptr();
    return new Uint8Array(wasm.memory.buffer, ptr, len).slice();
  }

  async function loadWasm() {
    const response = await fetch('iconviewer.wasm');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const bytes = await response.arrayBuffer();
    const { instance } = await WebAssembly.instantiate(bytes, {});
    const exports = instance.exports;
    const required = ['iv_alloc', 'iv_free', 'iv_add_file', 'iv_files_json', 'iv_out_ptr', 'iv_out_len'];
    for (const name of required) {
      if (typeof exports[name] !== 'function') throw new Error(`missing export ${name}`);
    }
    wasm = exports;
  }

  function addFileToWasm(name, data) {
    const nameBytes = encoder.encode(name);
    const namePtr = wasm.iv_alloc(nameBytes.length);
    const dataPtr = wasm.iv_alloc(data.length);
    try {
      new Uint8Array(wasm.memory.buffer, namePtr, nameBytes.length).set(nameBytes);
      new Uint8Array(wasm.memory.buffer, dataPtr, data.length).set(data);
      return wasm.iv_add_file(namePtr, nameBytes.length, dataPtr, data.length);
    } finally {
      wasm.iv_free(namePtr, nameBytes.length);
      wasm.iv_free(dataPtr, data.length);
    }
  }

  function callOut(fn) {
    const len = fn();
    return readOut(len);
  }

  function ensureThumbs() {
    const needed = new Set(viewFiles().map((entry) => entry.index));
    for (const i of needed) {
      if (state.thumbCache.has(i)) continue;
      const len = wasm.iv_thumbnails(i, THUMB_GEN);
      state.thumbCache.set(i, len ? readOut(len) : new Uint8Array(0));
    }
  }

  function refreshFromWasm({ preserveThumbs = false, clearSelection = false } = {}) {
    const len = wasm.iv_files_json();
    const payload = JSON.parse(decoder.decode(readOut(len)));
    state.files = payload.files;
    state.totalIcons = payload.totalIcons;
    state.totalImages = payload.totalImages;
    if (!preserveThumbs) state.thumbCache.clear();
    if (state.activeFile !== null && !state.files[state.activeFile]) {
      state.activeFile = null;
    }
    if (clearSelection) {
      state.selected.clear();
      state.current = null;
      state.currentImage = 0;
      state.lastClickKey = null;
    } else if (state.current && !currentIcon()) {
      state.current = null;
    }
    if (state.current) {
      const cur = currentIcon();
      if (!cur || !cur.iconData.images[state.currentImage]) {
        state.currentImage = 0;
      }
    }
    ensureThumbs();
    renderAll();
  }

  // ------------------------------------------------------------------ render
  function renderAll() {
    renderFiles();
    renderIcons();
    renderDevices();
    renderPreview();
    renderStatus();
    renderEmpty();
    updateControls();
  }

  function renderFiles() {
    const frag = document.createDocumentFragment();

    const all = document.createElement('div');
    all.className = `file-item${state.activeFile === null && state.files.length ? ' active' : ''}`;
    all.setAttribute('role', 'button');
    all.tabIndex = 0;
    all.dataset.file = 'all';
    all.hidden = state.files.length === 0;
    const allIcon = document.createElement('span');
    allIcon.className = 'file-type all';
    allIcon.textContent = 'ALL';
    const allMeta = document.createElement('span');
    allMeta.className = 'file-meta';
    const allName = document.createElement('span');
    allName.className = 'file-name';
    allName.textContent = t('allFiles');
    const allSub = document.createElement('span');
    allSub.className = 'file-sub';
    allSub.textContent = tFn('allFilesSub', state.totalIcons);
    allMeta.append(allName, allSub);
    all.append(allIcon, allMeta);
    if (state.files.length) frag.appendChild(all);

    if (!state.files.length) {
      const empty = document.createElement('div');
      empty.className = 'device-empty';
      empty.style.padding = '10px 8px';
      empty.textContent = t('noFilesYet');
      frag.appendChild(empty);
    }

    state.files.forEach((file, index) => {
      const item = document.createElement('div');
      item.className = `file-item${state.activeFile === index ? ' active' : ''}`;
      item.setAttribute('role', 'button');
      item.tabIndex = 0;
      item.dataset.file = String(index);
      item.title = file.name;
      const tag = fileKindTag(file);
      const type = document.createElement('span');
      type.className = `file-type ${tag.cls}`;
      type.textContent = tag.text;
      const meta = document.createElement('span');
      meta.className = 'file-meta';
      const name = document.createElement('span');
      name.className = 'file-name';
      name.textContent = file.name;
      const sub = document.createElement('span');
      sub.className = `file-sub${file.error ? ' error' : ''}`;
      sub.textContent = file.error
        ? file.error === 'mui_stub'
          ? t('muiFileSub')
          : t('unreadable')
        : tFn('fileSummary', file.icons.length, formatBytes(file.size));
      meta.append(name, sub);
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'file-remove';
      remove.textContent = '×';
      remove.title = t('removeFile');
      remove.dataset.remove = String(index);
      item.append(type, meta, remove);
      frag.appendChild(item);
    });

    els.fileList.replaceChildren(frag);
  }

  function renderIcons() {
    const visible = visibleIcons();
    const frag = document.createDocumentFragment();
    const showFile = state.activeFile === null && state.files.length > 1;

    for (const entry of visible) {
      const icon = entry.data;
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'icon-card';
      const key = keyOf(entry.file, entry.icon);
      card.dataset.key = key;
      card.dataset.file = String(entry.file);
      card.dataset.icon = String(entry.icon);
      if (state.selected.has(key)) card.classList.add('selected');
      const label = iconLabel(icon);
      card.title = `${label}\n${entry.fileData.name}`;

      const wrap = document.createElement('span');
      wrap.className = 'thumb-wrap';
      const canvas = document.createElement('canvas');
      canvas.width = THUMB_GEN;
      canvas.height = THUMB_GEN;
      const raw = state.thumbCache.get(entry.file);
      if (raw && raw.length >= (entry.icon + 1) * THUMB_GEN * THUMB_GEN * 4) {
        const px = THUMB_GEN * THUMB_GEN * 4;
        const offset = entry.icon * px;
        const data = new Uint8ClampedArray(raw.buffer, raw.byteOffset + offset, px);
        canvas.getContext('2d').putImageData(new ImageData(data, THUMB_GEN, THUMB_GEN), 0, 0);
      }
      wrap.appendChild(canvas);

      const name = document.createElement('span');
      name.className = 'icon-name';
      name.textContent = label;

      card.append(wrap, name);
      if (showFile) {
        const file = document.createElement('span');
        file.className = 'icon-file';
        file.textContent = entry.fileData.stem;
        card.appendChild(file);
      }
      frag.appendChild(card);
    }

    const scrollTop = els.iconScroll.scrollTop;
    els.iconGrid.replaceChildren(frag);
    els.iconScroll.scrollTop = scrollTop;
  }

  function renderDevices() {
    const cur = currentIcon();
    els.deviceList.replaceChildren();
    if (!cur) {
      const empty = document.createElement('div');
      empty.className = 'device-empty';
      empty.textContent = t('deviceEmpty');
      els.deviceList.appendChild(empty);
      els.deviceCount.textContent = '0';
      return;
    }
    const images = sortedImages(cur.iconData.images);
    els.deviceCount.textContent = String(images.length);
    const frag = document.createDocumentFragment();
    for (const img of images) {
      const row = document.createElement('button');
      row.type = 'button';
      row.className = `device-row${img.index === state.currentImage ? ' active' : ''}`;
      row.dataset.image = String(img.index);
      const size = document.createElement('span');
      size.className = 'device-size';
      size.textContent = `${img.w}×${img.h}`;
      const bits = document.createElement('span');
      bits.className = 'device-bits';
      bits.textContent = depthText(img);
      const sub = document.createElement('span');
      sub.className = 'device-sub';
      if (img.png) {
        const png = document.createElement('span');
        png.className = 'png-tag';
        png.textContent = 'PNG';
        sub.appendChild(png);
      } else {
        const dib = document.createElement('span');
        dib.textContent = t('dib');
        sub.appendChild(dib);
      }
      const bytes = document.createElement('span');
      bytes.className = 'bytes';
      bytes.textContent = formatBytes(img.size);
      sub.appendChild(bytes);
      row.append(size, bits, sub);
      frag.appendChild(row);
    }
    els.deviceList.appendChild(frag);
    updateControls();
  }

  function renderPreview() {
    const cur = currentIcon();
    const img = cur ? cur.iconData.images[state.currentImage] : null;
    if (!cur || !img) {
      els.previewBox.classList.remove('has-image');
      els.previewCanvas.width = 0;
      els.previewCanvas.height = 0;
      els.previewBox.classList.remove('actual');
      els.zoomBtn.disabled = true;
      els.zoomBtn.textContent = t('actualSize');
      els.previewMeta.textContent = '';
      els.previewHint.textContent = state.files.length ? t('deviceEmpty') : t('previewHint');
      return;
    }
    const bytes = callOut(() => wasm.iv_preview(cur.file, cur.icon, state.currentImage));
    if (bytes.length < 8) {
      els.previewBox.classList.remove('has-image');
      els.previewCanvas.width = 0;
      els.previewCanvas.height = 0;
      els.zoomBtn.disabled = true;
      els.previewMeta.textContent = '';
      els.previewHint.textContent = t('decodeFailed');
      return;
    }
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const w = view.getUint32(0, true);
    const h = view.getUint32(4, true);
    const expected = w * h * 4;
    if (!w || !h || bytes.byteLength < 8 + expected) {
      els.previewBox.classList.remove('has-image');
      els.zoomBtn.disabled = true;
      els.previewHint.textContent = t('decodeFailed');
      return;
    }
    els.previewCanvas.width = w;
    els.previewCanvas.height = h;
    const rgba = new Uint8ClampedArray(bytes.buffer, bytes.byteOffset + 8, expected);
    els.previewCanvas.getContext('2d').putImageData(new ImageData(rgba, w, h), 0, 0);
    els.previewBox.classList.add('has-image');
    els.previewBox.classList.toggle('actual', state.zoomActual);
    els.zoomBtn.disabled = false;
    els.zoomBtn.textContent = state.zoomActual ? t('fit') : t('actualSize');
    const parts = [`${w}×${h}`, depthText(img)];
    if (img.png) parts.push('PNG');
    parts.push(formatBytes(img.size));
    els.previewMeta.textContent = parts.filter(Boolean).join(' · ');
  }

  function renderStatus() {
    if (!wasm) {
      els.statusLine.textContent = t('wasmLoading');
      els.footerStatus.textContent = t('wasmLoading');
      return;
    }
    if (!state.files.length) {
      els.statusLine.textContent = t('statusWelcome');
      els.footerStatus.textContent = t('footerReady');
      return;
    }
    let text;
    if (state.activeFile !== null && state.files[state.activeFile]) {
      const file = state.files[state.activeFile];
      text = tFn('statusFile', file.name, file.icons.length);
    } else {
      text = tFn('statusAll', state.files.length, state.totalIcons);
    }
    if (state.selected.size) text += ` · ${tFn('statusSelected', state.selected.size)}`;
    els.statusLine.textContent = text;
    els.footerStatus.textContent = tFn('footerIcons', state.totalIcons, state.totalImages);
  }

  function renderEmpty() {
    const visible = visibleIcons();
    const hasVisible = visible.length > 0;
    const active = state.activeFile !== null ? state.files[state.activeFile] : null;

    let showError = null;
    if (!hasVisible) {
      if (active && active.error) {
        showError = active;
      } else if (!active && state.files.length && state.totalIcons === 0) {
        const broken = state.files.find((f) => f.error);
        if (broken) showError = broken;
      }
    }

    if (showError) {
      renderError(showError);
      els.errorState.hidden = false;
      els.emptyState.hidden = true;
      return;
    }
    els.errorState.hidden = true;

    if (hasVisible) {
      els.emptyState.hidden = true;
      return;
    }

    els.emptyState.hidden = false;
    const card = els.emptyState.querySelector('.empty-card');
    const title = card.querySelector('h2');
    const text = card.querySelector('p');
    const button = card.querySelector('#emptyOpenBtn');
    const formats = card.querySelector('.empty-formats');
    if (!state.files.length) {
      title.textContent = t('emptyTitle');
      text.textContent = t('emptyText');
      button.hidden = false;
      formats.hidden = false;
    } else {
      title.textContent = t('noMatches');
      text.textContent = t('noMatchesHint');
      button.hidden = true;
      formats.hidden = true;
    }
  }

  function renderError(file) {
    const keys = ERROR_KEYS[file.error] || ['errNoneTitle', 'errNoneText'];
    const card = document.createElement('div');
    const icon = document.createElement('div');
    icon.className = 'error-icon';
    icon.textContent = '!';
    const title = document.createElement('h3');
    title.textContent = t(keys[0]);
    const text = document.createElement('p');
    text.textContent = t(keys[1]);
    const name = document.createElement('div');
    name.className = 'error-file';
    name.textContent = file.name;
    card.append(icon, title, text, name);
    if (file.error === 'no_icons') {
      const hint = document.createElement('div');
      hint.className = 'error-hint';
      hint.textContent = t('muiHint');
      card.appendChild(hint);
    } else if (file.error === 'mui_stub') {
      const suggestion = document.createElement('div');
      suggestion.className = 'error-suggestion';
      suggestion.textContent = tFn('muiSuggestion', `${file.name}.mui`);
      card.appendChild(suggestion);
    }
    els.errorState.replaceChildren(card);
  }

  function updateControls() {
    const hasFiles = state.files.length > 0;
    const hasIcons = state.totalIcons > 0;
    const cur = currentIcon();
    const hasImage = Boolean(cur && cur.iconData.images[state.currentImage]);
    const curFile = state.activeFile !== null ? state.files[state.activeFile] : null;

    els.clearBtn.disabled = !hasFiles;
    els.searchInput.disabled = !hasFiles;
    els.exportBtn.disabled = !hasIcons;
    els.exportToggle.disabled = !hasIcons;

    if (state.selected.size) {
      els.exportBtn.title = tFn('exportSelectedTitle', state.selected.size);
    } else if (curFile && curFile.icons.length) {
      els.exportBtn.title = t('exportFileTitle');
    } else {
      els.exportBtn.title = t('exportAllTitle');
    }

    const exportSelected = els.exportMenu.querySelector('[data-action="export-selected"]');
    const exportFile = els.exportMenu.querySelector('[data-action="export-file"]');
    const exportAll = els.exportMenu.querySelector('[data-action="export-all"]');
    if (exportSelected) exportSelected.disabled = state.selected.size === 0;
    if (exportFile) exportFile.disabled = !curFile || !curFile.icons.length;
    if (exportAll) exportAll.disabled = !hasIcons;

    els.deviceActions.hidden = !cur;
    els.saveBtn.disabled = !hasImage;
    els.saveBtn.title = hasImage ? t('saveTitle') : '';
    els.saveToggle.disabled = !cur;
    els.saveToggle.title = t('saveOptions');
    els.saveToggle.setAttribute('aria-label', t('saveOptions'));
    els.exportToggle.title = t('exportOptions');
    els.exportToggle.setAttribute('aria-label', t('exportOptions'));
    const savePng = els.saveMenu.querySelector('[data-save="png"]');
    const saveBmp = els.saveMenu.querySelector('[data-save="bmp"]');
    const saveIco = els.saveMenu.querySelector('[data-save="ico"]');
    if (savePng) savePng.disabled = !hasImage;
    if (saveBmp) saveBmp.disabled = !hasImage;
    if (saveIco) saveIco.disabled = !cur;
  }

  function updateSelectionUI() {
    els.iconGrid.querySelectorAll('.icon-card').forEach((card) => {
      card.classList.toggle('selected', state.selected.has(card.dataset.key));
    });
  }

  // -------------------------------------------------------------- selection
  function selectIcon(file, icon, mode) {
    const key = keyOf(file, icon);
    if (mode === 'toggle') {
      if (state.selected.has(key)) {
        state.selected.delete(key);
      } else {
        state.selected.add(key);
      }
    } else if (mode === 'range' && state.lastClickKey) {
      const visible = visibleIcons();
      const from = visible.findIndex((e) => keyOf(e.file, e.icon) === state.lastClickKey);
      const to = visible.findIndex((e) => keyOf(e.file, e.icon) === key);
      if (from >= 0 && to >= 0) {
        const [lo, hi] = from <= to ? [from, to] : [to, from];
        state.selected.clear();
        for (let i = lo; i <= hi; i += 1) {
          state.selected.add(keyOf(visible[i].file, visible[i].icon));
        }
      } else {
        state.selected.clear();
        state.selected.add(key);
      }
    } else {
      state.selected.clear();
      state.selected.add(key);
    }

    const fileData = state.files[file];
    const iconData = fileData && fileData.icons[icon];
    if (iconData) {
      state.current = { file, icon };
      state.currentImage = 0;
    }
    state.lastClickKey = key;
    updateSelectionUI();
    renderDevices();
    els.deviceList.scrollTop = 0;
    renderPreview();
    renderStatus();
    renderEmpty();
    updateControls();
  }

  function selectAllVisible() {
    const visible = visibleIcons();
    if (!visible.length) return;
    state.selected.clear();
    for (const entry of visible) state.selected.add(keyOf(entry.file, entry.icon));
    if (!state.current) {
      const first = visible[0];
      state.current = { file: first.file, icon: first.icon };
      state.currentImage = 0;
    }
    updateSelectionUI();
    renderDevices();
    renderPreview();
    renderStatus();
    updateControls();
  }

  // ---------------------------------------------------------------- loading
  async function addFiles(fileList) {
    if (!wasm) {
      showToast(t('wasmLoading'), true);
      return;
    }
    const files = Array.from(fileList || []);
    if (!files.length) return;
    setLoading(true, t('loading'));
    await nextFrame();
    let added = 0;
    for (let i = 0; i < files.length; i += 1) {
      const file = files[i];
      if (!file.size) continue;
      setLoading(true, tFn('loadingProgress', i + 1, files.length));
      await nextFrame();
      try {
        const data = new Uint8Array(await file.arrayBuffer());
        addFileToWasm(file.name, data);
        added += 1;
      } catch (error) {
        console.error(error);
        showToast(`${file.name}: ${error.message || error}`, true);
      }
    }
    try {
      refreshFromWasm({ preserveThumbs: true });
    } catch (error) {
      console.error(error);
      showToast(t('wasmFailed'), true);
    }
    setLoading(false);
    if (added) {
      els.iconScroll.scrollTop = 0;
      const broken = state.files.filter((f) => f.error);
      if (broken.length) {
        const first = broken[0];
        if (first.error === 'mui_stub') {
          showToast(tFn('muiToast', first.name, `${first.name}.mui`), false);
        } else {
          showToast(
            `${first.name}: ${t((ERROR_KEYS[first.error] || ['errNoneTitle'])[0])}`,
            false
          );
        }
      }
    }
  }

  function setLoading(on, text) {
    state.loading = on;
    els.loadingOverlay.hidden = !on;
    if (text) els.loadingText.textContent = text;
    if (on) {
      els.emptyState.hidden = true;
      els.errorState.hidden = true;
    }
  }

  function showToast(message, isError = false) {
    els.toast.textContent = message;
    els.toast.classList.toggle('error', Boolean(isError));
    els.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      els.toast.classList.remove('show');
    }, 3200);
  }

  // ---------------------------------------------------------------- actions
  function clearAll() {
    if (!state.files.length) return;
    wasm.iv_clear();
    state.files = [];
    state.totalIcons = 0;
    state.totalImages = 0;
    state.activeFile = null;
    state.selected.clear();
    state.current = null;
    state.currentImage = 0;
    state.thumbCache.clear();
    state.lastClickKey = null;
    renderAll();
    closeMenus();
  }

  function removeFile(index) {
    const len = wasm.iv_remove_file ? wasm.iv_remove_file(index) : 0;
    if (!len) return;
    state.thumbCache.clear();
    state.selected.clear();
    state.current = null;
    state.currentImage = 0;
    state.lastClickKey = null;
    if (state.activeFile === index) state.activeFile = null;
    else if (state.activeFile !== null && state.activeFile > index) state.activeFile -= 1;
    refreshFromWasm();
  }

  function download(bytes, filename, mime) {
    if (!bytes || !bytes.length) return false;
    const blob = new Blob([bytes], { type: mime });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 15000);
    return true;
  }

  function iconBaseName(file, icon) {
    const base = sanitizeName(icon.name || `#${icon.id}`);
    if (state.files.length > 1 && base !== sanitizeName(file.stem)) {
      return `${sanitizeName(file.stem)}_${base}`;
    }
    return base;
  }

  function imageBaseName(file, icon, img) {
    return `${iconBaseName(file, icon)}_${img.w}x${img.h}${img.png ? '_png' : ''}`;
  }

  function saveCurrentIcon() {
    const cur = currentIcon();
    if (!cur) return;
    const bytes = callOut(() => wasm.iv_export_icon(cur.file, cur.icon));
    if (!bytes.length) {
      showToast(t('exportFailed'), true);
      return;
    }
    const name = `${iconBaseName(cur.fileData, cur.iconData)}.ico`;
    download(bytes, name, 'image/x-icon');
    showToast(tFn('exportedOne', name));
  }

  function saveCurrentImage(format) {
    const cur = currentIcon();
    const img = cur && cur.iconData.images[state.currentImage];
    if (!cur || !img) return;
    const bg = parseInt(state.bg.replace('#', ''), 16) || 0;
    const bytes = callOut(() => wasm.iv_export_image(cur.file, cur.icon, state.currentImage, format, bg));
    if (!bytes.length) {
      showToast(t('exportFailed'), true);
      return;
    }
    const ext = format === 0 ? 'png' : 'bmp';
    const mime = format === 0 ? 'image/png' : 'image/bmp';
    const name = `${imageBaseName(cur.fileData, cur.iconData, img)}.${ext}`;
    download(bytes, name, mime);
    showToast(tFn('exportedOne', name));
  }

  async function exportSelected() {
    closeMenus();
    if (!state.selected.size) {
      showToast(t('exportSelectedHint'));
      return;
    }
    const items = Array.from(state.selected)
      .map((key) => {
        const [file, icon] = key.split(':').map(Number);
        return { file, icon };
      })
      .filter(({ file, icon }) => state.files[file] && state.files[file].icons[icon]);
    if (!items.length) {
      showToast(t('exportNone'), true);
      return;
    }
    let count = 0;
    for (const { file, icon } of items) {
      const bytes = callOut(() => wasm.iv_export_icon(file, icon));
      if (!bytes.length) continue;
      const name = `${iconBaseName(state.files[file], state.files[file].icons[icon])}.ico`;
      download(bytes, name, 'image/x-icon');
      count += 1;
      await sleep(140);
    }
    if (count) showToast(tFn('exportedMany', count));
    else showToast(t('exportNone'), true);
  }

  function exportZip(which) {
    closeMenus();
    const file = which === 'file' ? state.activeFile : -1;
    if (which === 'file' && file === null) {
      showToast(t('exportSelectedHint'));
      return;
    }
    const prefix = which === 'all' ? 1 : 0;
    const bytes = callOut(() => wasm.iv_export_zip(file, prefix));
    if (!bytes.length) {
      showToast(t('exportNone'), true);
      return;
    }
    let name = 'iconviewer_icons.zip';
    if (which === 'file' && state.files[file]) {
      name = `${sanitizeName(state.files[file].stem)}_icons.zip`;
    }
    download(bytes, name, 'application/zip');
    const count =
      which === 'file'
        ? state.files[file].icons.length
        : state.files.reduce((sum, f) => sum + f.icons.length, 0);
    showToast(tFn('exportedZip', count, name));
  }

  function toggleZoom() {
    state.zoomActual = !state.zoomActual;
    renderPreview();
  }

  function closeMenus() {
    els.exportMenu.hidden = true;
    els.saveMenu.hidden = true;
    els.exportToggle.setAttribute('aria-expanded', 'false');
    els.saveToggle.setAttribute('aria-expanded', 'false');
  }

  function toggleMenu(menu, button) {
    const willOpen = menu.hidden;
    closeMenus();
    if (willOpen) {
      menu.hidden = false;
      button.setAttribute('aria-expanded', 'true');
    }
  }

  function exportDefault() {
    closeMenus();
    if (!state.totalIcons) {
      showToast(t('exportNone'), true);
      return;
    }
    if (state.selected.size) {
      exportSelected();
      return;
    }
    const curFile = state.activeFile !== null ? state.files[state.activeFile] : null;
    if (curFile && curFile.icons.length) exportZip('file');
    else exportZip('all');
  }

  function saveDefault() {
    closeMenus();
    saveCurrentImage(0);
  }

  function initSplitters() {
    const pane = els.detailsPane;
    let drag = null;

    const move = (event) => {
      if (!drag) return;
      if (drag.type === 'h') {
        const max = Math.max(200, Math.round(window.innerHeight * 0.62));
        const height = Math.min(max, Math.max(160, drag.startValue - (event.clientY - drag.startY)));
        pane.style.setProperty('--details-h', `${height}px`);
      } else {
        const total = pane.clientWidth;
        const max = Math.max(260, total - 260);
        const width = Math.min(max, Math.max(220, drag.startValue + (event.clientX - drag.startX)));
        pane.style.setProperty('--devices-w', `${width}px`);
      }
    };

    const end = () => {
      if (!drag) return;
      drag = null;
      els.splitterH.classList.remove('active');
      els.splitterV.classList.remove('active');
      document.body.classList.remove('resizing-h', 'resizing-v');
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', end);
    };

    const start = (type, event) => {
      if (window.matchMedia('(max-width: 720px)').matches) return;
      event.preventDefault();
      closeMenus();
      const devices = pane.querySelector('.devices-pane');
      drag = {
        type,
        startX: event.clientX,
        startY: event.clientY,
        startValue: type === 'h' ? pane.offsetHeight : devices.offsetWidth,
      };
      (type === 'h' ? els.splitterH : els.splitterV).classList.add('active');
      document.body.classList.add(type === 'h' ? 'resizing-h' : 'resizing-v');
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', end);
    };

    els.splitterH.addEventListener('pointerdown', (event) => start('h', event));
    els.splitterV.addEventListener('pointerdown', (event) => start('v', event));
    els.splitterH.addEventListener('dblclick', () => pane.style.removeProperty('--details-h'));
    els.splitterV.addEventListener('dblclick', () => pane.style.removeProperty('--devices-w'));
    window.addEventListener('resize', () => {
      if (drag) return;
      if (pane.offsetHeight > window.innerHeight * 0.62) {
        pane.style.setProperty('--details-h', `${Math.round(window.innerHeight * 0.62)}px`);
      }
    });
  }

  function setLanguage(lang) {
    state.lang = lang;
    els.langSelect.value = lang;
    applyLanguage();
  }

  function applyLanguage() {
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    document.title =
      state.lang === 'zh' ? 'IconViewer Web — 查看文件中的图标' : 'IconViewer Web — Inspect icons in files';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });
    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const value = t(el.dataset.i18nTitle);
      el.title = value;
      el.setAttribute('aria-label', value);
    });
    renderAll();
  }

  // ----------------------------------------------------------------- events
  function bindEvents() {
    els.openBtn.addEventListener('click', () => els.fileInput.click());
    els.emptyOpenBtn.addEventListener('click', () => els.fileInput.click());
    els.fileInput.addEventListener('change', () => {
      addFiles(els.fileInput.files);
      els.fileInput.value = '';
    });

    els.clearBtn.addEventListener('click', clearAll);

    els.fileList.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      if (event.target.closest('[data-remove]')) return;
      const item = event.target.closest('[data-file]');
      if (!item) return;
      event.preventDefault();
      item.click();
    });

    els.fileList.addEventListener('click', (event) => {
      const remove = event.target.closest('[data-remove]');
      if (remove) {
        event.stopPropagation();
        removeFile(Number(remove.dataset.remove));
        return;
      }
      const item = event.target.closest('[data-file]');
      if (!item) return;
      const value = item.dataset.file;
      state.activeFile = value === 'all' ? null : Number(value);
      state.selected.clear();
      state.current = null;
      state.currentImage = 0;
      state.lastClickKey = null;
      renderAll();
    });

    els.iconGrid.addEventListener('click', (event) => {
      const card = event.target.closest('.icon-card');
      if (!card) return;
      const file = Number(card.dataset.file);
      const icon = Number(card.dataset.icon);
      const mode = event.ctrlKey || event.metaKey ? 'toggle' : event.shiftKey ? 'range' : 'single';
      selectIcon(file, icon, mode);
    });

    els.deviceList.addEventListener('click', (event) => {
      const row = event.target.closest('[data-image]');
      if (!row) return;
      state.currentImage = Number(row.dataset.image);
      renderDevices();
      renderPreview();
      updateControls();
    });

    els.deviceList.addEventListener('keydown', (event) => {
      const cur = currentIcon();
      if (!cur) return;
      const images = sortedImages(cur.iconData.images);
      const at = images.findIndex((img) => img.index === state.currentImage);
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        const next = event.key === 'ArrowDown' ? Math.min(images.length - 1, at + 1) : Math.max(0, at - 1);
        if (images[next]) {
          state.currentImage = images[next].index;
          renderDevices();
          renderPreview();
        }
      }
    });

    els.searchInput.addEventListener('input', () => {
      state.search = els.searchInput.value;
      window.clearTimeout(els.searchInput._timer);
      els.searchInput._timer = window.setTimeout(() => {
        renderIcons();
        renderEmpty();
        updateControls();
        els.iconScroll.scrollTop = 0;
      }, 120);
    });

    els.orderSelect.addEventListener('change', () => {
      state.order = els.orderSelect.value;
      renderDevices();
    });

    els.sizeSelect.addEventListener('change', () => {
      state.iconSize = Number(els.sizeSelect.value);
      els.iconScroll.style.setProperty('--thumb-size', `${state.iconSize}px`);
    });

    els.bgColor.addEventListener('input', () => {
      state.bg = els.bgColor.value;
    });

    els.zoomBtn.addEventListener('click', toggleZoom);

    els.saveBtn.addEventListener('click', saveDefault);

    els.langSelect.addEventListener('change', () => setLanguage(els.langSelect.value));

    els.exportBtn.addEventListener('click', exportDefault);
    els.exportToggle.addEventListener('click', (event) => {
      event.stopPropagation();
      toggleMenu(els.exportMenu, els.exportToggle);
    });
    els.exportMenu.addEventListener('click', (event) => {
      const action = event.target.closest('[data-action]');
      if (!action || action.disabled) return;
      if (action.dataset.action === 'export-selected') exportSelected();
      else if (action.dataset.action === 'export-file') exportZip('file');
      else if (action.dataset.action === 'export-all') exportZip('all');
    });
    els.saveToggle.addEventListener('click', (event) => {
      event.stopPropagation();
      toggleMenu(els.saveMenu, els.saveToggle);
    });
    els.saveMenu.addEventListener('click', (event) => {
      const item = event.target.closest('[data-save]');
      if (!item || item.disabled) return;
      closeMenus();
      if (item.dataset.save === 'ico') saveCurrentIcon();
      else saveCurrentImage(item.dataset.save === 'bmp' ? 1 : 0);
    });
    document.addEventListener('click', (event) => {
      if (!event.target.closest('.split')) closeMenus();
    });

    els.aboutBtn.addEventListener('click', () => els.aboutDialog.showModal());
    els.aboutClose.addEventListener('click', () => els.aboutDialog.close());
    els.aboutOk.addEventListener('click', () => els.aboutDialog.close());

    document.addEventListener('keydown', (event) => {
      const inputFocused =
        document.activeElement &&
        ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName);
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'o') {
        event.preventDefault();
        els.fileInput.click();
        return;
      }
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'a' && !inputFocused) {
        event.preventDefault();
        selectAllVisible();
        return;
      }
      if (event.key === 'Escape') {
        closeMenus();
        if (els.aboutDialog.open) els.aboutDialog.close();
      }
    });

    // drag & drop ---------------------------------------------------------
    let dragDepth = 0;
    const hasFiles = (event) =>
      Boolean(event.dataTransfer) && Array.from(event.dataTransfer.types || []).includes('Files');
    window.addEventListener('dragenter', (event) => {
      if (!hasFiles(event)) return;
      event.preventDefault();
      dragDepth += 1;
      els.dropOverlay.hidden = false;
    });
    window.addEventListener('dragover', (event) => {
      if (!hasFiles(event)) return;
      event.preventDefault();
      event.dataTransfer.dropEffect = 'copy';
    });
    window.addEventListener('dragleave', () => {
      dragDepth = Math.max(0, dragDepth - 1);
      if (!dragDepth) els.dropOverlay.hidden = true;
    });
    window.addEventListener('blur', () => {
      dragDepth = 0;
      els.dropOverlay.hidden = true;
    });
    window.addEventListener('drop', (event) => {
      if (!hasFiles(event)) return;
      event.preventDefault();
      dragDepth = 0;
      els.dropOverlay.hidden = true;
      addFiles(event.dataTransfer.files);
    });
  }

  // ------------------------------------------------------------------- init
  function detectLanguage() {
    const langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'];
    return langs.some((lang) => String(lang).toLowerCase().startsWith('zh')) ? 'zh' : 'en';
  }

  function showWasmError(error) {
    els.emptyState.hidden = true;
    const card = document.createElement('div');
    const icon = document.createElement('div');
    icon.className = 'error-icon';
    icon.textContent = '!';
    const title = document.createElement('h3');
    title.textContent = t('wasmFailed');
    const text = document.createElement('p');
    text.textContent = t('wasmFailedHint');
    const detail = document.createElement('div');
    detail.className = 'error-file';
    detail.textContent = String(error && error.message ? error.message : error);
    card.append(icon, title, text, detail);
    els.errorState.replaceChildren(card);
    els.errorState.hidden = false;
    els.statusLine.textContent = t('wasmFailed');
    els.footerStatus.textContent = t('wasmFailed');
  }

  async function init() {
    state.lang = detectLanguage();
    els.langSelect.value = state.lang;
    els.iconScroll.style.setProperty('--thumb-size', `${state.iconSize}px`);
    bindEvents();
    initSplitters();
    applyLanguage();
    setLoading(true, t('wasmLoading'));
    await nextFrame();
    try {
      await loadWasm();
      state.ready = true;
      setLoading(false);
      renderAll();
    } catch (error) {
      console.error(error);
      setLoading(false);
      showWasmError(error);
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
