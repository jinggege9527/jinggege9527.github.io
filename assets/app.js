(function () {
  'use strict';

  const RAW_ITEMS = [{"id":1,"name":"1.jpg","src":"./imgs/1.jpg","thumb":"./thumbs/1.webp","w":2880,"h":1800,"tw":640,"th":400,"size":868924,"thumbSize":26504,"fmt":"JPEG","color":"#545062","ratioLabel":"16:10","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":2,"name":"2.jpg","src":"./imgs/2.jpg","thumb":"./thumbs/2.webp","w":2560,"h":1080,"tw":640,"th":270,"size":1518448,"thumbSize":34300,"fmt":"JPEG","color":"#61745c","ratioLabel":"21:9","badge":"21:9","badgeClass":"tier-uw","is4k":false,"isUltrawide":true},{"id":3,"name":"3.jpg","src":"./imgs/3.jpg","thumb":"./thumbs/3.webp","w":1920,"h":1200,"tw":640,"th":400,"size":634600,"thumbSize":46534,"fmt":"JPEG","color":"#5090be","ratioLabel":"16:10","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":4,"name":"4.jpg","src":"./imgs/4.jpg","thumb":"./thumbs/4.webp","w":2092,"h":1081,"tw":640,"th":331,"size":1500608,"thumbSize":32470,"fmt":"JPEG","color":"#62594e","ratioLabel":"2:1","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":5,"name":"5.jpg","src":"./imgs/5.jpg","thumb":"./thumbs/5.webp","w":1920,"h":1200,"tw":640,"th":400,"size":1721931,"thumbSize":29848,"fmt":"JPEG","color":"#8e6d62","ratioLabel":"16:10","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":6,"name":"6.jpg","src":"./imgs/6.jpg","thumb":"./thumbs/6.webp","w":1800,"h":810,"tw":640,"th":288,"size":252544,"thumbSize":36986,"fmt":"JPEG","color":"#8e90a5","ratioLabel":"21:9","badge":"21:9","badgeClass":"tier-uw","is4k":false,"isUltrawide":true},{"id":7,"name":"7.jpg","src":"./imgs/7.jpg","thumb":"./thumbs/7.webp","w":3840,"h":2160,"tw":640,"th":360,"size":508752,"thumbSize":17550,"fmt":"JPEG","color":"#244757","ratioLabel":"16:9","badge":"4K","badgeClass":"","is4k":true,"isUltrawide":false},{"id":8,"name":"8.jpg","src":"./imgs/8.jpg","thumb":"./thumbs/8.webp","w":7680,"h":4320,"tw":640,"th":360,"size":11720762,"thumbSize":49972,"fmt":"JPEG","color":"#a48771","ratioLabel":"16:9","badge":"8K","badgeClass":"tier-8k","is4k":true,"isUltrawide":false},{"id":9,"name":"9.jpg","src":"./imgs/9.jpg","thumb":"./thumbs/9.webp","w":3840,"h":2160,"tw":640,"th":360,"size":2446965,"thumbSize":50478,"fmt":"JPEG","color":"#4a5175","ratioLabel":"16:9","badge":"4K","badgeClass":"","is4k":true,"isUltrawide":false},{"id":10,"name":"10.jpg","src":"./imgs/10.jpg","thumb":"./thumbs/10.webp","w":4474,"h":2517,"tw":640,"th":360,"size":4747501,"thumbSize":8110,"fmt":"JPEG","color":"#444448","ratioLabel":"16:9","badge":"4K","badgeClass":"","is4k":true,"isUltrawide":false},{"id":11,"name":"11.jpg","src":"./imgs/11.jpg","thumb":"./thumbs/11.webp","w":3840,"h":2160,"tw":640,"th":360,"size":1154503,"thumbSize":17338,"fmt":"JPEG","color":"#a9a3a2","ratioLabel":"16:9","badge":"4K","badgeClass":"","is4k":true,"isUltrawide":false},{"id":12,"name":"12.jpg","src":"./imgs/12.jpg","thumb":"./thumbs/12.webp","w":2560,"h":1080,"tw":640,"th":270,"size":580131,"thumbSize":33564,"fmt":"JPEG","color":"#455f7b","ratioLabel":"21:9","badge":"21:9","badgeClass":"tier-uw","is4k":false,"isUltrawide":true},{"id":13,"name":"13.jpg","src":"./imgs/13.jpg","thumb":"./thumbs/13.webp","w":1920,"h":1080,"tw":640,"th":360,"size":639024,"thumbSize":43512,"fmt":"JPEG","color":"#4d4d31","ratioLabel":"16:9","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":14,"name":"14.jpg","src":"./imgs/14.jpg","thumb":"./thumbs/14.webp","w":1920,"h":1200,"tw":640,"th":400,"size":1731669,"thumbSize":35294,"fmt":"JPEG","color":"#37515b","ratioLabel":"16:10","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":15,"name":"15.jpg","src":"./imgs/15.jpg","thumb":"./thumbs/15.webp","w":1600,"h":1067,"tw":640,"th":427,"size":1459489,"thumbSize":58540,"fmt":"JPEG","color":"#e4b5b4","ratioLabel":"3:2","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":16,"name":"16.jpg","src":"./imgs/16.jpg","thumb":"./thumbs/16.webp","w":5120,"h":2880,"tw":640,"th":360,"size":1738594,"thumbSize":41634,"fmt":"JPEG","color":"#c1c3c6","ratioLabel":"16:9","badge":"5K","badgeClass":"tier-5k","is4k":true,"isUltrawide":false},{"id":17,"name":"17.jpg","src":"./imgs/17.jpg","thumb":"./thumbs/17.webp","w":3840,"h":2160,"tw":640,"th":360,"size":902178,"thumbSize":14944,"fmt":"JPEG","color":"#4c5b78","ratioLabel":"16:9","badge":"4K","badgeClass":"","is4k":true,"isUltrawide":false},{"id":18,"name":"18.jpg","src":"./imgs/18.jpg","thumb":"./thumbs/18.webp","w":2560,"h":1600,"tw":640,"th":400,"size":1301197,"thumbSize":53734,"fmt":"JPEG","color":"#8b7d88","ratioLabel":"16:10","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":19,"name":"19.jpg","src":"./imgs/19.jpg","thumb":"./thumbs/19.webp","w":1850,"h":850,"tw":640,"th":294,"size":1015159,"thumbSize":19664,"fmt":"JPEG","color":"#cabdba","ratioLabel":"21:9","badge":"21:9","badgeClass":"tier-uw","is4k":false,"isUltrawide":true},{"id":20,"name":"20.jpg","src":"./imgs/20.jpg","thumb":"./thumbs/20.webp","w":2560,"h":1080,"tw":640,"th":270,"size":927033,"thumbSize":32018,"fmt":"JPEG","color":"#1c3b65","ratioLabel":"21:9","badge":"21:9","badgeClass":"tier-uw","is4k":false,"isUltrawide":true},{"id":21,"name":"21.jpg","src":"./imgs/21.jpg","thumb":"./thumbs/21.webp","w":2400,"h":1560,"tw":640,"th":416,"size":2833773,"thumbSize":40074,"fmt":"JPEG","color":"#6d6b77","ratioLabel":"3:2","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":22,"name":"22.jpg","src":"./imgs/22.jpg","thumb":"./thumbs/22.webp","w":3689,"h":2193,"tw":640,"th":380,"size":2210448,"thumbSize":13604,"fmt":"JPEG","color":"#5d5a76","ratioLabel":"1.68:1","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":23,"name":"23.jpg","src":"./imgs/23.jpg","thumb":"./thumbs/23.webp","w":2400,"h":1560,"tw":640,"th":416,"size":2928501,"thumbSize":43036,"fmt":"JPEG","color":"#474d62","ratioLabel":"3:2","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":24,"name":"24.jpg","src":"./imgs/24.jpg","thumb":"./thumbs/24.webp","w":4000,"h":2566,"tw":640,"th":411,"size":5813383,"thumbSize":38914,"fmt":"JPEG","color":"#736963","ratioLabel":"16:10","badge":"4K","badgeClass":"","is4k":true,"isUltrawide":false},{"id":25,"name":"25.jpg","src":"./imgs/25.jpg","thumb":"./thumbs/25.webp","w":1920,"h":1175,"tw":640,"th":392,"size":1323891,"thumbSize":22946,"fmt":"JPEG","color":"#62535d","ratioLabel":"16:10","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":26,"name":"26.jpg","src":"./imgs/26.jpg","thumb":"./thumbs/26.webp","w":1920,"h":1038,"tw":640,"th":346,"size":147729,"thumbSize":17580,"fmt":"JPEG","color":"#626364","ratioLabel":"16:9","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":27,"name":"27.jpg","src":"./imgs/27.jpg","thumb":"./thumbs/27.webp","w":1920,"h":1038,"tw":640,"th":346,"size":99600,"thumbSize":10784,"fmt":"JPEG","color":"#837475","ratioLabel":"16:9","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":28,"name":"28.jpg","src":"./imgs/28.jpg","thumb":"./thumbs/28.webp","w":2400,"h":1317,"tw":640,"th":351,"size":1840714,"thumbSize":14572,"fmt":"JPEG","color":"#856f69","ratioLabel":"16:9","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":29,"name":"29.jpg","src":"./imgs/29.jpg","thumb":"./thumbs/29.webp","w":3615,"h":2549,"tw":640,"th":451,"size":8541320,"thumbSize":39418,"fmt":"JPEG","color":"#777471","ratioLabel":"1.42:1","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":30,"name":"30.jpg","src":"./imgs/30.jpg","thumb":"./thumbs/30.webp","w":2336,"h":1338,"tw":640,"th":367,"size":856153,"thumbSize":18672,"fmt":"JPEG","color":"#595d66","ratioLabel":"16:9","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":31,"name":"31.jpg","src":"./imgs/31.jpg","thumb":"./thumbs/31.webp","w":1777,"h":1095,"tw":640,"th":394,"size":484045,"thumbSize":33300,"fmt":"JPEG","color":"#3f4450","ratioLabel":"16:10","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":32,"name":"32.jpg","src":"./imgs/32.jpg","thumb":"./thumbs/32.webp","w":4096,"h":2556,"tw":640,"th":399,"size":1326487,"thumbSize":23462,"fmt":"JPEG","color":"#6f7077","ratioLabel":"16:10","badge":"4K","badgeClass":"","is4k":true,"isUltrawide":false}];
  const CANONICAL_BASE = 'https://jinggege9527.github.io/';
  const PSWP_URLS = [
    'https://cdn.jsdelivr.net/npm/photoswipe@5.4.4/dist/umd/photoswipe.umd.min.js',
    'https://unpkg.com/photoswipe@5.4.4/dist/umd/photoswipe.umd.min.js',
  ];

  let pswpPromise = null;
  function ensurePhotoSwipe() {
    if (window.PhotoSwipe) return Promise.resolve(window.PhotoSwipe);
    if (pswpPromise) return pswpPromise;
    pswpPromise = new Promise(function (resolve, reject) {
      function attempt(idx) {
        if (idx >= PSWP_URLS.length) {
          pswpPromise = null;
          reject(new Error('PhotoSwipe load failed'));
          return;
        }
        var s = document.createElement('script');
        s.src = PSWP_URLS[idx];
        s.async = true;
        s.onload = function () {
          if (window.PhotoSwipe) resolve(window.PhotoSwipe);
          else attempt(idx + 1);
        };
        s.onerror = function () { attempt(idx + 1); };
        document.body.appendChild(s);
      }
      attempt(0);
    });
    return pswpPromise;
  }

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
      const loadedIds = reactive({});
      const fallbackSrcs = reactive({});
      const heroSrc = ref('./thumbs/8-hero.webp');
      const heroLoaded = ref(false);
      const toast = ref('');
      let toastTimer = null;
      let activePswp = null;

      function readStore(key, fallback) {
        try { return localStorage.getItem(key) || fallback; } catch (_) { return fallback; }
      }
      function writeStore(key, val) {
        try { localStorage.setItem(key, val); } catch (_) {}
      }

      const filters = computed(() => [
        { key: 'all', label: '全部', count: items.length },
        { key: '4k', label: '4K+', count: items.filter((i) => i.is4k).length },
        { key: 'uw', label: '21:9', count: items.filter((i) => i.isUltrawide).length },
        { key: 'std', label: '宽屏', count: items.filter((i) => !i.is4k && !i.isUltrawide).length },
      ]);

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
        if (sortBy.value === 'desc') list.sort((a, b) => b.id - a.id);
        else if (sortBy.value === 'res') list.sort((a, b) => (b.w * b.h) - (a.w * a.h));
        else if (sortBy.value === 'size') list.sort((a, b) => b.size - a.size);
        else if (sortBy.value === 'shuffle') {
          const s = shuffleSeed.value;
          list.sort((a, b) => seededScore(a.id, s) - seededScore(b.id, s));
        } else list.sort((a, b) => a.id - b.id);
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

      function pad(n) { return String(n).padStart(2, '0'); }
      function formatSize(bytes) {
        if (bytes >= 1024 * 1024) return (bytes / 1024 / 1024).toFixed(2) + ' MB';
        return (bytes / 1024).toFixed(0) + ' KB';
      }
      function markLoaded(id) { loadedIds[id] = true; }
      function onThumbError(item) {
        if (!fallbackSrcs[item.id]) fallbackSrcs[item.id] = item.src;
      }
      function onHeroError() {
        if (heroSrc.value !== './imgs/8.jpg') heroSrc.value = './imgs/8.jpg';
      }
      function setView(mode) { viewMode.value = mode; writeStore('gallery-view', mode); }
      function reshuffle() { shuffleSeed.value += 1; }
      function resetFilters() { query.value = ''; activeFilter.value = 'all'; sortBy.value = 'asc'; }

      function onSystemThemeChange(e) { systemPrefersDark.value = e.matches; }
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
        if (searchOpen.value) nextTick(() => { if (searchEl.value) searchEl.value.focus(); });
      }

      function showToast(msg) {
        toast.value = msg;
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(() => { toast.value = ''; }, 1800);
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
        try { legacyCopy(url); showToast('已复制'); } catch (_) { showToast('复制失败'); }
      }

      // 构建 PhotoSwipe 5.4.4 原生画廊（60/120fps 双指焦点缩放 / 惯性拖拽 / 下拉关闭 / 缩略图无缝飞入）
      function openItem(item) {
        const list = filteredItems.value;
        const startIdx = list.findIndex((i) => i.id === item.id);
        if (startIdx < 0) return;

        ensurePhotoSwipe().then(function (PhotoSwipeCtor) {
          const dataSource = list.map((it) => {
            const isHero = heroItem.value && it.id === heroItem.value.id;
            const thumbEl = document.querySelector(`img[data-pswp-id="${it.id}"]`);
            return {
              src: it.src,
              msrc: isHero ? heroSrc.value : (fallbackSrcs[it.id] || it.thumb),
              width: it.w,
              height: it.h,
              alt: it.name,
              element: thumbEl || undefined,
              itemData: it,
            };
          });

          const pswp = new PhotoSwipeCtor({
            dataSource: dataSource,
            index: startIdx,
            bgOpacity: 1,
            showHideAnimationType: 'zoom',
            zoomAnimationDuration: 320,
            showAnimationDuration: 280,
            hideAnimationDuration: 240,
            wheelToZoom: true,
            pinchToClose: true,
            closeOnVerticalDrag: true,
            returnFocus: true,
            loop: true,
            paddingFn: () => ({ top: 68, bottom: 68, left: 20, right: 20 }),
            secondaryZoomLevel: 1.75,
            maxZoomLevel: 2.5,
            arrowPrevSVG: '<svg aria-hidden="true" class="pswp__icn" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>',
            arrowNextSVG: '<svg aria-hidden="true" class="pswp__icn" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
            closeSVG: '<svg aria-hidden="true" class="pswp__icn" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
            zoomSVG: '<svg aria-hidden="true" class="pswp__icn" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
            getThumbBoundsFn: function (index) {
              const target = dataSource[index];
              const el = target && target.element;
              if (!el) return { x: window.innerWidth / 2, y: window.innerHeight / 2, w: 0 };
              const rect = el.getBoundingClientRect();
              return { x: rect.left, y: rect.top, w: rect.width };
            },
          });

          pswp.on('uiRegister', function () {
            // 复制直链
            pswp.ui.registerElement({
              name: 'copy',
              order: 11,
              isButton: true,
              tagName: 'button',
              html: '复制',
              title: '复制直链 (C)',
              onClick: function () {
                const cur = pswp.currSlide && pswp.currSlide.data && pswp.currSlide.data.itemData;
                if (cur) copyUrl(cur);
              },
            });

            // 新标签页查看原图
            pswp.ui.registerElement({
              name: 'original',
              order: 12,
              isButton: true,
              tagName: 'a',
              html: '原图',
              title: '新标签页查看',
              onInit: function (el) {
                el.setAttribute('target', '_blank');
                el.setAttribute('rel', 'noopener');
                pswp.on('change', function () {
                  const cur = pswp.currSlide && pswp.currSlide.data && pswp.currSlide.data.itemData;
                  if (cur) el.href = cur.src;
                });
              },
            });

            // 下载原图
            pswp.ui.registerElement({
              name: 'download',
              order: 13,
              isButton: true,
              tagName: 'a',
              html: '下载',
              title: '下载原图',
              onInit: function (el) {
                pswp.on('change', function () {
                  const cur = pswp.currSlide && pswp.currSlide.data && pswp.currSlide.data.itemData;
                  if (cur) {
                    el.href = cur.src;
                    el.setAttribute('download', cur.name);
                  }
                });
              },
            });

            // 底部居中信息胶囊
            pswp.ui.registerElement({
              name: 'apple-caption',
              order: 9,
              isButton: false,
              appendTo: 'root',
              html: '',
              onInit: function (el) {
                pswp.on('change', function () {
                  const cur = pswp.currSlide && pswp.currSlide.data && pswp.currSlide.data.itemData;
                  if (!cur) return;
                  el.innerHTML = `<strong>${cur.name}</strong>${cur.w} × ${cur.h} · ${formatSize(cur.size)}`;
                });
              },
            });
          });

          pswp.on('destroy', function () {
            activePswp = null;
          });

          activePswp = pswp;
          pswp.init();
        }).catch(function () {
          // PhotoSwipe 两个 CDN 都失败时直接打开原图，绝不无响应
          window.open(item.src, '_blank', 'noopener');
        });
      }

      function onKeydown(e) {
        if (activePswp) {
          if (e.key === 'c' || e.key === 'C') {
            const cur = activePswp.currSlide && activePswp.currSlide.data && activePswp.currSlide.data.itemData;
            if (cur) copyUrl(cur);
          }
          return;
        }
        if (e.key === '/' && document.activeElement !== searchEl.value) {
          e.preventDefault();
          if (!searchOpen.value) searchOpen.value = true;
          nextTick(() => { if (searchEl.value) searchEl.value.focus(); });
        }
      }

      onMounted(() => {
        document.documentElement.classList.add('app-ready');
        window.addEventListener('keydown', onKeydown);
        if (mediaQuery) {
          if (mediaQuery.addEventListener) mediaQuery.addEventListener('change', onSystemThemeChange);
          else if (mediaQuery.addListener) mediaQuery.addListener(onSystemThemeChange);
        }
        // 空闲时预热 PhotoSwipe，点击零延迟
        if (window.requestIdleCallback) {
          window.requestIdleCallback(() => { ensurePhotoSwipe().catch(() => {}); }, { timeout: 2500 });
        } else {
          setTimeout(() => { ensurePhotoSwipe().catch(() => {}); }, 1200);
        }
      });

      onUnmounted(() => {
        window.removeEventListener('keydown', onKeydown);
        if (mediaQuery) {
          if (mediaQuery.removeEventListener) mediaQuery.removeEventListener('change', onSystemThemeChange);
          else if (mediaQuery.removeListener) mediaQuery.removeListener(onSystemThemeChange);
        }
        if (activePswp) {
          try { activePswp.destroy(); } catch (_) {}
          activePswp = null;
        }
      });

      return {
        items, query, searchOpen, activeFilter, activeFilterLabel,
        sortBy, viewMode, theme, themeMode, themeLabel, themeTooltip,
        searchEl, loadedIds, fallbackSrcs, heroSrc, heroLoaded, toast,
        filters, filteredItems, heroItem, gridItems,
        pad, formatSize, markLoaded, onThumbError, onHeroError,
        setView, cycleThemeMode, toggleSearch, reshuffle, resetFilters,
        copyUrl, openItem,
      };
    },
  }).mount('#app');
})();
