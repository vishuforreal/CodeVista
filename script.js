// CodeVista - Main Script
let editor, currentFile = 'index.html';
const files = {
    'index.html': `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome to CodeVista</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="container">
    <div class="hero">
      <h1 class="gradient-text">💻 CodeVista ✨</h1>
      <p class="subtitle">Your Modern Online Code Playground</p>
    </div>
    
    <div class="features">
      <div class="feature-card">
        <div class="icon">⚡</div>
        <h3>Live Preview</h3>
        <p>See your changes instantly</p>
      </div>
      
      <div class="feature-card">
        <div class="icon">🎨</div>
        <h3>Beautiful Themes</h3>
        <p>Dark, Light, Neon & more</p>
      </div>
      
      <div class="feature-card">
        <div class="icon">📸</div>
        <h3>Capture Snapshots</h3>
        <p>Save your code as images</p>
      </div>
    </div>
    
    <div class="cta">
      <button class="btn" onclick="startCoding()">Start Coding Now!</button>
    </div>
  </div>
  
  <script src="script.js"></script>
</body>
</html>`,
    'style.css': `/* CodeVista Welcome Page Styles */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Poppins', Arial, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}

.container {
  text-align: center;
  padding: 40px 20px;
  max-width: 1200px;
}

.hero {
  margin-bottom: 60px;
}

.gradient-text {
  font-size: 4rem;
  font-weight: 700;
  background: linear-gradient(90deg, #00D1FF, #FF00E5, #00D1FF);
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: gradient 3s linear infinite;
  margin-bottom: 20px;
}

@keyframes gradient {
  to { background-position: 200% center; }
}

.subtitle {
  font-size: 1.5rem;
  opacity: 0.9;
  font-weight: 300;
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
  margin-bottom: 60px;
}

.feature-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  padding: 30px;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: transform 0.3s, box-shadow 0.3s;
}

.feature-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
}

.icon {
  font-size: 3rem;
  margin-bottom: 15px;
}

.feature-card h3 {
  font-size: 1.5rem;
  margin-bottom: 10px;
}

.feature-card p {
  opacity: 0.8;
  font-size: 1rem;
}

.btn {
  background: white;
  color: #764ba2;
  border: none;
  padding: 15px 40px;
  font-size: 1.2rem;
  font-weight: 600;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.btn:hover {
  transform: scale(1.05);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.4);
}

@media (max-width: 768px) {
  .gradient-text {
    font-size: 2.5rem;
  }
  
  .subtitle {
    font-size: 1.2rem;
  }
}`,
    'script.js': `// CodeVista Welcome Script
console.log('💻 Welcome to CodeVista! ✨');

function startCoding() {
  alert('🎉 Start editing the code to see magic happen!\n\nTry:\n- Edit HTML/CSS/JS\n- Switch layouts\n- Change themes\n- Capture snapshots');
}

// Add some interactivity
document.addEventListener('DOMContentLoaded', () => {
  console.log('CodeVista is ready! Start coding...');
});`
};

let deviceSizes = {
    desktop: { width: 1920, height: 1080 },
    laptop: { width: 1366, height: 768 },
    tablet: { width: 768, height: 1024 },
    mobile: { width: 375, height: 667 }
};

let currentOrientation = 'landscape';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initEditor();
    loadFromStorage();
    renderTabs();
    updatePreview();
    attachEventListeners();
});

function initEditor() {
    editor = CodeMirror.fromTextArea(document.getElementById('codeEditor'), {
        mode: 'htmlmixed',
        theme: 'dracula',
        lineNumbers: true,
        autoCloseBrackets: true,
        autoCloseTags: true,
        matchBrackets: true,
        matchTags: { bothTags: true },
        indentUnit: 2,
        tabSize: 2,
        lineWrapping: true,
        styleActiveLine: true,
        extraKeys: {
            "Ctrl-Space": "autocomplete",
            "Tab": handleTab
        }
    });
    
    editor.on('change', () => {
        files[currentFile] = editor.getValue();
        saveToStorage();
        updatePreview();
    });
    
    editor.on('inputRead', (cm, change) => {
        if (change.text[0].match(/[a-zA-Z]/)) {
            cm.showHint({ completeSingle: false });
        }
    });
    
    editor.on('beforeChange', handleTagRename);
}

function renderTabs() {
    const tabsContainer = document.getElementById('fileTabs');
    tabsContainer.innerHTML = '';
    
    Object.keys(files).forEach(filename => {
        const tab = document.createElement('div');
        tab.className = `tab ${filename === currentFile ? 'active' : ''}`;
        tab.innerHTML = `<span>${filename}</span><button class="tab-close">×</button>`;
        
        tab.querySelector('span').onclick = () => switchFile(filename);
        tab.querySelector('.tab-close').onclick = (e) => {
            e.stopPropagation();
            deleteFile(filename);
        };
        
        tabsContainer.appendChild(tab);
    });
}

