/* =====================================================================
   爱⑨之家 · 实用工具集 逻辑
   1) 倒立文字  2) 汉字转拼音  3) 简繁互转  4) 竖排文字
   5) 火星文    6) 蝌蚪文      7) 图片 Base64  8) 文档逐页转图片 + ZIP
   ===================================================================== */
(function () {
    'use strict';

    /* ---------------------------- 通用 ---------------------------- */
    var $ = function (id) { return document.getElementById(id); };
    var toastTimer = null;
    function toast(msg) {
        var t = $('toast');
        t.textContent = msg;
        t.classList.add('on');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { t.classList.remove('on'); }, 2200);
    }
    function elText(el) {
        if (!el) return '';
        if (el.tagName === 'TEXTAREA' || el.tagName === 'INPUT') return el.value;
        return el.innerText || el.textContent || '';
    }
    function copyText(txt) {
        if (!txt) { toast('没有可复制的内容'); return; }
        var ok = function () { toast('已复制到剪贴板'); };
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(txt).then(ok, fallback);
        } else { fallback(); }
        function fallback() {
            var ta = document.createElement('textarea');
            ta.value = txt;
            ta.style.cssText = 'position:fixed;left:-9999px;top:0';
            document.body.appendChild(ta);
            ta.select();
            try { document.execCommand('copy'); ok(); } catch (e) { toast('复制失败，请手动选择复制'); }
            document.body.removeChild(ta);
        }
    }
    function downloadBlob(blob, name) {
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = name;
        document.body.appendChild(a);
        a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); document.body.removeChild(a); }, 1500);
    }

    /* ------------------------ 标签切换 ------------------------ */
    var tabs = document.querySelectorAll('.tab');
    Array.prototype.forEach.call(tabs, function (tab) {
        tab.addEventListener('click', function () {
            Array.prototype.forEach.call(tabs, function (t) { t.classList.remove('on'); });
            var panels = document.querySelectorAll('.panel');
            Array.prototype.forEach.call(panels, function (p) { p.classList.remove('on'); });
            tab.classList.add('on');
            var p = $('panel-' + tab.dataset.p);
            if (p) p.classList.add('on');
        });
    });

    /* ==================================================================
       一、倒立文字
       ================================================================== */
    var FLIP_FROM = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,!?_*`[]^\\/<>"\'(){};&'.split('');
    var FLIP_TO = ['ɡ','p','c','q','ԍ','ɻ','მ','μ','ᴉ','℩','ĸ','ʃ','w','u','o','b','d','ɩ','ƨ','ϝ','n','ʌ','ʍ','x','λ','z',
        '∀','B','C','D','E','Է','Ҽ','H','I','Ղ','K','Γ','W','И','O','b','⥀','ʁ','Ƨ','⊥','Ⴖ','Λ','M','X','⅄','Z',
        '0','Ɩ','5','3','ત','૨','ϱ','˩','8','მ',
        '·','ˋ','¡','ƾ','¯','ₓ','ˏ','[',']','֪','/','\\','<','>','ˌˌ','ˌ','(',')','{','}','؛','⅋'];

    var MIRROR_FROM = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,!?_*`[]^\\/<>"\'(){};&'.split('');
    var MIRROR_TO = ['ɒ','d','ɔ','b','ɘ','ʇ','ϱ','ʜ','i','į','ʞ','l','m','n','o','q','p','ɿ','ƨ','Ɉ','υ','v','w','x','γ','z',
        'A','ઘ','Ɔ','Ⴇ','Ǝ','ᆿ','Ә','H','I','Ⴑ','ﻼ','⅃','M','И','O','Գ','Ϙ','Я','Ƨ','T','U','V','W','X','Y','Z',
        '0','Ɩ','ς','Ɛ','μ','ट','მ','٢','8','୧',
        '.','ˎ','!','ʕ','_','*','ˊ',']','[','^','/','\\','>','<','"','\'',')','(','}','{',';','&'];

    var MIRRORFLIP_TO = ['ɐ','q','ɔ','p','ə','ɟ','ɓ','ɥ','ı','ſ','ʞ','ๅ','ɯ','u','o','d','b','ɹ','s','ʇ','n','ʌ','ʍ','x','ʎ','z',
        '∀','ઘ','Ɔ','Ⴇ','Ǝ','Ⅎ','⅁','H','I','ſ','ʞ','Ⴈ','W','N','O','Ԁ','Ὸ','ଧ','S','⊥','∩','Λ','M','X','⅄','Z',
        '0','Ɩ','Շ','Ɛ','h','૬','9','L','8','6',
        '·','ʻ','¡','¿','¯','ₓ','ˎ',']','[','֪','\\','/','>','<','ˌˌ','ˌ',')','(','}','{','؛','⅋'];

    function glyphMap(str, toArr) {
        var out = '';
        for (var i = 0; i < str.length; i++) {
            var c = str.charAt(i);
            var idx = FLIP_FROM.indexOf(c);
            out += idx >= 0 ? toArr[idx] : c;
        }
        return out;
    }
    function reverseAll(s) { return s.split('').reverse().join(''); }
    function reverseLines(s) { return s.split('\n').reverse().join('\n'); }

    function daoliConvert() {
        var s = $('daoli-in').value;
        if (!s.trim()) { toast('请先输入要转换的文字'); $('daoli-in').focus(); return; }
        var flip = $('daoli-flip').checked;
        var mirror = $('daoli-mirror').checked;
        if (flip && mirror) s = glyphMap(s, MIRRORFLIP_TO);
        else if (flip) s = glyphMap(s, FLIP_TO);
        else if (mirror) s = glyphMap(s, MIRROR_TO);
        if ($('daoli-reverse').checked) s = reverseLines(reverseAll(s));
        $('daoli-out').value = s;
    }

    /* ==================================================================
       二、汉字转拼音
       ================================================================== */
    var PY_MAP = null;
    function buildPyMap() {
        if (PY_MAP || typeof window.PYDIC_TEXT !== 'string') return PY_MAP;
        PY_MAP = Object.create(null);
        var parts = window.PYDIC_TEXT.split(',');
        for (var i = 0; i < parts.length; i++) {
            var part = parts[i];
            if (!part || part.length < 2) continue;
            var k = part.charAt(0), v = part.slice(1);
            if (!/^[a-züê]+$/i.test(v)) continue;
            if (!(k in PY_MAP)) PY_MAP[k] = v;   /* 多音字保留第一个读音，与原工具一致 */
        }
        return PY_MAP;
    }

    /* 声调符号 → 无调字母（用于首字母模式 / 去调） */
    var TONE_STRIP = {
        'ā': 'a', 'á': 'a', 'ǎ': 'a', 'à': 'a',
        'ē': 'e', 'é': 'e', 'ě': 'e', 'è': 'e',
        'ī': 'i', 'í': 'i', 'ǐ': 'i', 'ì': 'i',
        'ō': 'o', 'ó': 'o', 'ǒ': 'o', 'ò': 'o',
        'ū': 'u', 'ú': 'u', 'ǔ': 'u', 'ù': 'u',
        'ǖ': 'v', 'ǘ': 'v', 'ǚ': 'v', 'ǜ': 'v', 'ü': 'v',
        'ń': 'n', 'ň': 'n', 'ǹ': 'n', 'ḿ': 'm', 'ê': 'e'
    };
    function stripTone(s) {
        var out = '';
        for (var i = 0; i < s.length; i++) {
            var c = s.charAt(i);
            out += TONE_STRIP[c] || c;
        }
        return out.replace(/[0-9]/g, '');
    }
    function isHan(c) { return /[\u3400-\u4dbf\u4e00-\u9fff]/.test(c); }
    function isLatinWord(t) { return /^[A-Za-z\u00c0-\u024f]+[0-9]?$/.test(t); }

    function pinyinConvert() {
        var s = $('py-in').value;
        if (!s.trim()) { toast('请先输入汉字'); $('py-in').focus(); return; }
        var mode = (document.querySelector('input[name="py-mode"]:checked') || {}).value || 'full';
        var tone = (document.querySelector('input[name="py-tone"]:checked') || {}).value || 'none';
        var upper = $('py-upper').checked;
        var space = $('py-space').checked;
        var out = '', hit = 0, lastWasPy = false;

        /* 带声调：走 pinyin-pro 词库（能按词判断多音字） */
        if (tone !== 'none' && window.pinyinPro) {
            var arr;
            try {
                arr = window.pinyinPro.pinyin(s, {
                    toneType: tone === 'num' ? 'num' : 'symbol',
                    type: 'array'
                });
            } catch (e) { arr = null; }

            if (arr && arr.length) {
                var aligned = (arr.length === s.length);
                for (var k = 0; k < arr.length; k++) {
                    var item = arr[k];
                    var srcChar = aligned ? s.charAt(k) : '';
                    var isPy = aligned ? isHan(srcChar) : (isLatinWord(item) && item.length <= 7);
                    if (!isPy) {
                        out += item;
                        lastWasPy = false;
                        continue;
                    }
                    hit++;
                    var syl = item;
                    if (mode === 'initial') syl = stripTone(syl).charAt(0);
                    if (upper) syl = syl.charAt(0).toUpperCase() + syl.slice(1);
                    out += (space && lastWasPy ? ' ' : '') + syl;
                    lastWasPy = true;
                }
                $('py-out').value = out;
                $('py-meta').textContent = '共识别 ' + hit + ' 个汉字 · ' +
                    (tone === 'num' ? '数字声调' : '声调符号') + ' · pinyin-pro 词库';
                debugLog('pinyin', 'tone=' + tone + ' chars=' + hit);
                return;
            }
        }

        /* 不带声调：用内置字典（离线可用、体量小） */
        var map = buildPyMap();
        for (var i = 0; i < s.length; i++) {
            var c = s.charAt(i);
            var py = map[c];
            if (!py) { out += c; lastWasPy = false; continue; }
            hit++;
            var syl2 = mode === 'initial' ? py.charAt(0) : py;
            if (upper) syl2 = syl2.charAt(0).toUpperCase() + syl2.slice(1);
            out += (space && lastWasPy ? ' ' : '') + syl2;
            lastWasPy = true;
        }
        $('py-out').value = out;
        $('py-meta').textContent = '共识别 ' + hit + ' 个汉字';
        debugLog('pinyin', 'chars=' + hit);
    }

    var dbg = {};
    function debugLog(k, v) { dbg[k] = v; }

    /* ==================================================================
       三、简繁 / 五、火星文 共用映射
       ================================================================== */
    function mapChars(str, from, to) {
        if (typeof from !== 'string' || typeof to !== 'string') return str;
        var out = '';
        for (var i = 0; i < str.length; i++) {
            var c = str.charAt(i);
            var idx = from.indexOf(c);
            out += idx >= 0 ? to.charAt(idx) : c;
        }
        return out;
    }
    function toTraditional(s) { return mapChars(s, window.DICT_SIMP, window.DICT_TRAD); }
    function toSimplified(s) { return mapChars(s, window.DICT_TRAD, window.DICT_SIMP); }
    function toHuoxing(s) { return mapChars(s, window.DICT_SIMP, window.DICT_HUOXING); }
    function fromHuoxing(s) { return mapChars(s, window.DICT_HUOXING, window.DICT_SIMP); }

    /* ==================================================================
       四、竖排文字
       ================================================================== */
    var SW_TBL = [
        ['┏','┓','┗','┛','┯','┷','┃','│','━'],
        ['╔','╗','╚','╝','╤','╧','║','│','═'],
        ['┌','┐','└','┘','┬','┴','│','┆','─'],
        [' ',' ',' ',' ',' ',' ',' ',' ',' '],
        ['','','','','','','│','│','']
    ];
    var SW_BLANK = '　';
    var SW_HALF = ['0','1','2','3','4','5','6','7','8','9','a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z','A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z','(',')','[',']','{','}','<','>','*','&','^','%','$','#','@','!','~','`','+','-','=','_','|','\\','\'','"',';',':','.',',','?','/',' ','（','）','【','】','《','》','…','—','～','“','”','‘','’','「','」','『','』','【','】','《','》','〈','〉','（','）','｛','｝'];
    var SW_FULL = ['０','１','２','３','４','５','６','７','８','９','ａ','ｂ','ｃ','ｄ','ｅ','ｆ','ｇ','ｈ','ｉ','ｊ','ｋ','ｌ','ｍ','ｎ','ｏ','ｐ','ｑ','ｒ','ｓ','ｔ','ｕ','ｖ','ｗ','ｘ','ｙ','ｚ','Ａ','Ｂ','Ｃ','Ｄ','Ｅ','Ｆ','Ｇ','Ｈ','Ｉ','Ｊ','Ｋ','Ｌ','Ｍ','Ｎ','Ｏ','Ｐ','Ｑ','Ｒ','Ｓ','Ｔ','Ｕ','Ｖ','Ｗ','Ｘ','Ｙ','Ｚ','︵','︶','︻','︼','︷','︸','︽','︾','＊','＆','︿','％','＄','＃','＠','！','～','｀','＋','－','＝','＿','｜','＼','＇','＂','；','：','。','，','？','／',SW_BLANK,'︵','︶','︻','︼','︽','︾','┇','│','§','﹁','﹂','﹃','﹄','﹁','﹂','﹃','﹄','︻','︼','︽','︾','︿','﹀','︵','︶','︷','︸'];

    function swChar(s, index) {
        if (index >= s.length) return SW_BLANK;
        var c = s.charAt(index);
        for (var i = 0; i < SW_HALF.length; i++) if (c === SW_HALF[i]) return SW_FULL[i];
        return c;
    }

    function shuwenConvert(text, tpl, width, height, trad) {
        if (trad) text = toTraditional(text);
        text = text.replace(/\r/g, '');
        var T = SW_TBL[tpl] || SW_TBL[1];
        var ary = [], i, j, t = '', index = 0, c;
        for (i = width * 2; i >= 0; i--) ary[i] = [];

        while (index < text.length) {
            for (i = width * 2; i >= 0; i--) {
                for (j = 0; j <= height + 1; j++) {
                    if (i === width * 2) {
                        if (j === 0) ary[i][j] = T[1];
                        else if (j === height + 1) ary[i][j] = T[3];
                        else ary[i][j] = T[6];
                    } else if (i === 0) {
                        if (j === 0) ary[i][j] = T[0];
                        else if (j === height + 1) ary[i][j] = T[2];
                        else ary[i][j] = T[6];
                    } else if (i % 2 === 0) {
                        if (j === 0) ary[i][j] = T[4];
                        else if (j === height + 1) ary[i][j] = T[5];
                        else ary[i][j] = T[7];
                    } else if (j === 0 || j === height + 1) {
                        ary[i][j] = T[8];
                    } else {
                        c = swChar(text, index++);
                        if (c === '\n') {
                            while (j < height + 1) { ary[i][j] = SW_BLANK; j++; }
                            j = height;
                        } else {
                            ary[i][j] = c;
                        }
                    }
                }
            }
            for (j = 0; j <= height + 1; j++) {
                for (i = 0; i <= width * 2; i++) t += ary[i][j];
                t += '\n';
            }
            t += '\n';
        }
        return t;
    }

    function swGo() {
        var s = $('sw-in').value;
        if (!s.trim()) { toast('请先输入文字'); $('sw-in').focus(); return; }
        var tpl = parseInt($('sw-tpl').value, 10) || 0;
        var w = Math.min(60, Math.max(4, parseInt($('sw-w').value, 10) || 20));
        var h = Math.min(30, Math.max(2, parseInt($('sw-h').value, 10) || 8));
        $('sw-w').value = w; $('sw-h').value = h;
        var out;
        try {
            out = shuwenConvert(s, tpl, w, h, $('sw-trad').checked);
        } catch (e) {
            toast('生成失败：' + e.message);
            return;
        }
        $('sw-out').textContent = out;
        $('sw-out').style.display = 'block';
        $('sw-empty').style.display = 'none';
        $('sw-meta').textContent = '共 ' + (out ? out.split('\n').length - 1 : 0) + ' 行';
        debugLog('shuwen', 'lines=' + (out ? out.split('\n').length : 0));
    }

    /* ==================================================================
       六、蝌蚪文
       ================================================================== */
    function kedouEncode() {
        var s = $('kd-in').value;
        if (!s.trim()) { toast('请先输入文字'); return; }
        var td = window.tadpole_dict;
        if (!td) { toast('蝌蚪文字典未加载'); return; }
        try { $('kd-out').value = td.encodeTadpole(s); }
        catch (e) { toast('编码失败：' + e.message); }
    }
    function kedouDecode() {
        var s = $('kd-in').value;
        if (!s.trim()) { toast('请先粘贴蝌蚪文'); return; }
        var td = window.tadpole_dict;
        if (!td) { toast('蝌蚪文字典未加载'); return; }
        try {
            var r = td.decode(s);
            $('kd-out').value = r;
            if (!r || /\/'$/.test(r)) toast('这段蝌蚪文校验不通过，可能不完整');
        } catch (e) { toast('解码失败：' + e.message); }
    }

    /* ==================================================================
       七、图片 Base64
       ================================================================== */
    function handleImage(file) {
        if (!file) return;
        if (!/^image\//.test(file.type)) { toast('请选择图片文件'); return; }
        if (file.size > 8 * 1024 * 1024) { toast('图片大于 8MB，可能让页面变慢'); }
        var reader = new FileReader();
        reader.onload = function (e) {
            var url = e.target.result;
            var comma = url.indexOf(',');
            var b64 = url.slice(comma + 1);
            $('b64-dataurl').value = url;
            $('b64-out').value = b64;
            $('b64-img').src = url;
            $('b64-preview').classList.add('on');
            var kb = (b64.length / 1024).toFixed(1);
            $('b64-meta').textContent = file.name + ' · ' + file.type + ' · ' +
                (file.size / 1024).toFixed(1) + ' KB → Base64 ' + kb + ' KB';
            debugLog('b64', file.type + '|' + b64.length);
        };
        reader.readAsDataURL(file);
    }

    /* ---- Base64 → 图片（反向） ---- */
    var revBlob = null, revExt = 'png';
    var MIME_EXT = {
        'image/png': 'png', 'image/jpeg': 'jpg', 'image/jpg': 'jpg', 'image/gif': 'gif',
        'image/webp': 'webp', 'image/bmp': 'bmp', 'image/svg+xml': 'svg', 'image/x-icon': 'ico',
        'image/avif': 'avif'
    };

    function b64ToImage() {
        var raw = $('b64r-in').value.trim();
        if (!raw) { toast('请先粘贴 Base64 或 DataURL'); $('b64r-in').focus(); return; }
        raw = raw.replace(/\s+/g, '');
        var mime = 'image/png';
        var data = raw;
        var m = /^data:([^;,]+)(;base64)?,([\s\S]*)$/i.exec(raw);
        if (m) {
            mime = m[1].toLowerCase();
            data = m[3];
            if (!m[2]) data = decodeURIComponent(data);   /* svg 等 URL 编码形式 */
        }
        if (!/^image\//.test(mime)) { mime = 'image/png'; }

        var blob = null, err = '';
        try {
            if (m && !m[2]) {
                blob = new Blob([data], { type: mime });
                data = data.slice(0, 200); /* 仅用于大小提示 */
            } else {
                var bin = atob(data);
                var u8 = new Uint8Array(bin.length);
                for (var i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
                blob = new Blob([u8], { type: mime });
            }
        } catch (e) { err = e.message; }

        if (err || !blob) {
            $('b64r-preview').classList.remove('on');
            $('b64r-meta').innerHTML = '<span class="pill err">解析失败：不是有效的 Base64</span>';
            toast('解析失败：这段 Base64 可能不完整或含非法字符');
            return;
        }

        revBlob = blob;
        revExt = MIME_EXT[mime] || 'png';
        var url = URL.createObjectURL(blob);
        var img = $('b64r-img');
        img.onload = function () {
            $('b64r-meta').textContent = '已还原 · ' + mime + ' · ' +
                (blob.size / 1024).toFixed(1) + ' KB · ' + img.naturalWidth + '×' + img.naturalHeight;
        };
        img.onerror = function () {
            $('b64r-meta').innerHTML = '<span class="pill warn">数据能解码，但浏览器无法显示该图片格式</span>';
        };
        img.src = url;
        $('b64r-preview').classList.add('on');
        debugLog('b64rev', mime + '|' + blob.size);
    }

    function b64Download() {
        if (!revBlob) { toast('请先点「还原成图片」'); return; }
        downloadBlob(revBlob, '还原图片.' + revExt);
    }

    /* ==================================================================
       八、文档逐页转图片
       ================================================================== */
    var A4W = 794, A4H = 1123;
    var docPages = [];       /* [{canvas}] */
    var docBusy = false;

    function setStatus(txt, cls) {
        var s = $('doc-status');
        s.textContent = txt;
        s.className = 'pill' + (cls ? ' ' + cls : '');
    }
    function setProgress(p) {
        var bar = $('doc-progress');
        if (p == null) { bar.classList.remove('on'); bar.querySelector('i').style.width = '0%'; return; }
        bar.classList.add('on');
        bar.querySelector('i').style.width = Math.max(0, Math.min(100, p)) + '%';
    }

    function waitImages(root) {
        var imgs = Array.prototype.slice.call(root.querySelectorAll('img'));
        if (!imgs.length) return Promise.resolve();
        return Promise.all(imgs.map(function (img) {
            if (img.complete) return Promise.resolve();
            return new Promise(function (res) {
                img.addEventListener('load', res, { once: true });
                img.addEventListener('error', res, { once: true });
                setTimeout(res, 6000);
            });
        }));
    }

    function pageNoMode() {
        var on = $('doc-pageno');
        if (!on || !on.checked) return 'none';
        return $('doc-no').value || 'bottom';
    }

    function renderAndPaginate(html, opts) {
        if (docBusy) { toast('正在处理中，请稍候'); return; }
        docBusy = true;
        docPages = [];
        $('doc-pages').innerHTML = '';
        $('doc-zip').disabled = true;
        $('doc-pdfish').disabled = true;
        setStatus('正在排版…');
        setProgress(3);

        var stage = $('docRender');
        stage.innerHTML = html;

        waitImages(stage).then(function () {
            var totalH = Math.round(stage.getBoundingClientRect().height) || A4H;
            var scale = parseFloat(opts.scale) || 2;
            /* 画布高度上限保护（多数浏览器 32767px） */
            var maxCanvas = 32000;
            if (totalH * scale > maxCanvas) {
                scale = Math.max(1, maxCanvas / totalH);
                toast('文档较长，已自动降低清晰度以适配画布上限');
            }
            var pages = Math.max(1, Math.ceil(totalH / A4H));
            setProgress(12);
            setStatus('渲染中… 共 ' + pages + ' 页');

            return html2canvas(stage, {
                scale: scale,
                backgroundColor: '#ffffff',
                width: A4W,
                height: totalH,
                windowWidth: A4W,
                windowHeight: totalH,
                scrollX: 0,
                scrollY: 0,
                logging: false,
                useCORS: true
            }).then(function (full) {
                var pw = Math.round(A4W * scale), ph = Math.round(A4H * scale);
                var noMode = opts.pageNo || 'none';
                var frag = document.createDocumentFragment();

                for (var k = 0; k < pages; k++) {
                    var cv = document.createElement('canvas');
                    cv.width = pw; cv.height = ph;
                    var ctx = cv.getContext('2d');
                    ctx.fillStyle = '#ffffff';
                    ctx.fillRect(0, 0, pw, ph);

                    var sy = Math.round(k * ph);
                    var sh = Math.min(ph, full.height - sy);
                    if (sh > 0) ctx.drawImage(full, 0, sy, full.width, sh, 0, 0, full.width, sh);

                    /* 页码 */
                    if (noMode !== 'none') {
                        var fs = Math.max(18, Math.round(13 * scale));
                        ctx.font = fs + 'px "Microsoft YaHei", "PingFang SC", sans-serif';
                        ctx.fillStyle = '#7d8fa3';
                        ctx.textBaseline = 'alphabetic';
                        var label = '第 ' + (k + 1) + ' / ' + pages + ' 页';
                        if (noMode === 'corner') {
                            ctx.textAlign = 'right';
                            ctx.fillText(label, pw - Math.round(46 * scale), ph - Math.round(26 * scale));
                        } else {
                            ctx.textAlign = 'center';
                            ctx.fillText(label, pw / 2, ph - Math.round(24 * scale));
                        }
                    }
                    docPages.push({ canvas: cv });

                    /* 预览 */
                    var card = document.createElement('div');
                    card.className = 'page-card';
                    var img = document.createElement('img');
                    img.src = cv.toDataURL('image/png');
                    img.alt = '第' + (k + 1) + '页';
                    var lab = document.createElement('span');
                    lab.className = 'pc-no';
                    lab.textContent = '第 ' + (k + 1) + ' 页';
                    card.appendChild(img);
                    card.appendChild(lab);
                    frag.appendChild(card);

                    setProgress(12 + (k + 1) / pages * 86);
                }
                $('doc-pages').appendChild(frag);
                setProgress(100);
                setStatus('完成：' + pages + ' 页，可打包下载', '');
                $('doc-zip').disabled = false;
                $('doc-pdfish').disabled = false;
                setTimeout(function () { setProgress(null); }, 900);
                debugLog('doc', 'pages=' + pages + '|scale=' + scale + '|h=' + totalH);
            });
        }).catch(function (err) {
            setStatus('出错：' + (err && err.message ? err.message : '未知错误'), 'err');
            setProgress(null);
            toast('渲染失败，请换一个文件或降低清晰度');
            debugLog('docError', String(err && err.message));
        }).then(function () {
            docBusy = false;
        });
    }

    function canvasToBlob(cv) {
        return new Promise(function (res) { cv.toBlob(function (b) { res(b); }, 'image/png'); });
    }

    function buildZip() {
        if (!docPages.length) { toast('还没有生成图片'); return; }
        setStatus('正在打包 ZIP…');
        var zip = new JSZip();
        var folder = zip.folder('pages');
        var name = $('doc-file').files[0] ? $('doc-file').files[0].name.replace(/\.[^.]+$/, '') : '文档';
        var seq = docPages.reduce(function (p, page, i) {
            return p.then(function () {
                return canvasToBlob(page.canvas).then(function (blob) {
                    var n = String(i + 1);
                    while (n.length < 2) n = '0' + n;
                    folder.file('第' + n + '页.png', blob);
                    setStatus('打包中… ' + (i + 1) + '/' + docPages.length + ' 页');
                });
            });
        }, Promise.resolve());

        seq.then(function () {
            zip.generateAsync({ type: 'blob', compression: 'STORE' }).then(function (blob) {
                downloadBlob(blob, name + '_逐页图片.zip');
                setStatus('已下载：' + name + '_逐页图片.zip（' + docPages.length + ' 页）');
                toast('打包完成，共 ' + docPages.length + ' 页');
            });
        }).catch(function (e) {
            setStatus('打包失败：' + e.message, 'err');
        });
    }

    function downloadAllSeparately() {
        if (!docPages.length) return;
        docPages.forEach(function (page, i) {
            setTimeout(function () {
                page.canvas.toBlob(function (b) {
                    var n = String(i + 1); while (n.length < 2) n = '0' + n;
                    downloadBlob(b, '第' + n + '页.png');
                }, 'image/png');
            }, i * 260);
        });
        toast('开始逐张下载（浏览器可能会询问是否允许多个下载）');
    }

    function handleDoc(file) {
        if (!file) return;
        if (docPages.length && !window.confirm('将替换当前已生成的图片，继续？')) return;
        var sizeMB = file.size / 1024 / 1024;
        if (sizeMB > 30) { toast('文件超过 30MB，可能处理很慢'); }

        var ext = (file.name.split('.').pop() || '').toLowerCase();
        if (ext === 'doc') {
            var head = new FileReader();
            head.onload = function (e) {
                var buf = new Uint8Array(e.target.result);
                var ole = buf.length > 8 && buf[0] === 0xD0 && buf[1] === 0xCF &&
                          buf[2] === 0x11 && buf[3] === 0xE0;
                setStatus('检测到旧版 .doc（二进制 OLE 格式）', 'warn');
                toast(ole
                    ? '旧版 .doc 无法直接解析：请在 Word / WPS 里「另存为 .docx」，或把内容复制到底下的文本框用「文字排版」'
                    : '这个 .doc 文件可能不是标准 Word 文档，建议另存为 .docx');
            };
            head.readAsArrayBuffer(file.slice(0, 16));
            return;
        }
        if (ext !== 'docx') {
            toast('目前支持 .docx（新版 Word）。旧版 .doc 请另存为 .docx');
            return;
        }

        setStatus('正在解析 Word 文档…');
        var reader = new FileReader();
        reader.onload = function (e) {
            Promise.resolve()
                .then(function () {
                    return window.mammoth.convertToHtml({ arrayBuffer: e.target.result });
                })
                .then(function (result) {
                    if (!result || !result.value || !result.value.trim()) {
                        setStatus('文档里没有可显示的文字', 'warn');
                        toast('解析结果为空：可能是扫描版图片或特殊格式');
                        return;
                    }
                    renderAndPaginate(result.value, {
                        scale: $('doc-scale').value,
                        pageNo: pageNoMode()
                    });
                })
                .catch(function (err) {
                    setStatus('解析失败：' + (err.message || err), 'err');
                    toast('解析失败，试试另存为新版 .docx 再上传');
                });
        };
        reader.readAsArrayBuffer(file);
    }

    function renderPastedText() {
        var txt = $('doc-text').value;
        if (!txt.trim()) { toast('请先粘贴文字'); return; }
        var parts = txt.replace(/\r/g, '').split(/\n{1,}/);
        var html = parts.map(function (line) {
            var s = line.replace(/[&<>]/g, function (m) {
                return m === '&' ? '&amp;' : m === '<' ? '&lt;' : '&gt;';
            });
            return '<p>' + (s || '&nbsp;') + '</p>';
        }).join('');
        renderAndPaginate(html, { scale: $('doc-scale').value, pageNo: pageNoMode() });
    }

    /* ==================================================================
       事件绑定
       ================================================================== */
    document.addEventListener('click', function (ev) {
        var t = ev.target;
        while (t && t !== document && !(t.dataset && (t.dataset.act || t.dataset.copy || t.dataset.clear))) {
            t = t.parentNode;
        }
        if (!t || t === document || !t.dataset) return;

        if (t.dataset.act) {
            var act = t.dataset.act;
            if (act === 'daoli-go') daoliConvert();
            else if (act === 'daoli-swap') { $('daoli-in').value = $('daoli-out').value; }
            else if (act === 'py-go') pinyinConvert();
            else if (act === 'jf-trad') { $('jf-out').value = toTraditional($('jf-in').value); }
            else if (act === 'jf-simp') { $('jf-out').value = toSimplified($('jf-in').value); }
            else if (act === 'jf-swap') { $('jf-in').value = $('jf-out').value; }
            else if (act === 'sw-go') swGo();
            else if (act === 'hx-go') { $('hx-out').value = toHuoxing($('hx-in').value); }
            else if (act === 'hx-back') { $('hx-out').value = fromHuoxing($('hx-in').value); }
            else if (act === 'hx-swap') { $('hx-in').value = $('hx-out').value; }
            else if (act === 'kd-enc') kedouEncode();
            else if (act === 'kd-dec') kedouDecode();
            else if (act === 'kd-swap') { $('kd-in').value = $('kd-out').value; }
            else if (act === 'b64-txt') {
                var v = $('b64-out').value;
                if (!v) { toast('还没有生成 Base64'); return; }
                downloadBlob(new Blob([v], { type: 'text/plain;charset=utf-8' }), 'base64.txt');
            } else if (act === 'b64-css') {
                var u = $('b64-dataurl').value;
                if (!u) { toast('还没有生成 DataURL'); return; }
                $('b64-out').value = 'background-image: url("' + u + '");\nbackground-size: cover;\nbackground-position: center;';
                toast('已生成 CSS 背景代码');
            } else if (act === 'b64r-go') b64ToImage();
            else if (act === 'b64r-dl') b64Download();
            else if (act === 'doc-text-go') renderPastedText();
            else if (act === 'doc-clear') {
                docPages = [];
                $('doc-pages').innerHTML = '';
                $('doc-file').value = '';
                $('doc-text').value = '';
                $('docRender').innerHTML = '';
                $('doc-zip').disabled = true;
                $('doc-pdfish').disabled = true;
                setStatus('等待选择文件');
                toast('已清空');
            }
            return;
        }

        if (t.dataset.copy) {
            copyText(elText($(t.dataset.copy)));
            return;
        }
        if (t.dataset.clear) {
            t.dataset.clear.split(',').forEach(function (id) {
                var el = $(id.trim());
                if (!el) return;
                el.value = '';
            });
            if ($('sw-out')) { $('sw-out').style.display = 'none'; $('sw-empty').style.display = 'block'; }
            if (t.dataset.clear.indexOf('b64r-in') >= 0) {
                $('b64r-preview').classList.remove('on');
                $('b64r-img').removeAttribute('src');
                $('b64r-meta').textContent = '尚未还原';
                revBlob = null;
            }
            return;
        }
    });

    function bindFile(dropId, inputId, handler) {
        var drop = $(dropId), input = $(inputId);
        drop.addEventListener('click', function () { input.click(); });
        drop.addEventListener('dragover', function (e) { e.preventDefault(); drop.classList.add('hot'); });
        drop.addEventListener('dragleave', function () { drop.classList.remove('hot'); });
        drop.addEventListener('drop', function (e) {
            e.preventDefault(); drop.classList.remove('hot');
            var f = e.dataTransfer.files && e.dataTransfer.files[0];
            if (f) handler(f);
        });
        input.addEventListener('change', function () {
            var f = input.files && input.files[0];
            if (f) handler(f);
        });
    }

    bindFile('b64-drop', 'b64-file', handleImage);

    /* 页码开关：勾选后才可设置位置 */
    if ($('doc-pageno')) {
        $('doc-pageno').addEventListener('change', function () {
            $('doc-no').disabled = !this.checked;
            debugLog('docPageno', this.checked);
        });
    }
    bindFile('doc-drop', 'doc-file', handleDoc);

    $('doc-zip').addEventListener('click', buildZip);
    $('doc-pdfish').addEventListener('click', downloadAllSeparately);

    /* 暴露给调试 / 自动化测试 */
    window.UTI = {
        daoliConvert: daoliConvert,
        pinyinConvert: pinyinConvert,
        toTraditional: toTraditional,
        toSimplified: toSimplified,
        toHuoxing: toHuoxing,
        fromHuoxing: fromHuoxing,
        shuwenConvert: shuwenConvert,
        b64ToImage: b64ToImage,
        b64Download: b64Download,
        renderAndPaginate: renderAndPaginate,
        getDocPages: function () { return docPages; },
        debug: dbg
    };
})();
