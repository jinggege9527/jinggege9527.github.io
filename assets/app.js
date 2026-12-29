(function () {
  'use strict';

  const RAW_ITEMS = [{"id":1,"name":"1.jpg","src":"./imgs/1.jpg","thumb":"./thumbs/1.webp","w":2880,"h":1800,"tw":640,"th":400,"size":868924,"thumbSize":26504,"fmt":"JPEG","color":"#545062","ratioLabel":"16:10","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":2,"name":"2.jpg","src":"./imgs/2.jpg","thumb":"./thumbs/2.webp","w":2560,"h":1080,"tw":640,"th":270,"size":1518448,"thumbSize":34300,"fmt":"JPEG","color":"#61745c","ratioLabel":"21:9","badge":"21:9","badgeClass":"tier-uw","is4k":false,"isUltrawide":true},{"id":3,"name":"3.jpg","src":"./imgs/3.jpg","thumb":"./thumbs/3.webp","w":1920,"h":1200,"tw":640,"th":400,"size":634600,"thumbSize":46534,"fmt":"JPEG","color":"#5090be","ratioLabel":"16:10","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":4,"name":"4.jpg","src":"./imgs/4.jpg","thumb":"./thumbs/4.webp","w":2092,"h":1081,"tw":640,"th":331,"size":1500608,"thumbSize":32470,"fmt":"JPEG","color":"#62594e","ratioLabel":"2:1","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":5,"name":"5.jpg","src":"./imgs/5.jpg","thumb":"./thumbs/5.webp","w":1920,"h":1200,"tw":640,"th":400,"size":1721931,"thumbSize":29848,"fmt":"JPEG","color":"#8e6d62","ratioLabel":"16:10","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":6,"name":"6.jpg","src":"./imgs/6.jpg","thumb":"./thumbs/6.webp","w":1800,"h":810,"tw":640,"th":288,"size":252544,"thumbSize":36986,"fmt":"JPEG","color":"#8e90a5","ratioLabel":"21:9","badge":"21:9","badgeClass":"tier-uw","is4k":false,"isUltrawide":true},{"id":7,"name":"7.jpg","src":"./imgs/7.jpg","thumb":"./thumbs/7.webp","w":3840,"h":2160,"tw":640,"th":360,"size":508752,"thumbSize":17550,"fmt":"JPEG","color":"#244757","ratioLabel":"16:9","badge":"4K","badgeClass":"","is4k":true,"isUltrawide":false},{"id":8,"name":"8.jpg","src":"./imgs/8.jpg","thumb":"./thumbs/8.webp","w":7680,"h":4320,"tw":640,"th":360,"size":11720762,"thumbSize":49972,"fmt":"JPEG","color":"#a48771","ratioLabel":"16:9","badge":"8K","badgeClass":"tier-8k","is4k":true,"isUltrawide":false},{"id":9,"name":"9.jpg","src":"./imgs/9.jpg","thumb":"./thumbs/9.webp","w":3840,"h":2160,"tw":640,"th":360,"size":2446965,"thumbSize":50478,"fmt":"JPEG","color":"#4a5175","ratioLabel":"16:9","badge":"4K","badgeClass":"","is4k":true,"isUltrawide":false},{"id":10,"name":"10.jpg","src":"./imgs/10.jpg","thumb":"./thumbs/10.webp","w":4474,"h":2517,"tw":640,"th":360,"size":4747501,"thumbSize":8110,"fmt":"JPEG","color":"#444448","ratioLabel":"16:9","badge":"4K","badgeClass":"","is4k":true,"isUltrawide":false},{"id":11,"name":"11.jpg","src":"./imgs/11.jpg","thumb":"./thumbs/11.webp","w":3840,"h":2160,"tw":640,"th":360,"size":1154503,"thumbSize":17338,"fmt":"JPEG","color":"#a9a3a2","ratioLabel":"16:9","badge":"4K","badgeClass":"","is4k":true,"isUltrawide":false},{"id":12,"name":"12.jpg","src":"./imgs/12.jpg","thumb":"./thumbs/12.webp","w":2560,"h":1080,"tw":640,"th":270,"size":580131,"thumbSize":33564,"fmt":"JPEG","color":"#455f7b","ratioLabel":"21:9","badge":"21:9","badgeClass":"tier-uw","is4k":false,"isUltrawide":true},{"id":13,"name":"13.jpg","src":"./imgs/13.jpg","thumb":"./thumbs/13.webp","w":1920,"h":1080,"tw":640,"th":360,"size":639024,"thumbSize":43512,"fmt":"JPEG","color":"#4d4d31","ratioLabel":"16:9","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":14,"name":"14.jpg","src":"./imgs/14.jpg","thumb":"./thumbs/14.webp","w":1920,"h":1200,"tw":640,"th":400,"size":1731669,"thumbSize":35294,"fmt":"JPEG","color":"#37515b","ratioLabel":"16:10","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":15,"name":"15.jpg","src":"./imgs/15.jpg","thumb":"./thumbs/15.webp","w":1600,"h":1067,"tw":640,"th":427,"size":1459489,"thumbSize":58540,"fmt":"JPEG","color":"#e4b5b4","ratioLabel":"3:2","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":16,"name":"16.jpg","src":"./imgs/16.jpg","thumb":"./thumbs/16.webp","w":5120,"h":2880,"tw":640,"th":360,"size":1738594,"thumbSize":41634,"fmt":"JPEG","color":"#c1c3c6","ratioLabel":"16:9","badge":"5K","badgeClass":"tier-5k","is4k":true,"isUltrawide":false},{"id":17,"name":"17.jpg","src":"./imgs/17.jpg","thumb":"./thumbs/17.webp","w":3840,"h":2160,"tw":640,"th":360,"size":902178,"thumbSize":14944,"fmt":"JPEG","color":"#4c5b78","ratioLabel":"16:9","badge":"4K","badgeClass":"","is4k":true,"isUltrawide":false},{"id":18,"name":"18.jpg","src":"./imgs/18.jpg","thumb":"./thumbs/18.webp","w":2560,"h":1600,"tw":640,"th":400,"size":1301197,"thumbSize":53734,"fmt":"JPEG","color":"#8b7d88","ratioLabel":"16:10","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":19,"name":"19.jpg","src":"./imgs/19.jpg","thumb":"./thumbs/19.webp","w":1850,"h":850,"tw":640,"th":294,"size":1015159,"thumbSize":19664,"fmt":"JPEG","color":"#cabdba","ratioLabel":"21:9","badge":"21:9","badgeClass":"tier-uw","is4k":false,"isUltrawide":true},{"id":20,"name":"20.jpg","src":"./imgs/20.jpg","thumb":"./thumbs/20.webp","w":2560,"h":1080,"tw":640,"th":270,"size":927033,"thumbSize":32018,"fmt":"JPEG","color":"#1c3b65","ratioLabel":"21:9","badge":"21:9","badgeClass":"tier-uw","is4k":false,"isUltrawide":true},{"id":21,"name":"21.jpg","src":"./imgs/21.jpg","thumb":"./thumbs/21.webp","w":2400,"h":1560,"tw":640,"th":416,"size":2833773,"thumbSize":40074,"fmt":"JPEG","color":"#6d6b77","ratioLabel":"3:2","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":22,"name":"22.jpg","src":"./imgs/22.jpg","thumb":"./thumbs/22.webp","w":3689,"h":2193,"tw":640,"th":380,"size":2210448,"thumbSize":13604,"fmt":"JPEG","color":"#5d5a76","ratioLabel":"1.68:1","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":23,"name":"23.jpg","src":"./imgs/23.jpg","thumb":"./thumbs/23.webp","w":2400,"h":1560,"tw":640,"th":416,"size":2928501,"thumbSize":43036,"fmt":"JPEG","color":"#474d62","ratioLabel":"3:2","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":24,"name":"24.jpg","src":"./imgs/24.jpg","thumb":"./thumbs/24.webp","w":4000,"h":2566,"tw":640,"th":411,"size":5813383,"thumbSize":38914,"fmt":"JPEG","color":"#736963","ratioLabel":"16:10","badge":"4K","badgeClass":"","is4k":true,"isUltrawide":false},{"id":25,"name":"25.jpg","src":"./imgs/25.jpg","thumb":"./thumbs/25.webp","w":1920,"h":1175,"tw":640,"th":392,"size":1323891,"thumbSize":22946,"fmt":"JPEG","color":"#62535d","ratioLabel":"16:10","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":26,"name":"26.jpg","src":"./imgs/26.jpg","thumb":"./thumbs/26.webp","w":1920,"h":1038,"tw":640,"th":346,"size":147729,"thumbSize":17580,"fmt":"JPEG","color":"#626364","ratioLabel":"16:9","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":27,"name":"27.jpg","src":"./imgs/27.jpg","thumb":"./thumbs/27.webp","w":1920,"h":1038,"tw":640,"th":346,"size":99600,"thumbSize":10784,"fmt":"JPEG","color":"#837475","ratioLabel":"16:9","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":28,"name":"28.jpg","src":"./imgs/28.jpg","thumb":"./thumbs/28.webp","w":2400,"h":1317,"tw":640,"th":351,"size":1840714,"thumbSize":14572,"fmt":"JPEG","color":"#856f69","ratioLabel":"16:9","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":29,"name":"29.jpg","src":"./imgs/29.jpg","thumb":"./thumbs/29.webp","w":3615,"h":2549,"tw":640,"th":451,"size":8541320,"thumbSize":39418,"fmt":"JPEG","color":"#777471","ratioLabel":"1.42:1","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":30,"name":"30.jpg","src":"./imgs/30.jpg","thumb":"./thumbs/30.webp","w":2336,"h":1338,"tw":640,"th":367,"size":856153,"thumbSize":18672,"fmt":"JPEG","color":"#595d66","ratioLabel":"16:9","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":31,"name":"31.jpg","src":"./imgs/31.jpg","thumb":"./thumbs/31.webp","w":1777,"h":1095,"tw":640,"th":394,"size":484045,"thumbSize":33300,"fmt":"JPEG","color":"#3f4450","ratioLabel":"16:10","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":32,"name":"32.jpg","src":"./imgs/32.jpg","thumb":"./thumbs/32.webp","w":4096,"h":2556,"tw":640,"th":399,"size":1326487,"thumbSize":23462,"fmt":"JPEG","color":"#6f7077","ratioLabel":"16:10","badge":"4K","badgeClass":"","is4k":true,"isUltrawide":false}];
  const CANONICAL_BASE = 'https://jinggege9527.github.io/';

  const { createApp, ref, reactive, computed, watch, nextTick, onMounted, onUnmounted } = Vue;

  createApp({
    setup() {
      const items = RAW_ITEMS;
      const query = ref('');
      const searchOpen = ref(false);
      const activeFilter = ref('all');
      const sortBy = ref('asc');
      const shuffleSeed = ref(1);
      const viewMode = ref(readStore('gallery-view', 'grid'));
      const savedMode = readStore('gallery-material-mode', 'auto');
      const themeMode = ref(savedMode === 'dark' || savedMode === 'light' ? savedMode : 'auto');
      const mediaQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
      const systemPrefersDark = ref(mediaQuery ? mediaQuery.matches : false);
      const theme = computed(() =>
        themeMode.value === 'auto'
          ? (systemPrefersDark.value ? 'dark' : 'light')
          : themeMode.value
      );
      const themeLabel = computed(() => {
        if (themeMode.value === 'auto') return '自动';
        return themeMode.value === 'dark' ? '深色' : '浅色';
      });
      const themeTooltip = computed(() => {
        if (themeMode.value === 'auto') return '跟随系统';
        return themeMode.value === 'light' ? '浅色' : '深色';
      });
      const searchEl = ref(null);
      const lightboxEl = ref(null);
      const stageEl = ref(null);
      const lbImgEl = ref(null);
      const loadedIds = reactive({});
      const fallbackSrcs = reactive({});
      const heroSrc = ref('./thumbs/8-hero.webp');
      const heroLoaded = ref(false);
      const canFullscreen = ref(Boolean(
        document.fullscreenEnabled || document.webkitFullscreenEnabled
      ));
      const activeIndex = ref(-1);
      const scale = ref(1);
      const tx = ref(0);
      const ty = ref(0);
      const rotation = ref(0);
      const flipX = ref(false);
      const dragging = ref(false);
      const playing = ref(false);
      const isFullscreen = ref(false);
      const scaleHudVisible = ref(false);
      const origReady = ref(false);
      const toast = ref('');
      let toastTimer = null;
      let scaleHudTimer = null;
      let slideTimer = null;
      let origLoader = null;
      let dragStartX = 0;
      let dragStartY = 0;
      let dragBaseX = 0;
      let dragBaseY = 0;
      let pinchStartDist = 0;
      let pinchStartScale = 1;
      let swipeStartX = 0;
      let swipeStartY = 0;
      let swipeActive = false;

      // Arco Design 非线性阶梯缩放表（25% – 500%）
      const SCALE_STEPS = [25, 33, 50, 67, 75, 80, 90, 100, 110, 125, 150, 175, 200, 250, 300, 400, 500].map((v) => +(v / 100).toFixed(2));
      const MIN_SCALE = SCALE_STEPS[0];
      const MAX_SCALE = SCALE_STEPS[SCALE_STEPS.length - 1];

      const isTransformed = computed(() =>
        scale.value !== 1 || tx.value !== 0 || ty.value !== 0 || rotation.value !== 0 || flipX.value
      );

      const imgTransformStyle = computed(() => ({
        transform: `translate3d(${tx.value}px, ${ty.value}px, 0) scale(${scale.value}) rotate(${rotation.value}deg) scaleX(${flipX.value ? -1 : 1})`,
      }));

      function readStore(key, fallback) {
        try {
          return localStorage.getItem(key) || fallback;
        } catch (_) {
          return fallback;
        }
      }

      function writeStore(key, val) {
        try { localStorage.setItem(key, val); } catch (_) {}
      }

      const totalOrigBytes = computed(() => items.reduce((s, i) => s + i.size, 0));
      const totalThumbBytes = computed(() => items.reduce((s, i) => s + i.thumbSize, 0));
      const savedPercent = computed(() =>
        ((1 - totalThumbBytes.value / totalOrigBytes.value) * 100).toFixed(1)
      );

      const filters = computed(() => [
        { key: 'all', label: '全部', count: items.length },
        { key: '4k', label: '4K+', count: items.filter((i) => i.is4k).length },
        { key: 'uw', label: '21:9', count: items.filter((i) => i.isUltrawide).length },
        { key: 'std', label: '宽屏', count: items.filter((i) => !i.is4k && !i.isUltrawide).length },
      ]);

      function isFeatured(idx) {
        return idx === 0 && !query.value && activeFilter.value === 'all' && sortBy.value === 'asc' && filteredItems.value.length > 3;
      }

      function seededScore(id, seed) {
        let x = Math.imul(id ^ (seed * 2654435761), 1597334677);
        x ^= x >>> 15;
        return (x >>> 0) / 4294967295;
      }

      const filteredItems = computed(() => {
        const q = query.value.toLowerCase();
        let list = items.filter((item) => {
          if (activeFilter.value === '4k' && !item.is4k) return false;
          if (activeFilter.value === 'uw' && !item.isUltrawide) return false;
          if (activeFilter.value === 'std' && (item.is4k || item.isUltrawide)) return false;
          if (!q) return true;
          const hay = `#${item.id} ${pad(item.id)} ${item.name} ${item.w}x${item.h} ${item.w} ${item.h} ${item.ratioLabel} ${item.badge}`.toLowerCase();
          return hay.includes(q);
        });

        list = list.slice();
        if (sortBy.value === 'desc') {
          list.sort((a, b) => b.id - a.id);
        } else if (sortBy.value === 'res') {
          list.sort((a, b) => (b.w * b.h) - (a.w * a.h));
        } else if (sortBy.value === 'size') {
          list.sort((a, b) => b.size - a.size);
        } else if (sortBy.value === 'shuffle') {
          const s = shuffleSeed.value;
          list.sort((a, b) => seededScore(a.id, s) - seededScore(b.id, s));
        } else {
          list.sort((a, b) => a.id - b.id);
        }
        return list;
      });

      const heroItem = computed(() => {
        if (query.value || activeFilter.value !== 'all' || sortBy.value !== 'asc') return null;
        return items.find((i) => i.id === 8) || items[0] || null;
      });

      const gridItems = computed(() => {
        if (!heroItem.value) return filteredItems.value;
        return filteredItems.value.filter((i) => i.id !== heroItem.value.id);
      });

      const activeFilterLabel = computed(() => {
        const hit = filters.value.find((f) => f.key === activeFilter.value);
        return hit ? hit.label : '全部';
      });

      const activeItem = computed(() =>
        activeIndex.value >= 0 && activeIndex.value < filteredItems.value.length
          ? filteredItems.value[activeIndex.value]
          : null
      );

      function pad(n) {
        return String(n).padStart(2, '0');
      }

      function formatSize(bytes) {
        if (bytes >= 1024 * 1024) return (bytes / 1024 / 1024).toFixed(2) + ' MB';
        return (bytes / 1024).toFixed(0) + ' KB';
      }

      function markLoaded(id) {
        loadedIds[id] = true;
      }

      function onThumbError(item) {
        if (!fallbackSrcs[item.id]) {
          fallbackSrcs[item.id] = item.src;
        }
      }

      function onHeroError() {
        if (heroSrc.value !== './imgs/8.jpg') {
          heroSrc.value = './imgs/8.jpg';
        }
      }

      function setView(mode) {
        viewMode.value = mode;
        writeStore('gallery-view', mode);
      }

      function onSystemThemeChange(e) {
        systemPrefersDark.value = e.matches;
      }

      watch(theme, () => {
        document.documentElement.setAttribute('data-theme', theme.value);
      }, { immediate: true });

      function cycleThemeMode() {
        const order = ['auto', 'light', 'dark'];
        const next = order[(order.indexOf(themeMode.value) + 1) % order.length];
        themeMode.value = next;
        writeStore('gallery-material-mode', next);
        showToast(next === 'auto' ? '跟随系统' : (next === 'light' ? '浅色' : '深色'));
      }

      function toggleSearch() {
        searchOpen.value = !searchOpen.value;
        if (searchOpen.value) {
          nextTick(() => { if (searchEl.value) searchEl.value.focus(); });
        }
      }

      function openItem(item) {
        const idx = filteredItems.value.findIndex((i) => i.id === item.id);
        if (idx >= 0) openLightbox(idx);
      }

      function reshuffle() {
        shuffleSeed.value += 1;
      }

      function resetFilters() {
        query.value = '';
        activeFilter.value = 'all';
        sortBy.value = 'asc';
      }

      function showToast(msg) {
        toast.value = msg;
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(() => { toast.value = ''; }, 1900);
      }

      function absoluteUrl(item) {
        if (location.protocol === 'http:' || location.protocol === 'https:') {
          return new URL(item.src, location.href).href;
        }
        return CANONICAL_BASE + 'imgs/' + item.name;
      }

      function legacyCopy(text) {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (_) {}
        document.body.removeChild(ta);
      }

      function copyUrl(item) {
        var url = absoluteUrl(item);
        if (navigator.clipboard && window.isSecureContext && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(
            function () { showToast('已复制'); },
            function () {
              try { legacyCopy(url); showToast('已复制'); } catch (_) { showToast('复制失败'); }
            }
          );
          return;
        }
        try {
          legacyCopy(url);
          showToast('已复制');
        } catch (_) {
          showToast('复制失败');
        }
      }

      function preloadThumb(item) {
        if (!item) return;
        const img = new Image();
        img.decoding = 'async';
        img.src = item.thumb;
      }

      function loadOriginal(item) {
        origReady.value = false;
        if (origLoader) {
          origLoader.onload = null;
          origLoader.onerror = null;
          origLoader = null;
        }
        if (!item) return;
        const targetId = item.id;
        const img = new Image();
        origLoader = img;
        img.decoding = 'async';
        img.onload = () => {
          const finish = () => {
            if (activeItem.value && activeItem.value.id === targetId) {
              origReady.value = true;
            }
          };
          if (typeof img.decode === 'function') {
            img.decode().then(finish, finish);
          } else {
            finish();
          }
        };
        img.onerror = () => {
          if (activeItem.value && activeItem.value.id === targetId) {
            showToast('原图加载失败，可尝试新标签页查看');
          }
        };
        img.src = item.src;
      }

      function showScaleHud() {
        scaleHudVisible.value = true;
        if (scaleHudTimer) clearTimeout(scaleHudTimer);
        scaleHudTimer = setTimeout(() => { scaleHudVisible.value = false; }, 900);
      }

      // Arco 阶梯缩放算法（按钮 / 键盘）
      function findClosestScaleIndex(cur) {
        let closest = SCALE_STEPS.length - 1;
        for (let i = 0; i < SCALE_STEPS.length; i++) {
          const val = SCALE_STEPS[i];
          if (cur === val) return i;
          if (cur < val) {
            const prev = SCALE_STEPS[i - 1];
            closest = prev === undefined || Math.abs(prev - cur) <= Math.abs(val - cur) ? i - 1 : i;
            break;
          }
        }
        return Math.max(0, closest);
      }

      function getNextScale(cur, dir) {
        let idx = SCALE_STEPS.indexOf(cur);
        if (idx === -1) idx = findClosestScaleIndex(cur);
        if (dir === 'in') return idx >= SCALE_STEPS.length - 1 ? cur : SCALE_STEPS[idx + 1];
        return idx <= 0 ? cur : SCALE_STEPS[idx - 1];
      }

      // Arco 拖拽边界自动回弹（基于真实布局尺寸纯数学计算，无视过渡动画且兼容 90°/270° 旋转）
      function fixTranslateBounds() {
        const wrapper = stageEl.value;
        const img = lbImgEl.value;
        if (!wrapper || !img) return;
        const wRect = wrapper.getBoundingClientRect();
        const rawW = img.offsetWidth;
        const rawH = img.offsetHeight;
        if (!rawW || !rawH) return;
        const normRot = ((rotation.value % 360) + 360) % 360;
        const isQuarter = normRot === 90 || normRot === 270;
        const dispW = (isQuarter ? rawH : rawW) * scale.value;
        const dispH = (isQuarter ? rawW : rawH) * scale.value;
        const maxX = Math.max(0, (dispW - wRect.width) / 2);
        const maxY = Math.max(0, (dispH - wRect.height) / 2);
        tx.value = Math.round(Math.max(-maxX, Math.min(maxX, tx.value)));
        ty.value = Math.round(Math.max(-maxY, Math.min(maxY, ty.value)));
      }

      function resetTransform() {
        scale.value = 1;
        tx.value = 0;
        ty.value = 0;
        rotation.value = 0;
        flipX.value = false;
      }

      function applyScale(next) {
        scale.value = next;
        showScaleHud();
        if (next <= 1) {
          tx.value = 0;
          ty.value = 0;
        } else {
          nextTick(() => fixTranslateBounds());
        }
      }

      function zoomStep(dir) {
        applyScale(getNextScale(scale.value, dir));
      }

      function toggleZoom100() {
        if (scale.value === 1) {
          applyScale(2);
        } else {
          scale.value = 1;
          tx.value = 0;
          ty.value = 0;
          showScaleHud();
        }
      }

      function rotate(deg) {
        rotation.value += deg;
        nextTick(() => fixTranslateBounds());
      }

      // Arco 滚轮乘法倍率缩放（×1.1 / ÷1.1）
      function onWheelZoom(e) {
        const factor = e.deltaY < 0 ? 1.1 : 1 / 1.1;
        const next = Math.min(MAX_SCALE, Math.max(MIN_SCALE, Number((scale.value * factor).toFixed(3))));
        applyScale(next);
      }

      function onPointerDown(e) {
        if (e.pointerType === 'touch' || scale.value <= 1 || e.button !== 0) return;
        dragging.value = true;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        dragBaseX = tx.value;
        dragBaseY = ty.value;
        if (e.currentTarget && e.currentTarget.setPointerCapture) {
          try { e.currentTarget.setPointerCapture(e.pointerId); } catch (_) {}
        }
      }

      function onPointerMove(e) {
        if (!dragging.value) return;
        tx.value = dragBaseX + (e.clientX - dragStartX);
        ty.value = dragBaseY + (e.clientY - dragStartY);
      }

      function onPointerUp() {
        if (!dragging.value) return;
        dragging.value = false;
        fixTranslateBounds();
      }

      function getTouchDistance(t1, t2) {
        var dx = t2.clientX - t1.clientX;
        var dy = t2.clientY - t1.clientY;
        return Math.sqrt(dx * dx + dy * dy);
      }

      function onTouchStart(e) {
        if (!e.touches) return;
        if (e.touches.length === 2) {
          swipeActive = false;
          dragging.value = true;
          pinchStartDist = getTouchDistance(e.touches[0], e.touches[1]);
          pinchStartScale = scale.value;
        } else if (e.touches.length === 1) {
          if (scale.value > 1) {
            swipeActive = false;
            dragging.value = true;
            dragStartX = e.touches[0].clientX;
            dragStartY = e.touches[0].clientY;
            dragBaseX = tx.value;
            dragBaseY = ty.value;
          } else {
            swipeActive = true;
            swipeStartX = e.touches[0].clientX;
            swipeStartY = e.touches[0].clientY;
          }
        }
      }

      function onTouchMove(e) {
        if (!e.touches) return;
        if (e.touches.length === 2 && pinchStartDist > 0) {
          if (e.cancelable) e.preventDefault();
          var dist = getTouchDistance(e.touches[0], e.touches[1]);
          var next = Math.min(MAX_SCALE, Math.max(MIN_SCALE, Number((pinchStartScale * (dist / pinchStartDist)).toFixed(3))));
          scale.value = next;
          showScaleHud();
        } else if (e.touches.length === 1 && dragging.value && scale.value > 1) {
          if (e.cancelable) e.preventDefault();
          tx.value = dragBaseX + (e.touches[0].clientX - dragStartX);
          ty.value = dragBaseY + (e.touches[0].clientY - dragStartY);
        }
      }

      function onTouchEnd(e) {
        if (pinchStartDist > 0 && (!e.touches || e.touches.length < 2)) {
          pinchStartDist = 0;
          dragging.value = false;
          if (scale.value <= 1) {
            tx.value = 0;
            ty.value = 0;
          } else {
            fixTranslateBounds();
          }
          return;
        }
        if (dragging.value) {
          dragging.value = false;
          fixTranslateBounds();
        }
        if (swipeActive && e.changedTouches && e.changedTouches.length === 1) {
          var dx = e.changedTouches[0].clientX - swipeStartX;
          var dy = e.changedTouches[0].clientY - swipeStartY;
          swipeActive = false;
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) {
            step(dx < 0 ? 1 : -1);
          }
        }
      }

      function stopSlideshow() {
        playing.value = false;
        if (slideTimer) {
          clearInterval(slideTimer);
          slideTimer = null;
        }
      }

      function toggleSlideshow() {
        if (playing.value) {
          stopSlideshow();
        } else {
          playing.value = true;
          slideTimer = setInterval(() => step(1), 3500);
        }
      }

      function toggleFullscreen() {
        var fsEl = document.fullscreenElement || document.webkitFullscreenElement;
        if (fsEl) {
          if (document.exitFullscreen) document.exitFullscreen().catch(function () {});
          else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
        } else if (lightboxEl.value) {
          if (lightboxEl.value.requestFullscreen) lightboxEl.value.requestFullscreen().catch(function () {});
          else if (lightboxEl.value.webkitRequestFullscreen) lightboxEl.value.webkitRequestFullscreen();
        }
      }

      function onFullscreenChange() {
        isFullscreen.value = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
      }

      function openLightbox(idx) {
        activeIndex.value = idx;
        resetTransform();
        stopSlideshow();
        document.body.style.overflow = 'hidden';
      }

      function closeLightbox() {
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        }
        activeIndex.value = -1;
        scaleHudVisible.value = false;
        if (scaleHudTimer) {
          clearTimeout(scaleHudTimer);
          scaleHudTimer = null;
        }
        resetTransform();
        stopSlideshow();
        origReady.value = false;
        document.body.style.overflow = '';
        if (origLoader) {
          origLoader.onload = null;
          origLoader = null;
        }
      }

      function step(delta) {
        const len = filteredItems.value.length;
        if (!len) return;
        activeIndex.value = (activeIndex.value + delta + len) % len;
        resetTransform();
      }

      watch(activeItem, (item) => {
        if (!item) return;
        loadOriginal(item);
        const list = filteredItems.value;
        const i = activeIndex.value;
        if (list.length > 1) {
          preloadThumb(list[(i + 1) % list.length]);
          preloadThumb(list[(i - 1 + list.length) % list.length]);
        }
      });

      watch(filteredItems, () => {
        if (activeIndex.value >= 0 && activeIndex.value >= filteredItems.value.length) {
          closeLightbox();
        }
      });

      function onKeydown(e) {
        if (!activeItem.value) {
          if (e.key === '/' && document.activeElement !== searchEl.value) {
            e.preventDefault();
            if (!searchOpen.value) searchOpen.value = true;
            nextTick(() => { if (searchEl.value) searchEl.value.focus(); });
          }
          return;
        }
        if (e.key === 'Escape') {
          if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
          else closeLightbox();
        } else if (e.key === 'ArrowRight') {
          step(1);
        } else if (e.key === 'ArrowLeft') {
          step(-1);
        } else if (e.key === '+' || e.key === '=') {
          zoomStep('in');
        } else if (e.key === '-' || e.key === '_') {
          zoomStep('out');
        } else if (e.key === '0') {
          resetTransform();
        } else if (e.key === 'r' || e.key === 'R') {
          rotate(90);
        } else if (e.key === 'f' || e.key === 'F') {
          toggleFullscreen();
        } else if (e.key === ' ') {
          e.preventDefault();
          toggleSlideshow();
        } else if (e.key === 'c' || e.key === 'C') {
          copyUrl(activeItem.value);
        }
      }

      onMounted(() => {
        document.documentElement.classList.add('app-ready');
        window.addEventListener('keydown', onKeydown);
        document.addEventListener('fullscreenchange', onFullscreenChange);
        document.addEventListener('webkitfullscreenchange', onFullscreenChange);
        if (mediaQuery) {
          if (mediaQuery.addEventListener) mediaQuery.addEventListener('change', onSystemThemeChange);
          else if (mediaQuery.addListener) mediaQuery.addListener(onSystemThemeChange);
        }
      });

      onUnmounted(() => {
        window.removeEventListener('keydown', onKeydown);
        document.removeEventListener('fullscreenchange', onFullscreenChange);
        document.removeEventListener('webkitfullscreenchange', onFullscreenChange);
        stopSlideshow();
        if (mediaQuery) {
          if (mediaQuery.removeEventListener) mediaQuery.removeEventListener('change', onSystemThemeChange);
          else if (mediaQuery.removeListener) mediaQuery.removeListener(onSystemThemeChange);
        }
        document.body.style.overflow = '';
      });

      return {
        items,
        query,
        searchOpen,
        activeFilter,
        activeFilterLabel,
        sortBy,
        viewMode,
        theme,
        themeMode,
        themeLabel,
        themeTooltip,
        searchEl,
        lightboxEl,
        stageEl,
        lbImgEl,
        loadedIds,
        fallbackSrcs,
        heroSrc,
        heroLoaded,
        canFullscreen,
        activeIndex,
        activeItem,
        heroItem,
        gridItems,
        scale,
        flipX,
        dragging,
        playing,
        isFullscreen,
        scaleHudVisible,
        isTransformed,
        imgTransformStyle,
        origReady,
        toast,
        filters,
        filteredItems,
        pad,
        formatSize,
        markLoaded,
        onThumbError,
        onHeroError,
        setView,
        cycleThemeMode,
        toggleSearch,
        reshuffle,
        resetFilters,
        copyUrl,
        openItem,
        openLightbox,
        closeLightbox,
        step,
        zoomStep,
        toggleZoom100,
        rotate,
        resetTransform,
        onWheelZoom,
        onPointerDown,
        onPointerMove,
        onPointerUp,
        onTouchStart,
        onTouchMove,
        onTouchEnd,
        toggleSlideshow,
        toggleFullscreen,
      };
    },
  }).mount('#app');
})();