function switchFile(filename) {
    currentFile = filename;
    editor.setValue(files[filename]);
    
    const mode = filename.endsWith('.html') ? 'htmlmixed' : 
                 filename.endsWith('.css') ? 'css' : 'javascript';
    editor.setOption('mode', mode);
    
    renderTabs();
}

function deleteFile(filename) {
    if (Object.keys(files).length === 1) {
        showToast('Cannot delete the last file');
        return;
    }
    
    delete files[filename];
    
    if (currentFile === filename) {
        currentFile = Object.keys(files)[0];
        switchFile(currentFile);
    }
    
    renderTabs();
    saveToStorage();
    showToast('File deleted');
}

function updatePreview() {
    const iframe = document.getElementById('previewFrame');
    const html = files['index.html'] || '';
    const css = files['style.css'] || '';
    const js = files['script.js'] || '';
    
    const content = html.replace('</head>', `<style>${css}</style></head>`)
                        .replace('</body>', `<script>${js}<\/script></body>`);
    
    iframe.srcdoc = content;
}

function attachEventListeners() {
    // Layout controls
    document.getElementById('verticalLayout').onclick = () => {
        document.getElementById('mainContainer').className = 'main-container';
        setActiveLayout('verticalLayout');
    };
    
    document.getElementById('horizontalLayout').onclick = () => {
        document.getElementById('mainContainer').className = 'main-container horizontal';
        setActiveLayout('horizontalLayout');
    };
    
    document.getElementById('fullscreenCode').onclick = () => {
        document.getElementById('mainContainer').className = 'main-container code-only';
        setActiveLayout('fullscreenCode');
    };
    
    document.getElementById('fullscreenPreview').onclick = () => {
        document.getElementById('mainContainer').className = 'main-container preview-only';
        setActiveLayout('fullscreenPreview');
    };
    
    // Device presets
    document.getElementById('devicePreset').onchange = (e) => {
        const device = e.target.value;
        if (device !== 'custom') {
            applyDeviceSize(device);
        }
    };
    
    document.getElementById('rotateView').onclick = () => {
        currentOrientation = currentOrientation === 'landscape' ? 'portrait' : 'landscape';
        const device = document.getElementById('devicePreset').value;
        if (device !== 'custom') applyDeviceSize(device);
    };
    
    // Theme
    document.getElementById('themeSelect').onchange = (e) => {
        const theme = e.target.value;
        document.body.className = theme;
        
        const editorTheme = theme === 'light' ? 'default' : 
                           theme === 'neon' ? 'material' :
                           theme === 'solarized' ? 'solarized dark' : 'dracula';
        editor.setOption('theme', editorTheme);
    };
    
    document.getElementById('accentColor').oninput = (e) => {
        document.documentElement.style.setProperty('--accent-color', e.target.value);
    };
    
    // File management
    document.getElementById('newFileBtn').onclick = createNewFile;
    document.getElementById('uploadBtn').onclick = () => document.getElementById('fileInput').click();
    document.getElementById('fileInput').onchange = handleFileUpload;
    document.getElementById('refreshPreview').onclick = updatePreview;
    
    // Capture
    document.getElementById('captureBtn').onclick = () => {
        document.getElementById('captureModal').classList.add('active');
    };
    
    document.getElementById('closeModal').onclick = () => {
        document.getElementById('captureModal').classList.remove('active');
    };
    
    document.getElementById('captureOutput').onclick = captureOutput;
    document.getElementById('captureCode').onclick = captureCode;
    
    document.getElementById('explainBtn').onclick = explainCode;
    document.getElementById('closeExplainModal').onclick = () => {
        document.getElementById('explainModal').classList.remove('active');
    };
    
    document.getElementById('downloadBtn').onclick = downloadProject;
}

function handleTab(cm) {
    const cursor = cm.getCursor();
    const line = cm.getLine(cursor.line);
    const before = line.substring(0, cursor.ch);
    
    const emmetMatch = before.match(/([a-z][a-z0-9]*)(\*\d+)?$/);
    if (emmetMatch && currentFile.endsWith('.html')) {
        const tag = emmetMatch[1];
        const count = emmetMatch[2] ? parseInt(emmetMatch[2].substring(1)) : 1;
        
        cm.replaceRange('', { line: cursor.line, ch: cursor.ch - emmetMatch[0].length }, cursor);
        
        let expansion = '';
        for (let i = 0; i < count; i++) {
            expansion += `<${tag}></${tag}>\n`;
        }
        
        cm.replaceRange(expansion, cm.getCursor());
        cm.setCursor({ line: cursor.line, ch: cursor.ch + tag.length + 2 });
        return;
    }
    
    return CodeMirror.Pass;
}

