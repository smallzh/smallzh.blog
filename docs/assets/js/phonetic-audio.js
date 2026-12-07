/*!
 * phonetic-audio.js — 拼音 / 音标页的发音播放
 *
 * 用法：页面内任意元素加 class="say" 与 data-src="文件名.mp3"，
 *       文件放在站点 assets/audio/ 下；点击即播放。
 *       键盘 Tab 聚焦后 Enter / Space 也能触发。
 */
(function () {
    'use strict';

    var CACHE = {};

    // 由 extra_css 的 href 反推站点根路径，兼容 directory_urls 开/关与子目录部署
    function siteBase() {
        var link = document.querySelector('link[rel="stylesheet"][href*="assets/css/"]');
        if (link) {
            try {
                return new URL(link.href, location.href).href.replace(/assets\/css\/[^/]*$/, '');
            } catch (e) { /* 忽略 */ }
        }
        return new URL('/', location.href).href;
    }

    var BASE = siteBase();

    function play(el) {
        var file = el.getAttribute('data-src');
        if (!file) return;

        var src = BASE + 'assets/audio/' + file;
        var audio = CACHE[src];
        if (!audio) {
            audio = CACHE[src] = new Audio(src);
            audio.preload = 'auto';
        }

        // 同一元素连点：重新开始
        try { audio.currentTime = 0; } catch (e) { /* 尚未加载完时忽略 */ }

        var playing = document.querySelectorAll('.say.playing');
        for (var i = 0; i < playing.length; i++) playing[i].classList.remove('playing');
        el.classList.add('playing');

        audio.onended = function () { el.classList.remove('playing'); };
        var p = audio.play();
        if (p && typeof p.catch === 'function') {
            p.catch(function () { el.classList.remove('playing'); });
        }
    }

    function init() {
        var nodes = document.querySelectorAll('.say[data-src]');
        for (var i = 0; i < nodes.length; i++) {
            if (!nodes[i].hasAttribute('tabindex')) nodes[i].setAttribute('tabindex', '0');
            if (!nodes[i].hasAttribute('role')) nodes[i].setAttribute('role', 'button');
        }
    }

    document.addEventListener('click', function (e) {
        var el = e.target.closest && e.target.closest('.say');
        if (el) play(el);
    });

    document.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        var el = document.activeElement;
        if (el && el.classList && el.classList.contains('say')) {
            e.preventDefault();
            play(el);
        }
    });

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
