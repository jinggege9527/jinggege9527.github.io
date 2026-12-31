(function () {
  'use strict';

  const RAW_ITEMS = [{"id":1,"name":"1.jpg","src":"./imgs/1.jpg","thumb":"./thumbs/1.webp","w":2880,"h":1800,"tw":640,"th":400,"size":868924,"thumbSize":26504,"fmt":"JPEG","color":"#545062","ratioLabel":"16:10","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":2,"name":"2.jpg","src":"./imgs/2.jpg","thumb":"./thumbs/2.webp","w":2560,"h":1080,"tw":640,"th":270,"size":1518448,"thumbSize":34300,"fmt":"JPEG","color":"#61745c","ratioLabel":"21:9","badge":"21:9","badgeClass":"tier-uw","is4k":false,"isUltrawide":true},{"id":3,"name":"3.jpg","src":"./imgs/3.jpg","thumb":"./thumbs/3.webp","w":1920,"h":1200,"tw":640,"th":400,"size":634600,"thumbSize":46534,"fmt":"JPEG","color":"#5090be","ratioLabel":"16:10","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":4,"name":"4.jpg","src":"./imgs/4.jpg","thumb":"./thumbs/4.webp","w":2092,"h":1081,"tw":640,"th":331,"size":1500608,"thumbSize":32470,"fmt":"JPEG","color":"#62594e","ratioLabel":"2:1","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":5,"name":"5.jpg","src":"./imgs/5.jpg","thumb":"./thumbs/5.webp","w":1920,"h":1200,"tw":640,"th":400,"size":1721931,"thumbSize":29848,"fmt":"JPEG","color":"#8e6d62","ratioLabel":"16:10","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":6,"name":"6.jpg","src":"./imgs/6.jpg","thumb":"./thumbs/6.webp","w":1800,"h":810,"tw":640,"th":288,"size":252544,"thumbSize":36986,"fmt":"JPEG","color":"#8e90a5","ratioLabel":"21:9","badge":"21:9","badgeClass":"tier-uw","is4k":false,"isUltrawide":true},{"id":7,"name":"7.jpg","src":"./imgs/7.jpg","thumb":"./thumbs/7.webp","w":3840,"h":2160,"tw":640,"th":360,"size":508752,"thumbSize":17550,"fmt":"JPEG","color":"#244757","ratioLabel":"16:9","badge":"4K","badgeClass":"","is4k":true,"isUltrawide":false},{"id":8,"name":"8.jpg","src":"./imgs/8.jpg","thumb":"./thumbs/8.webp","w":7680,"h":4320,"tw":640,"th":360,"size":11720762,"thumbSize":49972,"fmt":"JPEG","color":"#a48771","ratioLabel":"16:9","badge":"8K","badgeClass":"tier-8k","is4k":true,"isUltrawide":false},{"id":9,"name":"9.jpg","src":"./imgs/9.jpg","thumb":"./thumbs/9.webp","w":3840,"h":2160,"tw":640,"th":360,"size":2446965,"thumbSize":50478,"fmt":"JPEG","color":"#4a5175","ratioLabel":"16:9","badge":"4K","badgeClass":"","is4k":true,"isUltrawide":false},{"id":10,"name":"10.jpg","src":"./imgs/10.jpg","thumb":"./thumbs/10.webp","w":4474,"h":2517,"tw":640,"th":360,"size":4747501,"thumbSize":8110,"fmt":"JPEG","color":"#444448","ratioLabel":"16:9","badge":"4K","badgeClass":"","is4k":true,"isUltrawide":false},{"id":11,"name":"11.jpg","src":"./imgs/11.jpg","thumb":"./thumbs/11.webp","w":3840,"h":2160,"tw":640,"th":360,"size":1154503,"thumbSize":17338,"fmt":"JPEG","color":"#a9a3a2","ratioLabel":"16:9","badge":"4K","badgeClass":"","is4k":true,"isUltrawide":false},{"id":12,"name":"12.jpg","src":"./imgs/12.jpg","thumb":"./thumbs/12.webp","w":2560,"h":1080,"tw":640,"th":270,"size":580131,"thumbSize":33564,"fmt":"JPEG","color":"#455f7b","ratioLabel":"21:9","badge":"21:9","badgeClass":"tier-uw","is4k":false,"isUltrawide":true},{"id":13,"name":"13.jpg","src":"./imgs/13.jpg","thumb":"./thumbs/13.webp","w":1920,"h":1080,"tw":640,"th":360,"size":639024,"thumbSize":43512,"fmt":"JPEG","color":"#4d4d31","ratioLabel":"16:9","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":14,"name":"14.jpg","src":"./imgs/14.jpg","thumb":"./thumbs/14.webp","w":1920,"h":1200,"tw":640,"th":400,"size":1731669,"thumbSize":35294,"fmt":"JPEG","color":"#37515b","ratioLabel":"16:10","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":15,"name":"15.jpg","src":"./imgs/15.jpg","thumb":"./thumbs/15.webp","w":1600,"h":1067,"tw":640,"th":427,"size":1459489,"thumbSize":58540,"fmt":"JPEG","color":"#e4b5b4","ratioLabel":"3:2","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":16,"name":"16.jpg","src":"./imgs/16.jpg","thumb":"./thumbs/16.webp","w":5120,"h":2880,"tw":640,"th":360,"size":1738594,"thumbSize":41634,"fmt":"JPEG","color":"#c1c3c6","ratioLabel":"16:9","badge":"5K","badgeClass":"tier-5k","is4k":true,"isUltrawide":false},{"id":17,"name":"17.jpg","src":"./imgs/17.jpg","thumb":"./thumbs/17.webp","w":3840,"h":2160,"tw":640,"th":360,"size":902178,"thumbSize":14944,"fmt":"JPEG","color":"#4c5b78","ratioLabel":"16:9","badge":"4K","badgeClass":"","is4k":true,"isUltrawide":false},{"id":18,"name":"18.jpg","src":"./imgs/18.jpg","thumb":"./thumbs/18.webp","w":2560,"h":1600,"tw":640,"th":400,"size":1301197,"thumbSize":53734,"fmt":"JPEG","color":"#8b7d88","ratioLabel":"16:10","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":19,"name":"19.jpg","src":"./imgs/19.jpg","thumb":"./thumbs/19.webp","w":1850,"h":850,"tw":640,"th":294,"size":1015159,"thumbSize":19664,"fmt":"JPEG","color":"#cabdba","ratioLabel":"21:9","badge":"21:9","badgeClass":"tier-uw","is4k":false,"isUltrawide":true},{"id":20,"name":"20.jpg","src":"./imgs/20.jpg","thumb":"./thumbs/20.webp","w":2560,"h":1080,"tw":640,"th":270,"size":927033,"thumbSize":32018,"fmt":"JPEG","color":"#1c3b65","ratioLabel":"21:9","badge":"21:9","badgeClass":"tier-uw","is4k":false,"isUltrawide":true},{"id":21,"name":"21.jpg","src":"./imgs/21.jpg","thumb":"./thumbs/21.webp","w":2400,"h":1560,"tw":640,"th":416,"size":2833773,"thumbSize":40074,"fmt":"JPEG","color":"#6d6b77","ratioLabel":"3:2","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":22,"name":"22.jpg","src":"./imgs/22.jpg","thumb":"./thumbs/22.webp","w":3689,"h":2193,"tw":640,"th":380,"size":2210448,"thumbSize":13604,"fmt":"JPEG","color":"#5d5a76","ratioLabel":"1.68:1","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":23,"name":"23.jpg","src":"./imgs/23.jpg","thumb":"./thumbs/23.webp","w":2400,"h":1560,"tw":640,"th":416,"size":2928501,"thumbSize":43036,"fmt":"JPEG","color":"#474d62","ratioLabel":"3:2","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":24,"name":"24.jpg","src":"./imgs/24.jpg","thumb":"./thumbs/24.webp","w":4000,"h":2566,"tw":640,"th":411,"size":5813383,"thumbSize":38914,"fmt":"JPEG","color":"#736963","ratioLabel":"16:10","badge":"4K","badgeClass":"","is4k":true,"isUltrawide":false},{"id":25,"name":"25.jpg","src":"./imgs/25.jpg","thumb":"./thumbs/25.webp","w":1920,"h":1175,"tw":640,"th":392,"size":1323891,"thumbSize":22946,"fmt":"JPEG","color":"#62535d","ratioLabel":"16:10","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":26,"name":"26.jpg","src":"./imgs/26.jpg","thumb":"./thumbs/26.webp","w":1920,"h":1038,"tw":640,"th":346,"size":147729,"thumbSize":17580,"fmt":"JPEG","color":"#626364","ratioLabel":"16:9","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":27,"name":"27.jpg","src":"./imgs/27.jpg","thumb":"./thumbs/27.webp","w":1920,"h":1038,"tw":640,"th":346,"size":99600,"thumbSize":10784,"fmt":"JPEG","color":"#837475","ratioLabel":"16:9","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":28,"name":"28.jpg","src":"./imgs/28.jpg","thumb":"./thumbs/28.webp","w":2400,"h":1317,"tw":640,"th":351,"size":1840714,"thumbSize":14572,"fmt":"JPEG","color":"#856f69","ratioLabel":"16:9","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":29,"name":"29.jpg","src":"./imgs/29.jpg","thumb":"./thumbs/29.webp","w":3615,"h":2549,"tw":640,"th":451,"size":8541320,"thumbSize":39418,"fmt":"JPEG","color":"#777471","ratioLabel":"1.42:1","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":30,"name":"30.jpg","src":"./imgs/30.jpg","thumb":"./thumbs/30.webp","w":2336,"h":1338,"tw":640,"th":367,"size":856153,"thumbSize":18672,"fmt":"JPEG","color":"#595d66","ratioLabel":"16:9","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":31,"name":"31.jpg","src":"./imgs/31.jpg","thumb":"./thumbs/31.webp","w":1777,"h":1095,"tw":640,"th":394,"size":484045,"thumbSize":33300,"fmt":"JPEG","color":"#3f4450","ratioLabel":"16:10","badge":"","badgeClass":"","is4k":false,"isUltrawide":false},{"id":32,"name":"32.jpg","src":"./imgs/32.jpg","thumb":"./thumbs/32.webp","w":4096,"h":2556,"tw":640,"th":399,"size":1326487,"thumbSize":23462,"fmt":"JPEG","color":"#6f7077","ratioLabel":"16:10","badge":"4K","badgeClass":"","is4k":true,"isUltrawide":false}];
  const CANONICAL_BASE = 'https://gallery.can-ary.com/';
  const PSWP_URLS = [
    'https://cdn.jsdelivr.net/npm/photoswipe@5.4.4/dist/umd/photoswipe.umd.min.js',
    'https://unpkg.com/photoswipe@5.4.4/dist/umd/photoswipe.umd.min.js',
  ];
  const BING_PAGE_SIZE = 24;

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

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function buildBingHeroUrl(item) {
    if (!item) return '';
    if (item.u && item.u.indexOf('bing.com/th?id=') !== -1) {
      return item.u.split('&')[0] + '&pid=hp&w=1600&h=900&rs=1&c=4';
    }
    return item.u || item.s || '';
  }

  function parseBingMeta(item) {
    const raw = (item && item.c ? String(item.c) : '').trim();
    if (!raw) return { loc: '', credit: '' };
    const m = raw.match(/^(.+?)\s*[\(（]\s*([^\)）]+?)\s*[\)）]\s*$/);
    if (m) {
      return { loc: m[1].trim(), credit: m[2].trim() };
    }
    return { loc: raw, credit: '' };
  }

  function buildBingDownloadOptions(item) {
    const src = (item && (item.u || item.s)) || '';
    const date = (item && item.d) || 'wallpaper';
    if (src.indexOf('bing.com/th?id=') !== -1) {
      const base = src.split('&')[0];
      const opts = [];
      if (item.uhd) {
        opts.push({ label: '4K UHD', tag: '原图', url: base, name: `bing-${date}-4k.jpg` });
      }
      opts.push(
        { label: '1920 × 1200', tag: '16:10', url: `${base}&pid=hp&w=1920&h=1200&rs=1&c=4`, name: `bing-${date}-1920x1200.jpg` },
        { label: '1920 × 1080', tag: '16:9', url: `${base}&pid=hp&w=1920&h=1080&rs=1&c=4`, name: `bing-${date}-1920x1080.jpg` },
        { label: '1366 × 768', tag: '笔记本', url: `${base}&pid=hp&w=1366&h=768&rs=1&c=4`, name: `bing-${date}-1366x768.jpg` },
        { label: '1080 × 1920', tag: '手机竖屏', url: `${base}&pid=hp&w=1080&h=1920&rs=1&c=4`, name: `bing-${date}-1080x1920.jpg` }
      );
      return opts;
    }
    return [{ label: '下载原图', tag: '1080p', url: src, name: `bing-${date}.jpg` }];
  }

  const { createApp, ref, reactive, computed, watch, nextTick, onMounted, onUnmounted } = Vue;

  // 全局互斥状态：同一时刻只允许展开一个自定义下拉菜单
  const activeSelectId = ref('');
  let selectUidCounter = 0;

  const LiquidSelect = {
    name: 'LiquidSelect',
    props: {
      modelValue: { type: [String, Number], required: true },
      options: { type: Array, default: () => [] },
      ariaLabel: { type: String, default: '' },
    },
    emits: ['update:modelValue'],
    setup(props, { emit }) {
      const uid = 'lg-sel-' + (++selectUidCounter);
      const rootEl = ref(null);
      const triggerEl = ref(null);
      const focusIdx = ref(-1);

      const isOpen = computed(() => activeSelectId.value === uid);
      const currentOption = computed(() =>
        props.options.find((o) => o.value === props.modelValue) || props.options[0] || { label: '' }
      );

      function open() {
        activeSelectId.value = uid;
        const cur = props.options.findIndex((o) => o.value === props.modelValue);
        focusIdx.value = cur >= 0 ? cur : 0;
        nextTick(() => {
          const el = rootEl.value && rootEl.value.querySelector('.lg-select-opt.is-selected');
          if (el && el.scrollIntoView) {
            try { el.scrollIntoView({ block: 'nearest' }); } catch (_) {}
          }
        });
      }
      function close(returnFocus) {
        if (activeSelectId.value === uid) activeSelectId.value = '';
        focusIdx.value = -1;
        if (returnFocus && triggerEl.value) triggerEl.value.focus();
      }
      function toggle() {
        if (isOpen.value) close(false);
        else open();
      }
      function choose(opt) {
        emit('update:modelValue', opt.value);
        close(true);
      }

      function onDocPointerDown(e) {
        if (!isOpen.value) return;
        if (rootEl.value && !rootEl.value.contains(e.target)) close(false);
      }

      function onTriggerKeydown(e) {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          if (!isOpen.value) {
            open();
            return;
          }
          const len = props.options.length;
          if (!len) return;
          const step = e.key === 'ArrowDown' ? 1 : -1;
          focusIdx.value = (focusIdx.value + step + len) % len;
        } else if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (!isOpen.value) open();
          else if (focusIdx.value >= 0 && props.options[focusIdx.value]) {
            choose(props.options[focusIdx.value]);
          }
        } else if (e.key === 'Escape' && isOpen.value) {
          e.preventDefault();
          e.stopPropagation();
          close(true);
        } else if (e.key === 'Tab' && isOpen.value) {
          close(false);
        }
      }

      onMounted(() => {
        document.addEventListener('pointerdown', onDocPointerDown, true);
      });
      onUnmounted(() => {
        document.removeEventListener('pointerdown', onDocPointerDown, true);
        if (activeSelectId.value === uid) activeSelectId.value = '';
      });

      return { rootEl, triggerEl, isOpen, currentOption, focusIdx, toggle, choose, onTriggerKeydown };
    },
    template: `
      <div ref="rootEl" class="lg-select" :class="{ 'is-open': isOpen }">
        <button
          ref="triggerEl"
          type="button"
          class="lg-select-trigger"
          role="combobox"
          :aria-expanded="isOpen ? 'true' : 'false'"
          aria-haspopup="listbox"
          :aria-label="ariaLabel"
          @click="toggle"
          @keydown="onTriggerKeydown"
        >
          <span>{{ currentOption.label }}</span>
          <svg class="lg-select-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </button>
        <div class="lg-select-menu" role="listbox" :aria-label="ariaLabel">
          <button
            v-for="(opt, idx) in options"
            :key="opt.value"
            type="button"
            class="lg-select-opt"
            role="option"
            :aria-selected="opt.value === modelValue ? 'true' : 'false'"
            :class="{ 'is-selected': opt.value === modelValue, 'is-focus': idx === focusIdx }"
            @mouseenter="focusIdx = idx"
            @click="choose(opt)"
          >
            <span class="lg-select-opt-left">
              <span>{{ opt.label }}</span>
              <span v-if="opt.meta !== undefined && opt.meta !== ''" class="lg-select-opt-meta">{{ opt.meta }}</span>
            </span>
            <svg class="lg-select-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
          </button>
        </div>
      </div>
    `,
  };

  const app = createApp({
    components: { LiquidSelect },
    setup() {
      // 频道状态（支持 URL ?tab=bing&year=2026 初始化）
      const initParams = new URLSearchParams(window.location.search);
      const activeTab = ref(initParams.get('tab') === 'bing' ? 'bing' : 'local');
      const tabSliding = ref(false);
      let tabSlideTimer = null;
      const initYearParam = parseInt(initParams.get('year') || '', 10);

      // 主题状态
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

      // 共用搜索 / 提示 / 预览引用
      const query = ref('');
      const searchOpen = ref(false);
      const searchEl = ref(null);
      const toast = ref('');
      let toastTimer = null;
      let activePswp = null;
      let activePswpCopy = null;

      // ===== 频道一：私人收藏 =====
      const items = RAW_ITEMS;
      const activeFilter = ref('all');
      const sortBy = ref('asc');
      const shuffleSeed = ref(1);
      const viewMode = ref(readStore('gallery-view', 'grid'));
      const viewSliding = ref(false);
      let viewSlideTimer = null;
      const loadedIds = reactive({});
      const fallbackSrcs = reactive({});
      const heroSrc = ref('./thumbs/8-hero.webp');
      const heroLoaded = ref(false);

      // ===== 频道二：每日必应 =====
      const bingYears = ref([]);
      const bingTotal = ref(0);
      const bingYear = ref(Number.isFinite(initYearParam) && initYearParam >= 2016 ? initYearParam : 0);
      const bingItems = ref([]);
      const bingCache = {};
      const bingLoading = ref(false);
      const bingError = ref('');
      const bingSort = ref('desc');
      const bingShuffleSeed = ref(1);
      const bingLimit = ref(BING_PAGE_SIZE);
      const bingLoaded = reactive({});
      const bingThumbFallback = reactive({});
      const bingBroken = reactive({});
      const bingHeroLoaded = ref(false);
      const bingHeroFallbackStage = ref(0);
      const bingSentinel = ref(null);
      let bingObserver = null;
      let bingMetaLoaded = false;

      function readStore(key, fallback) {
        try { return localStorage.getItem(key) || fallback; } catch (_) { return fallback; }
      }
      function writeStore(key, val) {
        try { localStorage.setItem(key, val); } catch (_) {}
      }

      function syncUrl() {
        try {
          if (activeTab.value === 'bing') {
            const q = bingYear.value ? `?tab=bing&year=${bingYear.value}` : '?tab=bing';
            window.history.replaceState(null, '', q);
          } else {
            window.history.replaceState(null, '', window.location.pathname);
          }
        } catch (_) {}
      }

      function pad(n) { return String(n).padStart(2, '0'); }
      function formatSize(bytes) {
        if (bytes >= 1024 * 1024) return (bytes / 1024 / 1024).toFixed(2) + ' MB';
        return (bytes / 1024).toFixed(0) + ' KB';
      }
      function seededScore(seedKey, seed) {
        let x = Math.imul(seedKey ^ (seed * 2654435761), 1597334677);
        x ^= x >>> 15;
        return (x >>> 0) / 4294967295;
      }

      // ===== 私人收藏计算属性 =====
      const filters = computed(() => [
        { key: 'all', label: '全部', count: items.length },
        { key: '4k', label: '4K+', count: items.filter((i) => i.is4k).length },
        { key: 'uw', label: '21:9', count: items.filter((i) => i.isUltrawide).length },
        { key: 'std', label: '宽屏', count: items.filter((i) => !i.is4k && !i.isUltrawide).length },
      ]);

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

      // ===== 每日必应计算属性 =====
      const filteredBingItems = computed(() => {
        const q = query.value.toLowerCase();
        let list = bingItems.value.filter((item) => {
          if (!q) return true;
          const hay = `${item.d} ${item.t || ''} ${item.c || ''}`.toLowerCase();
          return hay.includes(q);
        });
        list = list.slice();
        if (bingSort.value === 'asc') {
          list.sort((a, b) => (a.d < b.d ? -1 : a.d > b.d ? 1 : 0));
        } else if (bingSort.value === 'shuffle') {
          const s = bingShuffleSeed.value;
          list.sort((a, b) => {
            const na = parseInt(a.d.replace(/-/g, ''), 10) || 0;
            const nb = parseInt(b.d.replace(/-/g, ''), 10) || 0;
            return seededScore(na, s) - seededScore(nb, s);
          });
        } else {
          list.sort((a, b) => (a.d > b.d ? -1 : a.d < b.d ? 1 : 0));
        }
        return list;
      });

      const bingHeroItem = computed(() => {
        if (query.value || bingSort.value !== 'desc') return null;
        return filteredBingItems.value[0] || null;
      });

      const bingHeroSrc = computed(() => {
        const item = bingHeroItem.value;
        if (!item) return '';
        if (bingHeroFallbackStage.value === 1) return item.f || item.u || item.s;
        if (bingHeroFallbackStage.value >= 2) return item.u || item.s;
        return buildBingHeroUrl(item);
      });

      const filteredBingGrid = computed(() => {
        if (!bingHeroItem.value) return filteredBingItems.value;
        return filteredBingItems.value.slice(1);
      });

      const visibleBingGrid = computed(() => filteredBingGrid.value.slice(0, bingLimit.value));
      const hasMoreBing = computed(() => visibleBingGrid.value.length < filteredBingGrid.value.length);

      // ===== 方法 =====
      function markLoaded(id) { loadedIds[id] = true; }
      function onThumbError(item) {
        if (!fallbackSrcs[item.id]) fallbackSrcs[item.id] = item.src;
      }
      function onHeroError() {
        if (heroSrc.value !== './imgs/8.jpg') heroSrc.value = './imgs/8.jpg';
      }
      function setView(mode) {
        if (viewMode.value === mode) return;
        viewSliding.value = true;
        if (viewSlideTimer) clearTimeout(viewSlideTimer);
        viewSlideTimer = setTimeout(() => { viewSliding.value = false; }, 420);
        viewMode.value = mode;
        writeStore('gallery-view', mode);
      }
      function reshuffle() { shuffleSeed.value += 1; }
      function reshuffleBing() { bingShuffleSeed.value += 1; bingLimit.value = BING_PAGE_SIZE; }
      function resetFilters() { query.value = ''; activeFilter.value = 'all'; sortBy.value = 'asc'; }
      function goHome() {
        activeTab.value = 'local';
        resetFilters();
        syncUrl();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      function switchTab(tab) {
        if (activeTab.value === tab) return;
        activeSelectId.value = '';
        tabSliding.value = true;
        if (tabSlideTimer) clearTimeout(tabSlideTimer);
        tabSlideTimer = setTimeout(() => { tabSliding.value = false; }, 420);
        activeTab.value = tab;
        query.value = '';
        syncUrl();
        window.scrollTo({ top: 0 });
        if (tab === 'bing') ensureBingReady();
      }

      function markBingLoaded(date) { bingLoaded[date] = true; }
      function onBingHeroError() {
        if (bingHeroFallbackStage.value < 2) {
          bingHeroFallbackStage.value += 1;
        } else {
          bingHeroLoaded.value = true;
        }
      }
      function onBingThumbError(item) {
        const cur = bingThumbFallback[item.d];
        if (!cur && item.f && item.f !== item.s) {
          bingThumbFallback[item.d] = item.f;
        } else if (cur !== item.u && item.u && item.u !== (cur || item.s)) {
          bingThumbFallback[item.d] = item.u;
        } else {
          bingBroken[item.d] = true;
        }
      }

      function loadMoreBing() {
        if (hasMoreBing.value) {
          bingLimit.value += BING_PAGE_SIZE;
        }
      }

      function setupBingObserver() {
        if (bingObserver) {
          bingObserver.disconnect();
          bingObserver = null;
        }
        if (!('IntersectionObserver' in window) || !bingSentinel.value) return;
        bingObserver = new IntersectionObserver((entries) => {
          if (entries.some((e) => e.isIntersecting) && hasMoreBing.value) {
            loadMoreBing();
          }
        }, { rootMargin: '420px 0px' });
        bingObserver.observe(bingSentinel.value);
      }

      async function loadBingMeta() {
        if (bingMetaLoaded) return;
        const resp = await fetch('./data/bing/years.json', { cache: 'no-cache' });
        if (!resp.ok) throw new Error('HTTP ' + resp.status);
        const meta = await resp.json();
        bingYears.value = meta.years || [];
        bingTotal.value = meta.total || 0;
        bingMetaLoaded = true;
        if (bingYears.value.length) {
          const valid = bingYears.value.some((y) => y.year === bingYear.value);
          if (!valid) bingYear.value = bingYears.value[0].year;
        }
      }

      async function loadBingYear(year, force) {
        if (!year) return;
        bingError.value = '';
        bingHeroLoaded.value = false;
        bingHeroFallbackStage.value = 0;
        bingLimit.value = BING_PAGE_SIZE;

        if (!force && bingCache[year]) {
          bingItems.value = bingCache[year];
          syncUrl();
          nextTick(setupBingObserver);
          return;
        }

        bingLoading.value = true;
        bingItems.value = [];
        try {
          const resp = await fetch(`./data/bing/${year}.json`, { cache: 'no-cache' });
          if (!resp.ok) throw new Error('HTTP ' + resp.status);
          const list = await resp.json();
          bingCache[year] = Array.isArray(list) ? list : [];
          bingItems.value = bingCache[year];
          syncUrl();
          nextTick(setupBingObserver);
        } catch (err) {
          bingError.value = '加载失败，请稍后重试';
        } finally {
          bingLoading.value = false;
        }
      }

      async function ensureBingReady() {
        bingLoading.value = true;
        bingError.value = '';
        try {
          await loadBingMeta();
          await loadBingYear(bingYear.value);
        } catch (err) {
          bingError.value = '加载失败，请稍后重试';
          bingLoading.value = false;
        }
      }

      watch(bingYear, (newY, oldY) => {
        if (activeTab.value === 'bing' && bingMetaLoaded && newY && newY !== oldY) {
          loadBingYear(newY);
        }
      });

      watch([bingSentinel, hasMoreBing, activeTab], () => {
        if (activeTab.value === 'bing') nextTick(setupBingObserver);
      });

      watch(query, () => {
        if (activeTab.value === 'bing') bingLimit.value = BING_PAGE_SIZE;
      });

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

      function copyText(text) {
        if (navigator.clipboard && window.isSecureContext && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(
            function () { showToast('已复制'); },
            function () {
              try { legacyCopy(text); showToast('已复制'); } catch (_) { showToast('复制失败'); }
            }
          );
          return;
        }
        try { legacyCopy(text); showToast('已复制'); } catch (_) { showToast('复制失败'); }
      }

      function copyUrl(item) { copyText(absoluteUrl(item)); }
      function copyBingUrl(item) { copyText(item.u || item.s); }
      function bingMeta(item) { return parseBingMeta(item); }

      let bingCaptionCollapsed = false;

      // 通用 PhotoSwipe 5.4.4 启动器（私人收藏 & 每日必应共享同一套顶级交互 + 弱网进度/扫光/重试）
      function launchPhotoSwipe(dataSource, startIdx, opts) {
        const onCopyCur = opts.onCopy;
        const captionHtmlFn = opts.captionHtml;
        const fallbackOpenUrl = opts.fallbackUrl;
        const isBing = !!opts.isBing;

        ensurePhotoSwipe().then(function (PhotoSwipeCtor) {
          let dlMenuEl = null;
          let loadPillEl = null;
          let loadPillMode = ''; // '' | 'loading' | 'error'
          let loadPillRefs = null;
          let auroraEl = null;
          let closeMenuDocHandler = null;
          let showDelayTimer = null;
          let isOpened = false;
          let onResizeHandler = null;

          // 当前预览会话内的状态缓存（关闭时统一释放 blob URL 和中断进行中的请求）
          const blobCache = {};
          const slideState = {}; // idx -> { status: 'idle'|'loading'|'loaded'|'error', loaded, total, pct, isThumbReady }
          const activeAborts = {}; // idx -> AbortController
          const thumbPreloaded = {};

          function clearShowTimer() {
            if (showDelayTimer) {
              clearTimeout(showDelayTimer);
              showDelayTimer = null;
            }
          }

          function fmtMB(bytes) {
            return (bytes / 1048576).toFixed(bytes >= 10485760 ? 1 : 1) + ' MB';
          }

          function isSameOriginUrl(url) {
            if (!url) return false;
            try {
              return new URL(url, location.href).origin === location.origin;
            } catch (_) {
              return false;
            }
          }

          function checkThumbReady(idx) {
            const target = dataSource[idx];
            if (!target) return false;
            if (target.element && target.element.complete && target.element.naturalWidth > 0) return true;
            if (target.msrc && thumbPreloaded[target.msrc]) return true;
            return false;
          }

          function preloadNeighborThumbs(centerIdx) {
            const total = dataSource.length;
            if (total <= 1) return;
            const offsets = [-2, -1, 1, 2];
            offsets.forEach((off) => {
              const i = (centerIdx + off + total) % total;
              const msrc = dataSource[i] && dataSource[i].msrc;
              if (!msrc || thumbPreloaded[msrc]) return;
              const img = new Image();
              if (isBing) img.referrerPolicy = 'no-referrer';
              img.onload = function () { thumbPreloaded[msrc] = true; };
              img.src = msrc;
            });
          }

          function positionAurora(idx) {
            if (!auroraEl) return;
            const target = dataSource[idx];
            const vpW = (pswp && pswp.viewportSize && pswp.viewportSize.x) || window.innerWidth;
            const vpH = (pswp && pswp.viewportSize && pswp.viewportSize.y) || window.innerHeight;
            const padTop = 68;
            const padBot = isBing ? 92 : 72;
            const padX = 16;
            const availW = Math.max(160, vpW - padX * 2);
            const availH = Math.max(160, vpH - padTop - padBot);
            const nw = (target && target.width) || 16;
            const nh = (target && target.height) || 9;
            // 与 PhotoSwipe fit 计算保持一致，不使用飞入动画途中的 getBoundingClientRect()
            const scale = Math.min(availW / nw, availH / nh, 1);
            const w = Math.max(120, Math.round(nw * scale));
            const h = Math.max(90, Math.round(nh * scale));
            const centerX = Math.round(vpW / 2);
            const centerY = Math.round(padTop + availH / 2);
            auroraEl.style.left = centerX + 'px';
            auroraEl.style.top = centerY + 'px';
            auroraEl.style.width = w + 'px';
            auroraEl.style.height = h + 'px';
            if (loadPillEl) {
              loadPillEl.style.left = centerX + 'px';
              loadPillEl.style.top = centerY + 'px';
            }
          }

          function renderLoadPill(forceImmediate) {
            if (!loadPillEl || !pswp) return;
            const idx = pswp.currIndex;
            const st = slideState[idx];
            const itemData = dataSource[idx] && dataSource[idx].itemData;

            if (!st || st.status === 'idle' || st.status === 'loaded') {
              clearShowTimer();
              loadPillEl.classList.remove('is-visible', 'is-error');
              if (auroraEl) auroraEl.classList.remove('is-visible', 'is-translucent', 'is-error');
              return;
            }

            // 飞入动画完成前不提前显示遮罩，彻底消除首次打开半空错位
            if (!isOpened) {
              return;
            }

            positionAurora(idx);

            if (st.status === 'error') {
              clearShowTimer();
              if (auroraEl) auroraEl.className = 'pswp__aurora is-error';
              loadPillEl.className = 'pswp__load-pill is-visible is-error';
              if (loadPillMode !== 'error') {
                loadPillMode = 'error';
                loadPillRefs = null;
                loadPillEl.innerHTML =
                  '<span class="pswp__load-row">原图加载失败</span>' +
                  '<button type="button" class="pswp__load-retry">重试</button>';
              }
              return;
            }

            // loading 状态：仅首次构建 DOM，后续只更新文字与进度条宽度，绝不重建旋转 SVG
            if (loadPillMode !== 'loading' || !loadPillRefs) {
              loadPillMode = 'loading';
              const ringSvg =
                '<svg class="pswp__load-ring is-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">' +
                '<circle cx="12" cy="12" r="9" stroke-opacity="0.22"/>' +
                '<path d="M21 12a9 9 0 0 0-9-9"/>' +
                '</svg>';
              loadPillEl.innerHTML =
                `<div class="pswp__load-row">${ringSvg}<span class="js-lp-label"></span></div>` +
                '<div class="pswp__load-sub js-lp-sub" style="display:none"></div>' +
                '<div class="pswp__load-bar js-lp-bar" style="display:none"><i class="js-lp-fill"></i></div>';
              loadPillRefs = {
                label: loadPillEl.querySelector('.js-lp-label'),
                sub: loadPillEl.querySelector('.js-lp-sub'),
                bar: loadPillEl.querySelector('.js-lp-bar'),
                fill: loadPillEl.querySelector('.js-lp-fill'),
              };
            }

            const hasThumb = checkThumbReady(idx);
            const hasPct = typeof st.pct === 'number' && st.pct >= 0;
            const pctInt = hasPct ? Math.min(99, Math.round(st.pct)) : 0;
            const label = isBing
              ? (itemData && itemData.uhd ? '正在加载 4K 原图' : '正在加载原图')
              : '正在加载原图';
            loadPillRefs.label.textContent = label + (hasPct ? ` ${pctInt}%` : '…');

            if (hasPct && st.total > 0) {
              loadPillRefs.sub.style.display = '';
              loadPillRefs.sub.textContent = `${fmtMB(st.loaded)} / ${fmtMB(st.total)}`;
            } else {
              loadPillRefs.sub.style.display = 'none';
            }

            if (hasPct) {
              loadPillRefs.bar.style.display = '';
              loadPillRefs.fill.style.width = `${pctInt}%`;
            } else {
              loadPillRefs.bar.style.display = 'none';
            }

            const showNow = () => {
              if (!loadPillEl || !pswp) return;
              const curSt = slideState[pswp.currIndex];
              if (!curSt || curSt.status !== 'loading') return;
              positionAurora(pswp.currIndex);
              if (auroraEl) {
                auroraEl.className = 'pswp__aurora is-visible' + (hasThumb ? ' is-translucent' : '');
              }
              loadPillEl.className = 'pswp__load-pill is-visible';
            };

            if (forceImmediate || !hasThumb || hasPct) {
              clearShowTimer();
              showNow();
            } else if (!loadPillEl.classList.contains('is-visible') && !showDelayTimer) {
              showDelayTimer = setTimeout(() => {
                showDelayTimer = null;
                showNow();
              }, 90);
            }
          }

          function closeDlMenu() {
            if (dlMenuEl) dlMenuEl.classList.remove('is-open');
          }

          function renderDlMenu(cur) {
            if (!dlMenuEl || !cur) return;
            const list = buildBingDownloadOptions(cur);
            dlMenuEl.innerHTML = list.map((o) =>
              `<a class="pswp__dl-item" href="${escapeHtml(o.url)}" download="${escapeHtml(o.name)}" target="_blank" rel="noopener" referrerpolicy="no-referrer">${escapeHtml(o.label)}<span>${escapeHtml(o.tag)}</span></a>`
            ).join('');
          }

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
            paddingFn: () => ({ top: 68, bottom: isBing ? 92 : 72, left: 16, right: 16 }),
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

          function loadSameOriginWithProgress(content) {
            const idx = content.index;
            const src = content.data.src;
            const expectedSize = (content.data.itemData && content.data.itemData.size) || 0;

            const img = document.createElement('img');
            img.className = 'pswp__img';
            img.alt = content.data.alt || '';
            content.element = img;

            if (blobCache[src]) {
              slideState[idx] = { status: 'loading', pct: 100, loaded: expectedSize, total: expectedSize };
              img.onload = function () {
                slideState[idx] = { status: 'loaded' };
                content.onLoaded();
                if (pswp.currIndex === idx) renderLoadPill(false);
              };
              img.onerror = function () {
                slideState[idx] = { status: 'error' };
                content.onError();
                if (pswp.currIndex === idx) renderLoadPill(true);
              };
              img.src = blobCache[src];
              return;
            }

            if (activeAborts[idx]) {
              try { activeAborts[idx].abort(); } catch (_) {}
            }
            const controller = new AbortController();
            activeAborts[idx] = controller;
            slideState[idx] = { status: 'loading', pct: 0, loaded: 0, total: expectedSize };
            if (pswp.currIndex === idx) renderLoadPill(false);

            fetch(src, { signal: controller.signal })
              .then(function (resp) {
                if (!resp.ok) throw new Error('HTTP ' + resp.status);
                const hdrLen = parseInt(resp.headers.get('Content-Length') || '0', 10);
                const total = hdrLen > 0 ? hdrLen : expectedSize;
                if (!resp.body || !resp.body.getReader) {
                  return resp.blob().then((blob) => ({ blob, total }));
                }
                const reader = resp.body.getReader();
                const chunks = [];
                let loaded = 0;
                function pump() {
                  return reader.read().then(function (res) {
                    if (res.done) {
                      return { blob: new Blob(chunks, { type: resp.headers.get('Content-Type') || 'image/jpeg' }), total };
                    }
                    chunks.push(res.value);
                    loaded += res.value.byteLength;
                    const pct = total > 0 ? (loaded / total) * 100 : null;
                    slideState[idx] = { status: 'loading', pct, loaded, total };
                    if (pswp.currIndex === idx) renderLoadPill(true);
                    return pump();
                  });
                }
                return pump();
              })
              .then(function (result) {
                delete activeAborts[idx];
                const blobUrl = URL.createObjectURL(result.blob);
                blobCache[src] = blobUrl;
                img.onload = function () {
                  slideState[idx] = { status: 'loaded' };
                  content.onLoaded();
                  if (pswp.currIndex === idx) renderLoadPill(false);
                };
                img.onerror = function () {
                  slideState[idx] = { status: 'error' };
                  content.onError();
                  if (pswp.currIndex === idx) renderLoadPill(true);
                };
                img.src = blobUrl;
              })
              .catch(function (err) {
                delete activeAborts[idx];
                if (err && err.name === 'AbortError') return;
                slideState[idx] = { status: 'error' };
                content.onError();
                if (pswp.currIndex === idx) renderLoadPill(true);
              });
          }

          function retryCurrentSlide() {
            const slide = pswp.currSlide;
            if (!slide || !slide.content) return;
            const idx = slide.index;
            slideState[idx] = { status: 'loading' };
            renderLoadPill(true);
            if (!isBing && isSameOriginUrl(slide.data.src) && window.fetch && window.AbortController) {
              const img = document.createElement('img');
              img.className = 'pswp__img';
              slide.content.element = img;
              loadSameOriginWithProgress(slide.content);
            } else {
              slide.content.load(false, true);
            }
          }

          pswp.on('uiRegister', function () {
            pswp.ui.registerElement({
              name: 'aurora',
              order: 8,
              isButton: false,
              appendTo: 'root',
              html: '',
              onInit: function (el) {
                auroraEl = el;
              },
            });

            pswp.ui.registerElement({
              name: 'load-pill',
              order: 10,
              isButton: false,
              appendTo: 'root',
              html: '',
              onInit: function (el) {
                loadPillEl = el;
                el.addEventListener('click', function (ev) {
                  if (ev.target && ev.target.closest && ev.target.closest('.pswp__load-retry')) {
                    ev.stopPropagation();
                    retryCurrentSlide();
                  }
                });
              },
            });

            pswp.ui.registerElement({
              name: 'copy',
              order: 11,
              isButton: true,
              tagName: 'button',
              html: '复制',
              title: '复制直链 (C)',
              onClick: function () {
                const cur = pswp.currSlide && pswp.currSlide.data && pswp.currSlide.data.itemData;
                if (cur) onCopyCur(cur);
              },
            });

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
                el.setAttribute('referrerpolicy', 'no-referrer');
                pswp.on('change', function () {
                  const slideData = pswp.currSlide && pswp.currSlide.data;
                  if (slideData && slideData.src) el.href = slideData.src;
                });
              },
            });

            if (isBing) {
              pswp.ui.registerElement({
                name: 'download',
                order: 13,
                isButton: true,
                tagName: 'button',
                html: '下载 ▾',
                title: '选择尺寸下载',
                onClick: function (e) {
                  e.stopPropagation();
                  if (!dlMenuEl) return;
                  const cur = pswp.currSlide && pswp.currSlide.data && pswp.currSlide.data.itemData;
                  if (dlMenuEl.classList.contains('is-open')) {
                    closeDlMenu();
                  } else {
                    renderDlMenu(cur);
                    dlMenuEl.classList.add('is-open');
                  }
                },
              });

              pswp.ui.registerElement({
                name: 'dl-menu',
                order: 14,
                isButton: false,
                appendTo: 'root',
                html: '',
                onInit: function (el) {
                  dlMenuEl = el;
                  el.addEventListener('click', function (ev) {
                    ev.stopPropagation();
                    if (ev.target && ev.target.closest && ev.target.closest('a')) {
                      setTimeout(closeDlMenu, 60);
                    }
                  });
                  pswp.on('change', function () {
                    closeDlMenu();
                  });
                  closeMenuDocHandler = function () { closeDlMenu(); };
                  document.addEventListener('click', closeMenuDocHandler);
                },
              });
            } else {
              pswp.ui.registerElement({
                name: 'download',
                order: 13,
                isButton: true,
                tagName: 'a',
                html: '下载',
                title: '下载原图',
                onInit: function (el) {
                  el.setAttribute('target', '_blank');
                  el.setAttribute('rel', 'noopener');
                  el.setAttribute('referrerpolicy', 'no-referrer');
                  pswp.on('change', function () {
                    const slideData = pswp.currSlide && pswp.currSlide.data;
                    if (slideData && slideData.src) {
                      el.href = slideData.src;
                      if (slideData.dlName) el.setAttribute('download', slideData.dlName);
                      else el.removeAttribute('download');
                    }
                  });
                },
              });
            }

            pswp.ui.registerElement({
              name: 'apple-caption',
              order: 9,
              isButton: false,
              appendTo: 'root',
              html: '',
              onInit: function (el) {
                if (isBing) {
                  el.classList.add('is-bing');
                  if (bingCaptionCollapsed) el.classList.add('is-collapsed');
                  el.addEventListener('click', function (ev) {
                    if (ev.target && ev.target.closest && ev.target.closest('.pswp-cap-more')) return;
                    if (ev.target && ev.target.closest && ev.target.closest('.pswp-cap-toggle')) {
                      ev.stopPropagation();
                      bingCaptionCollapsed = !bingCaptionCollapsed;
                      el.classList.toggle('is-collapsed', bingCaptionCollapsed);
                      const btn = el.querySelector('.pswp-cap-toggle');
                      if (btn) btn.textContent = bingCaptionCollapsed ? '展开' : '收起';
                    }
                  });
                }
                pswp.on('change', function () {
                  const cur = pswp.currSlide && pswp.currSlide.data && pswp.currSlide.data.itemData;
                  if (!cur) return;
                  el.innerHTML = captionHtmlFn(cur, bingCaptionCollapsed);
                });
              },
            });
          });

          pswp.on('contentLoad', function (e) {
            const content = e.content;
            if (!content || !content.data) return;

            if (!isBing && isSameOriginUrl(content.data.src) && window.fetch && window.AbortController && window.Blob) {
              e.preventDefault();
              loadSameOriginWithProgress(content);
              return;
            }

            // 跨域图片（如必应）：原生加载 + 状态追踪
            slideState[content.index] = { status: 'loading' };
            if (content.data.noReferrer && content.element) {
              content.element.setAttribute('referrerpolicy', 'no-referrer');
            }
            if (pswp.currIndex === content.index) renderLoadPill(false);
          });

          pswp.on('loadComplete', function (e) {
            if (!e.content) return;
            slideState[e.content.index] = { status: e.isError ? 'error' : 'loaded' };
            if (pswp.currIndex === e.content.index) renderLoadPill(e.isError);
          });

          pswp.on('loadError', function (e) {
            if (!e.content) return;
            slideState[e.content.index] = { status: 'error' };
            if (pswp.currIndex === e.content.index) renderLoadPill(true);
          });

          pswp.on('change', function () {
            const curIdx = pswp.currIndex;
            // 取消距离当前较远的未完成流式下载，节省弱网带宽
            Object.keys(activeAborts).forEach((k) => {
              const ki = parseInt(k, 10);
              const diff = Math.abs(ki - curIdx);
              if (diff > 1 && diff < dataSource.length - 1) {
                try { activeAborts[k].abort(); } catch (_) {}
                delete activeAborts[k];
                if (slideState[ki] && slideState[ki].status === 'loading') {
                  slideState[ki].status = 'idle';
                }
              }
            });
            preloadNeighborThumbs(curIdx);
            const curSlide = pswp.currSlide;
            if (curSlide && curSlide.content && curSlide.content.isLoaded) {
              slideState[curIdx] = { status: 'loaded' };
            }
            renderLoadPill(false);
          });

          pswp.on('openingAnimationEnd', function () {
            isOpened = true;
            renderLoadPill(true);
          });

          pswp.on('close', function () {
            isOpened = false;
            clearShowTimer();
            if (loadPillEl) loadPillEl.classList.remove('is-visible', 'is-error');
            if (auroraEl) auroraEl.classList.remove('is-visible', 'is-translucent', 'is-error');
          });

          onResizeHandler = function () {
            if (isOpened && pswp) positionAurora(pswp.currIndex);
          };
          window.addEventListener('resize', onResizeHandler);

          pswp.on('destroy', function () {
            clearShowTimer();
            if (onResizeHandler) {
              window.removeEventListener('resize', onResizeHandler);
              onResizeHandler = null;
            }
            Object.keys(activeAborts).forEach((k) => {
              try { activeAborts[k].abort(); } catch (_) {}
            });
            Object.keys(blobCache).forEach((k) => {
              try { URL.revokeObjectURL(blobCache[k]); } catch (_) {}
            });
            if (closeMenuDocHandler) {
              document.removeEventListener('click', closeMenuDocHandler);
              closeMenuDocHandler = null;
            }
            dlMenuEl = null;
            loadPillEl = null;
            loadPillMode = '';
            loadPillRefs = null;
            auroraEl = null;
            activePswp = null;
            activePswpCopy = null;
          });

          activePswp = pswp;
          activePswpCopy = onCopyCur;
          pswp.init();
        }).catch(function () {
          window.open(fallbackOpenUrl, '_blank', 'noopener');
        });
      }

      function openItem(item) {
        const list = filteredItems.value;
        const startIdx = list.findIndex((i) => i.id === item.id);
        if (startIdx < 0) return;

        const dataSource = list.map((it) => {
          const isHero = heroItem.value && it.id === heroItem.value.id;
          const thumbEl = document.querySelector(`img[data-pswp-id="${it.id}"]`);
          return {
            src: it.src,
            msrc: isHero ? heroSrc.value : (fallbackSrcs[it.id] || it.thumb),
            width: it.w,
            height: it.h,
            alt: it.name,
            dlName: it.name,
            element: thumbEl || undefined,
            itemData: it,
          };
        });

        launchPhotoSwipe(dataSource, startIdx, {
          onCopy: copyUrl,
          captionHtml: (cur) => `<strong>${escapeHtml(cur.name)}</strong>${cur.w} × ${cur.h} · ${formatSize(cur.size)}`,
          fallbackUrl: item.src,
          isBing: false,
        });
      }

      function openBingItem(item) {
        const list = filteredBingItems.value.filter((it) => !bingBroken[it.d]);
        const startIdx = list.findIndex((it) => it.d === item.d);
        if (startIdx < 0) return;

        const dataSource = list.map((it) => {
          const isHero = bingHeroItem.value && it.d === bingHeroItem.value.d;
          const thumbEl = document.querySelector(`img[data-pswp-bing="${it.d}"]`);
          return {
            src: it.u || it.s,
            msrc: isHero ? bingHeroSrc.value : (bingThumbFallback[it.d] || it.s),
            width: it.uhd ? 3840 : 1920,
            height: it.uhd ? 2160 : 1080,
            alt: it.t,
            dlName: `bing-${it.d}.jpg`,
            noReferrer: true,
            element: thumbEl || undefined,
            itemData: it,
          };
        });

        launchPhotoSwipe(dataSource, startIdx, {
          onCopy: copyBingUrl,
          captionHtml: (cur, collapsed) => {
            const meta = parseBingMeta(cur);
            const q = cur.uhd ? '4K' : '1080p';
            const locHtml = meta.loc && meta.loc !== cur.t ? `<span class="pswp-cap-loc">| ${escapeHtml(meta.loc)}</span>` : '';
            const creditHtml = meta.credit ? ` · ${escapeHtml(meta.credit)}` : '';
            const moreHtml = cur.l && /^https?:\/\//.test(cur.l)
              ? `<a class="pswp-cap-more" href="${escapeHtml(cur.l)}" target="_blank" rel="noopener">了解更多 ↗</a>`
              : '';
            const toggleTxt = collapsed ? '展开' : '收起';
            return (
              `<div class="pswp-cap-row1">` +
                `<div class="pswp-cap-head"><strong>${escapeHtml(cur.t)}</strong>${locHtml}</div>` +
                `<button type="button" class="pswp-cap-toggle">${toggleTxt}</button>` +
              `</div>` +
              `<div class="pswp-cap-row2">` +
                `<div class="pswp-cap-sub">${escapeHtml(cur.d)} · ${q}${creditHtml}</div>` +
                moreHtml +
              `</div>`
            );
          },
          fallbackUrl: item.u || item.s,
          isBing: true,
        });
      }

      function onKeydown(e) {
        if (activePswp) {
          if (e.key === 'c' || e.key === 'C') {
            const cur = activePswp.currSlide && activePswp.currSlide.data && activePswp.currSlide.data.itemData;
            if (cur && activePswpCopy) activePswpCopy(cur);
          }
          return;
        }
        if (e.key === '/' && document.activeElement !== searchEl.value) {
          e.preventDefault();
          if (!searchOpen.value) searchOpen.value = true;
          nextTick(() => { if (searchEl.value) searchEl.value.focus(); });
        }
      }

      // 禁止页面主体被双指捏合误放大（仅在未打开 PhotoSwipe 预览时生效，看图双指缩放 100% 保留）
      function onGestureStart(e) {
        if (!activePswp && e.cancelable) e.preventDefault();
      }
      function onTouchMoveGuard(e) {
        if (!activePswp && e.touches && e.touches.length > 1 && e.cancelable) {
          e.preventDefault();
        }
      }

      onMounted(() => {
        document.documentElement.classList.add('app-ready');
        window.addEventListener('keydown', onKeydown);
        document.addEventListener('gesturestart', onGestureStart, { passive: false });
        document.addEventListener('touchmove', onTouchMoveGuard, { passive: false });
        if (mediaQuery) {
          if (mediaQuery.addEventListener) mediaQuery.addEventListener('change', onSystemThemeChange);
          else if (mediaQuery.addListener) mediaQuery.addListener(onSystemThemeChange);
        }
        if (activeTab.value === 'bing') ensureBingReady();

        if (window.requestIdleCallback) {
          window.requestIdleCallback(() => { ensurePhotoSwipe().catch(() => {}); }, { timeout: 2500 });
        } else {
          setTimeout(() => { ensurePhotoSwipe().catch(() => {}); }, 1200);
        }
      });

      onUnmounted(() => {
        window.removeEventListener('keydown', onKeydown);
        document.removeEventListener('gesturestart', onGestureStart);
        document.removeEventListener('touchmove', onTouchMoveGuard);
        if (bingObserver) {
          bingObserver.disconnect();
          bingObserver = null;
        }
        if (mediaQuery) {
          if (mediaQuery.removeEventListener) mediaQuery.removeEventListener('change', onSystemThemeChange);
          else if (mediaQuery.removeListener) mediaQuery.removeListener(onSystemThemeChange);
        }
        if (activePswp) {
          try { activePswp.destroy(); } catch (_) {}
          activePswp = null;
        }
      });

      const filterSelectOptions = computed(() =>
        filters.value.map((f) => ({ value: f.key, label: f.label, meta: f.count }))
      );
      const localSortOptions = [
        { value: 'asc', label: '默认' },
        { value: 'desc', label: '倒序' },
        { value: 'res', label: '分辨率' },
        { value: 'size', label: '体积' },
        { value: 'shuffle', label: '随机' },
      ];
      const bingYearOptions = computed(() =>
        bingYears.value.map((y) => ({ value: y.year, label: String(y.year), meta: y.count }))
      );
      const bingSortOptions = [
        { value: 'desc', label: '最新' },
        { value: 'asc', label: '最早' },
        { value: 'shuffle', label: '随机' },
      ];

      return {
        // 频道与通用
        activeTab, tabSliding, switchTab, goHome,
        query, searchOpen, searchEl, toggleSearch,
        theme, themeMode, themeLabel, themeTooltip, cycleThemeMode,
        toast,
        // 私人收藏
        items, activeFilter, activeFilterLabel, sortBy, viewMode, viewSliding,
        loadedIds, fallbackSrcs, heroSrc, heroLoaded,
        filters, filterSelectOptions, localSortOptions, filteredItems, heroItem, gridItems,
        pad, formatSize, markLoaded, onThumbError, onHeroError,
        setView, reshuffle, resetFilters, copyUrl, openItem,
        // 每日必应
        bingYears, bingYearOptions, bingSortOptions, bingTotal, bingYear, bingItems, bingLoading, bingError,
        bingSort, bingLoaded, bingThumbFallback, bingBroken,
        bingHeroLoaded, bingHeroItem, bingHeroSrc,
        filteredBingItems, filteredBingGrid, visibleBingGrid, hasMoreBing,
        bingSentinel, markBingLoaded, onBingHeroError, onBingThumbError,
        loadBingYear, loadMoreBing, reshuffleBing, copyBingUrl, openBingItem, bingMeta,
      };
    },
  });
  app.mount('#app');
})();