function handleTagRename(cm, change) {
    if (change.origin !== '+input' && change.origin !== '+delete') return;
    if (!currentFile.endsWith('.html')) return;
    
    const cursor = cm.getCursor();
    const token = cm.getTokenAt(cursor);
    
    if (token.type && token.type.includes('tag')) {
        setTimeout(() => syncMatchingTag(cm, cursor), 10);
    }
}

function syncMatchingTag(cm, cursor) {
    const line = cm.getLine(cursor.line);
    const tagMatch = line.match(/<\/?([a-z][a-z0-9]*)/);
    
    if (!tagMatch) return;
    
    const tagName = tagMatch[1];
    const isClosing = line[tagMatch.index + 1] === '/';
    
    const content = cm.getValue();
    const tags = [];
    const tagRegex = /<\/?([a-z][a-z0-9]*)[^>]*>/gi;
    let match;
    
    while ((match = tagRegex.exec(content)) !== null) {
        tags.push({
            name: match[1],
            isClosing: match[0][1] === '/',
            index: match.index,
            fullMatch: match[0]
        });
    }
}

function setActiveLayout(activeId) {
    ['verticalLayout', 'horizontalLayout', 'fullscreenCode', 'fullscreenPreview'].forEach(id => {
        document.getElementById(id).classList.toggle('active', id === activeId);
    });
}

function applyDeviceSize(device) {
    const iframe = document.getElementById('previewFrame');
    const size = deviceSizes[device];
    
    let width = size.width;
    let height = size.height;
    
    if (currentOrientation === 'portrait') {
        [width, height] = [height, width];
    }
    
    iframe.style.width = width + 'px';
    iframe.style.height = height + 'px';
    iframe.style.maxWidth = '100%';
    iframe.style.maxHeight = '100%';
    
    document.getElementById('sizeDisplay').textContent = `${width}×${height}`;
}

function createNewFile() {
    const filename = prompt('Enter filename (e.g., app.js, style.css):');
    if (!filename) return;
    
    if (files[filename]) {
        showToast('File already exists');
        return;
    }
    
    files[filename] = '';
    switchFile(filename);
    renderTabs();
    saveToStorage();
    showToast('File created');
}

function handleFileUpload(e) {
    const uploadedFiles = Array.from(e.target.files);
    
    uploadedFiles.forEach(file => {
        const reader = new FileReader();
        reader.onload = (event) => {
            files[file.name] = event.target.result;
            renderTabs();
            saveToStorage();
            showToast(`${file.name} uploaded`);
        };
        reader.readAsText(file);
    });
}

function captureOutput() {
    showFlash();
    document.getElementById('captureModal').classList.remove('active');
    
    setTimeout(() => {
        const wrapper = document.getElementById('previewWrapper');
        
        html2canvas(wrapper, {
            backgroundColor: '#0f0f0f',
            scale: 2
        }).then(canvas => {
            addWatermarkAndDownload(canvas);
        });
    }, 300);
}

function captureCode() {
    const selection = editor.getSelection();
    if (!selection) {
        showToast('Please select code to capture');
        return;
    }
    
    showFlash();
    document.getElementById('captureModal').classList.remove('active');
    
    setTimeout(() => {
        const container = document.createElement('div');
        container.style.cssText = 'position:fixed;top:-9999px;left:-9999px;';
        
        container.innerHTML = `
            <div class="capture-container">
                <div class="capture-content">
                    <pre style="margin:0;font-family:'Fira Code',monospace;font-size:14px;color:#fff;white-space:pre-wrap;">${escapeHtml(selection)}</pre>
                </div>
                <div class="capture-footer">
                    <div class="capture-brand">💻 Made with CodeVista ✨</div>
                    <div class="capture-date">${new Date().toLocaleString()}</div>
                </div>
            </div>
        `;
        
        document.body.appendChild(container);
        
        html2canvas(container.firstElementChild, {
            backgroundColor: null,
            scale: 2
        }).then(canvas => {
            document.body.removeChild(container);
            downloadCanvas(canvas);
        });
    }, 300);
}

