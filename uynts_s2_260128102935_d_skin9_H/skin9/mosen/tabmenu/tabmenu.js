/* =========================================================
   Tab → Accordion(토글) + Size Guide inline (FOUC 방지 / 여백 0)
   - 탭바 숨김, 각 .mosen_tab_content 위에 제목줄 생성
   - mosen_tab2(사이즈정보): 새창 대신 본문만 패널 안에 노출
   - iframe 로딩 시 내부 DOM 정리 완료 전까지 비표시
   - .ec-base-layer h1 숨김, 배경 투명, html/body/table margin·padding 0
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {
  var wrap = document.querySelector('.tab_warp');
  if (!wrap) return;

  var tabBar  = wrap.querySelector('ul.mosen_tabs');
  var tabList = tabBar ? tabBar.querySelectorAll('li') : [];
  var container = wrap.querySelector('.mosen_tab_container');
  var panels  = wrap.querySelectorAll('.mosen_tab_container .mosen_tab_content');
  if (!container || !panels.length) return;

  // 한 번에 하나만 열고 싶으면 true
  var ONE_OPEN = false;

  // 기존 탭바 숨김
  if (tabBar) tabBar.style.display = 'none';

  // ---------- Size Guide Loader (iframe + 내부 스타일 정리 + FOUC 방지) ----------
  var sizeGuideLoaded = false;

  function sanitizeURL(href) {
    if (!href) return '';
    var h = href.trim().toLowerCase();
    if (!h || h === '#' || h === '#none' || h === 'javascript:void(0)') return '';
    return href;
  }

  function findSizeLinkAndProductNo() {
    var sizeLink = document.querySelector('a[product_no], a.ec-product-sizeguide');
    var productNo = sizeLink ? sizeLink.getAttribute('product_no') : null;
    var hrefUrl = sizeLink ? sanitizeURL(sizeLink.getAttribute('href')) : '';
    return { productNo: productNo, hrefUrl: hrefUrl };
  }

  function composeGuideUrl(productNo, hrefUrl) {
    if (hrefUrl) return hrefUrl;
    if (productNo) {
      try {
        return location.origin + '/product/sizeguide.html?product_no=' + encodeURIComponent(productNo);
      } catch (e) {
        return '/product/sizeguide.html?product_no=' + encodeURIComponent(productNo);
      }
    }
    return '';
  }

  // iframe 내부 DOM 정리 (헤더/푸터 제거 + ec-base-layer 커스터마이즈 + 여백 0)
  function cleanSizeGuideInsideIframe(iframe) {
    try {
      var doc = iframe.contentDocument || iframe.contentWindow.document;

      // 1) 헤더/푸터/네비/스크립트 제거
      var removeSelectors = [
        'header', 'footer', '#header', '#footer',
        '.header', '.footer', 'nav', '.nav', '.topArea', '.bottomArea',
        '.dimmed', '.layer_dimmed', '.modal-backdrop', 'script', 'style'
      ];
      removeSelectors.forEach(function (sel) {
        doc.querySelectorAll(sel).forEach(function (el) { el.remove(); });
      });

      // 2) .ec-base-layer 스타일 재정의 (배경 투명, 높이 auto, 여백 0)
      var layer = doc.querySelector('.ec-base-layer');
      if (layer) {
        layer.style.background = 'transparent';
        layer.style.boxShadow = 'none';
        layer.style.border = '0';
        layer.style.padding = '0';
        layer.style.margin = '0';
        layer.style.height = 'auto';
        layer.style.minHeight = '0';
        layer.style.maxHeight = 'none';
        layer.style.position = 'static';
        layer.style.width = '100%';

        var h1 = layer.querySelector('h1');
        if (h1) h1.style.display = 'none';

        var closeBtn = layer.querySelector('.header .btnClose, .btnClose, .ec-base-layer-close, .close');
        if (closeBtn) closeBtn.style.display = 'none';

        var contentBox = layer.querySelector('.content, .layer-content, .ec-base-table');
        if (contentBox) {
          contentBox.style.background = 'transparent';
          contentBox.style.width = '100%';
          contentBox.style.padding = '0';
          contentBox.style.margin = '0';
          contentBox.style.boxShadow = 'none';
        }
      }

      // 3) 본문 후보만 남기기 (있으면 body 교체)
      var candidates = [
        '.xans-product-sizeguide',
        '.ec-product-sizeguide',
        '.ec-base-layer .content',
        '.ec-base-layer .ec-base-table',
        '#sizeGuide',
        '.size_guide',
        '.sizeGuide',
        '.prdDetail',
        'main'
      ];
      var keep = null;
      for (var i = 0; i < candidates.length; i++) {
        var found = doc.querySelector(candidates[i]);
        if (found) { keep = found; break; }
      }
      if (keep) {
        var wrapper = doc.createElement('div');
        wrapper.style.width = '100%';
        wrapper.style.background = 'transparent';
        wrapper.style.margin = '0';
        wrapper.style.padding = '0';
        wrapper.appendChild(keep.cloneNode(true));
        doc.body.innerHTML = '';
        doc.body.appendChild(wrapper);
      }

      // 4) 전역 스타일 주입 — 여백 0 & 배경 투명 (★ 핵심)
      var style = doc.createElement('style');
      style.textContent = `
        html, body { 
          background: transparent !important; 
          margin: 0 !important; 
          padding: 0 !important; 
        }
        .ec-base-layer { 
          background: transparent !important; 
          height: auto !important; 
          min-height: 0 !important; 
          box-shadow: none !important; 
          border: 0 !important; 
          margin: 0 !important; 
          padding: 0 !important;
        }
        .ec-base-layer h1 { display: none !important; }
        .ec-base-layer .content, 
        .ec-base-layer .ec-base-table { 
          background: transparent !important; 
          padding: 0 !important; 
          margin: 0 !important; 
        }
        table { 
          width: 100% !important; 
          border-collapse: collapse !important; 
          margin: 0 !important; 
          padding: 0 !important; 
        }
      `;
      doc.head.appendChild(style);

      // 5) 높이 자동 조정
      function resize() {
        try {
          var h = Math.max(
            doc.body.scrollHeight,
            doc.documentElement.scrollHeight,
            doc.body.offsetHeight,
            doc.documentElement.offsetHeight
          );
          if (h < 200) h = 200;
          iframe.style.height = (h + 2) + 'px'; // 최소 오차 보정
        } catch(e) {}
      }
      resize();
      doc.querySelectorAll('img').forEach(function (img) {
        if (!img.complete) {
          img.addEventListener('load', resize);
          img.addEventListener('error', resize);
        }
      });
      setTimeout(resize, 150);
      setTimeout(resize, 500);
    } catch (e) {
      // 크로스도메인일 때 내부 접근 불가 — 기본 높이 유지
    }
  }

  function loadSizeGuideIfNeeded(panelShellEl) {
    if (sizeGuideLoaded) return;

    var originalPanel = panelShellEl.querySelector('.mosen_tab_content');
    var isSizeTab = originalPanel && originalPanel.id === 'mosen_tab2';
    if (!isSizeTab) return;

    var host = document.createElement('div');
    host.className = 'mosen-sizeguide-wrap';

    // 로딩 플레이스홀더 (FOUC 방지)
    var placeholder = document.createElement('div');
    placeholder.textContent = '사이즈 가이드를 불러오는 중...';
    placeholder.style.fontSize = '1.3rem';
    placeholder.style.lineHeight = '1.6';
    placeholder.style.color = '#666';
    placeholder.style.padding = '8px 0';
    host.appendChild(placeholder);

    panelShellEl.appendChild(host);

    // 1) 페이지 내 이미 렌더된 사이즈가이드 마크업 복제 사용
    var inPageGuide = document.querySelector(
      '.xans-product-sizeguide, #sizeGuide, .size_guide, .ec-product-sizeguide'
    );
    if (inPageGuide) {
      var cloned = inPageGuide.cloneNode(true);
      var h1 = cloned.querySelector('h1'); if (h1) h1.style.display = 'none';
      cloned.style.background = 'transparent';
      cloned.style.margin = '0';
      cloned.style.padding = '0';
      cloned.style.visibility = 'hidden';
      host.appendChild(cloned);
      requestAnimationFrame(function(){
        placeholder.remove();
        cloned.style.visibility = 'visible';
      });
      sizeGuideLoaded = true;
      return;
    }

    // 2) 없으면 iframe 로딩 후 내부 DOM 정리
    var info = findSizeLinkAndProductNo();
    var guideUrl = composeGuideUrl(info.productNo, info.hrefUrl);

    if (!guideUrl) {
      placeholder.textContent = '사이즈 가이드를 불러오지 못했습니다. (URL 미확정)';
      sizeGuideLoaded = true;
      return;
    }

    var iframe = document.createElement('iframe');
    iframe.className = 'mosen-sizeguide-iframe';
    iframe.setAttribute('title', 'Size Guide');
    iframe.setAttribute('loading', 'lazy');
    iframe.style.width = '100%';
    iframe.style.minHeight = '1px';
    iframe.style.border = '0';
    // FOUC 방지: 정리 완료 전까지 비표시
    iframe.style.opacity = '0';
    iframe.style.pointerEvents = 'none';
    iframe.src = guideUrl;

    iframe.addEventListener('load', function () {
      cleanSizeGuideInsideIframe(iframe);
      // 완료 후 표시
      placeholder.remove();
      iframe.style.opacity = '1';
      iframe.style.pointerEvents = 'auto';
      if (!iframe.style.height || parseInt(iframe.style.height, 10) < 200) {
        iframe.style.height = '320px';
      }
    });

    host.appendChild(iframe);
    sizeGuideLoaded = true;
  }
  // ------------------------------------------------------

  // 기존 NodeList는 이동 중 변경되므로 배열로 고정
  var panelList = Array.prototype.slice.call(panels);

  // 아코디언 구조 생성
  for (var idx = 0; idx < panelList.length; idx++) {
    var originalPanel = panelList[idx];
    var titleText = (tabList[idx] && (tabList[idx].textContent || '').trim()) || ('섹션 ' + (idx + 1));

    var shell = document.createElement('div');      // 한 섹션 묶음
    shell.className = 'mosen-acc-shell';

    var title = document.createElement('div');      // 클릭 가능한 제목줄
    title.className = 'mosen-acc-title';
    title.setAttribute('role', 'button');
    title.setAttribute('aria-expanded', 'false');
    title.setAttribute('aria-controls', 'mosen-acc-panel-' + (idx + 1));
    title.textContent = titleText;

    var accPanel = document.createElement('div');   // 열리고 닫히는 패널
    accPanel.className = 'mosen-acc-panel';
    accPanel.id = 'mosen-acc-panel-' + (idx + 1);
    accPanel.style.display = 'none';

    // 기존 컨텐츠 패널 안으로 이동
    originalPanel.style.display = 'block';
    accPanel.appendChild(originalPanel);

    shell.appendChild(title);
    shell.appendChild(accPanel);
    container.appendChild(shell);
  }

  function closeAll() {
    var openTitles = wrap.querySelectorAll('.mosen-acc-title.is-open');
    openTitles.forEach(function (t) {
      t.classList.remove('is-open');
      t.setAttribute('aria-expanded', 'false');
    });
    var openPanels = wrap.querySelectorAll('.mosen-acc-panel');
    openPanels.forEach(function (p) { p.style.display = 'none'; });
  }

  // 클릭 핸들러 (이벤트 위임)
  wrap.addEventListener('click', function (e) {
    var title = e.target.closest('.mosen-acc-title');
    if (!title) return;

    var panel = title.nextElementSibling; // 바로 뒤 패널
    var isOpen = title.classList.contains('is-open');

    if (ONE_OPEN) closeAll();

    if (isOpen) {
      title.classList.remove('is-open');
      title.setAttribute('aria-expanded', 'false');
      panel.style.display = 'none';
    } else {
      title.classList.add('is-open');
      title.setAttribute('aria-expanded', 'true');
      panel.style.display = 'block';
      // 사이즈정보(mosen_tab2)일 때만 최초 1회 로딩
      loadSizeGuideIfNeeded(panel);
    }
  });

  // 기본 오픈 원하는 섹션이 있으면 아래 예시 사용 (주석 해제)
  // wrap.querySelector('.mosen-acc-title')?.click();        // 첫 섹션
  // var titles = wrap.querySelectorAll('.mosen-acc-title');  // 두 번째(사이즈정보)
  // if (titles[1]) titles[1].click();
});