function addWatermarkAndDownload(canvas) {
    const tempCanvas = document.createElement('canvas');
    const ctx = tempCanvas.getContext('2d');
    
    tempCanvas.width = canvas.width;
    tempCanvas.height = canvas.height + 120;
    
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);
    
    ctx.drawImage(canvas, 0, 0);
    
    ctx.fillStyle = '#333';
    ctx.fillRect(0, canvas.height, tempCanvas.width, 120);
    
    ctx.font = 'bold 32px Poppins';
    const gradient = ctx.createLinearGradient(40, 0, 400, 0);
    gradient.addColorStop(0, '#00D1FF');
    gradient.addColorStop(0.5, '#FF00E5');
    gradient.addColorStop(1, '#00D1FF');
    ctx.fillStyle = gradient;
    ctx.fillText('💻 Made with CodeVista ✨', 40, canvas.height + 70);
    
    ctx.font = '24px "Fira Code"';
    ctx.fillStyle = '#aaa';
    ctx.textAlign = 'right';
    ctx.fillText(new Date().toLocaleString(), tempCanvas.width - 40, canvas.height + 70);
    
    downloadCanvas(tempCanvas);
}

function downloadCanvas(canvas) {
    const link = document.createElement('a');
    link.download = `codevista_snap_${Date.now()}.png`;
    link.href = canvas.toDataURL();
    link.click();
    
    showToast('Snapshot captured!');
}

function showFlash() {
    const flash = document.createElement('div');
    flash.className = 'flash-overlay';
    document.body.appendChild(flash);
    setTimeout(() => flash.remove(), 500);
}

function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    
    document.getElementById('toastContainer').appendChild(toast);
    
    setTimeout(() => toast.remove(), 3000);
}

function escapeHtml(text) {
    return text.replace(/[&<>"']/g, m => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[m]);
}

function saveToStorage() {
    localStorage.setItem('codevista_files', JSON.stringify(files));
    localStorage.setItem('codevista_current', currentFile);
}

function loadFromStorage() {
    const saved = localStorage.getItem('codevista_files');
    if (saved) {
        const savedFiles = JSON.parse(saved);
        Object.keys(savedFiles).forEach(key => {
            files[key] = savedFiles[key];
        });
    }
    
    const savedCurrent = localStorage.getItem('codevista_current');
    if (savedCurrent && files[savedCurrent]) {
        currentFile = savedCurrent;
    }
    
    if (editor) {
        editor.setValue(files[currentFile]);
    }
}

async function explainCode() {
    const selection = editor.getSelection();
    if (!selection) {
        showToast('Please select code to explain');
        return;
    }
    
    const modal = document.getElementById('explainModal');
    const content = document.getElementById('explainContent');
    
    modal.classList.add('active');
    content.innerHTML = '<div class="loading">Analyzing code...</div>';
    
    try {
        const response = await fetch('https://api.cohere.ai/v1/generate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer trial-key'
            },
            body: JSON.stringify({
                model: 'command',
                prompt: `Explain this code in simple terms:\n\n${selection}\n\nExplanation:`,
                max_tokens: 300,
                temperature: 0.5
            })
        });
        
        if (!response.ok) {
            const fallbackExplanation = generateFallbackExplanation(selection);
            content.innerHTML = fallbackExplanation;
            return;
        }
        
        const data = await response.json();
        content.innerHTML = data.generations[0].text.trim();
    } catch (error) {
        const fallbackExplanation = generateFallbackExplanation(selection);
        content.innerHTML = fallbackExplanation;
    }
}

function generateFallbackExplanation(code) {
    const lines = code.split('\n').length;
    const hasHTML = /<[a-z][\s\S]*>/i.test(code);
    const hasCSS = /[a-z-]+\s*:\s*[^;]+;/i.test(code);
    const hasJS = /(function|const|let|var|=>|console)/i.test(code);
    
    let explanation = '<p><strong>Code Analysis:</strong></p><ul>';
    explanation += `<li>Lines of code: ${lines}</li>`;
    
    if (hasHTML) {
        const tags = code.match(/<([a-z][a-z0-9]*)\b[^>]*>/gi) || [];
        explanation += `<li>HTML elements detected: ${tags.length}</li>`;
        explanation += '<li>This appears to be HTML markup for structuring web content</li>';
    }
    
    if (hasCSS) {
        explanation += '<li>CSS styling rules detected</li>';
        explanation += '<li>This code defines visual styles for elements</li>';
    }
    
    if (hasJS) {
        explanation += '<li>JavaScript code detected</li>';
        explanation += '<li>This code adds interactivity and logic</li>';
    }
    
    explanation += '</ul><p><em>Tip: Connect to internet for AI-powered detailed explanations</em></p>';
    return explanation;
}

function downloadProject() {
    const zip = new JSZip();
    
    Object.keys(files).forEach(filename => {
        zip.file(filename, files[filename]);
    });
    
    zip.generateAsync({ type: 'blob' }).then(blob => {
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `codevista_project_${Date.now()}.zip`;
        link.click();
        URL.revokeObjectURL(link.href);
        showToast('Project downloaded!');
    });
}
