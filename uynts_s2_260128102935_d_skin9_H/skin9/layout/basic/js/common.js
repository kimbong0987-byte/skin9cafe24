// 썸네일 이미지 엑박일경우 기본값 설정
$(window).load(function() {
    $(".thumbnail img, img.thumbImage, img.bigImage").each(function($i,$item){
        var $img = new Image();
        $img.onerror = function () {
            $item.src = "//img.echosting.cafe24.com/thumb/img_product_big.gif";
        };
        $img.src = this.src;
    });
});

$(document).ready(function(){
    // 토글
    $('div.eToggle .title').click(function(){
        var toggle = $(this).parent('.eToggle');
        if(toggle.hasClass('disable') == false){
            $(this).parent('.eToggle').toggleClass('selected');
        }
    });

    $('dl.eToggle dt').click(function(){
        $(this).toggleClass('selected');
        $(this).next('dd').toggleClass('selected');
    });

    // 장바구니 페이지 수량폼 Type 변경
    $('[id^="quantity"]').each(function() {
        $(this).get(0).type = 'tel';
    });

    // 모바일에서 공급사 테이블 th 강제조절
    $('.xans-mall-supplyinfo, .supplyInfo').find('table > colgroup').find('col').eq(0).width(98);
    $('.xans-mall-supplyinfo, .supplyInfo').find('th, td').css({padding:'13px 10px 12px'});

    // 상단탑버튼
    var globalTopBtnScrollFunc = function() {
        var $btnTop = $('#btnTop');
        $(window).scroll(function() {
            try {
                var iCurScrollPos = $(this).scrollTop();
                if (iCurScrollPos > ($(this).height() / 2)) {
                    $btnTop.fadeIn('fast');
                } else {
                    $btnTop.fadeOut('fast');
                }
            } catch(e) { }
        });
    };

    // 구매버튼
    var globalBuyBtnScrollFunc = function() {
        var sFixId = $('#orderFixItem').size() > 0  ? 'orderFixItem' : 'fixedActionButton',
            $area = $('#orderFixArea'),
            $item = $('#' + sFixId + '').not($area);

        $(window).scroll(function(){
            try {
                var iCurrentHeightPos = $(this).scrollTop() + $(this).height(),
                    iButtonHeightPos = $item.offset().top;

                if (iCurrentHeightPos > iButtonHeightPos || iButtonHeightPos < $(this).scrollTop() + $item.height()) {
                    if (iButtonHeightPos < $(this).scrollTop() - $item.height()) {
                        $area.fadeIn('fast');
                    } else {
                        $area.hide();
                    }
                } else {
                    $area.fadeIn('fast');
                }
            } catch(e) { }
        });
    };

    globalTopBtnScrollFunc();
    globalBuyBtnScrollFunc();
});

// 공통레이어팝업 오픈
var globalLayerOpenFunc = function(_this) {
    this.id = $(_this).data('id');
    this.param = $(_this).data('param');
    this.basketType = $('#basket_type').val();
    this.url = $(_this).data('url');
    this.layerId = 'ec_temp_mobile_layer';
    this.layerIframeId = 'ec_temp_mobile_iframe_layer';

    var _this = this;

    function paramSetUrl() {
        if (this.param) {
            // if isset param
        } else {
            this.url = this.basketType ?  this.url + '?basket_type=' + this.basketType : this.url;
        }
    }

    if (this.url) {
        window.ecScrollTop = $(window).scrollTop();
        $.ajax({
            url : this.url,
            success : function (data) {
                if (data.indexOf('404 페이지 없음') == -1) {
                    try { $(_this).remove(); } catch ( e ) { }
                    var $layer = $('<div>', {
                        html: $("<iframe>", { src: _this.url, id: _this.layerIframeId, scrolling: 'auto', css: { width: '100%', height: '100%', overflowY: 'auto', border: 0 } } ),
                        id: _this.layerId,
                        css : { position: 'absolute', top: 0, left:0, width: '100%', height: $(window).height(), 'z-index': 9999 }
                    });
                    $('body').append($layer);
                    $('html, body').css({'overflowY': 'hidden', height: '100%', width: '100%'});
                    $('#' + this.layerId).show();
                }
            }
        });
    }
};

// 공통레이어팝업 닫기
var globalLayerCloseFunc = function() {
    this.layerId = 'ec_temp_mobile_layer';

    if (window.parent === window)
        self.clse();
    else {
        parent.$('html, body').css({'overflowY': 'auto', height: 'auto', width: '100%'});
        parent.$('html, body').scrollTop(parent.window.ecScrollTop);
        parent.$('#' + this.layerId).remove();
    }
};

// document.location.href split
var getQueryString = function(sKey) {
    var sQueryString = document.location.search.substring(1);
    var aParam = {};

    if (sQueryString) {
        var aFields = sQueryString.split("&");
        var aField  = [];
        for (var i=0; i<aFields.length; i++) {
            aField = aFields[i].split('=');
            aParam[aField[0]] = aField[1];
        }
    }

    aParam.page = aParam.page ? aParam.page : 1;
    return sKey ? aParam[sKey] : aParam;
};

// PC버전 바로 가기
var isPCver = function() {
    var sUrl = window.location.hostname;
    var aTemp = sUrl.split(".");
    var pattern = /^(mobile[\-]{2}shop[0-9]+)$/;

    if (aTemp[0] == 'm' || aTemp[0] == 'skin-mobile' || aTemp[0] == 'mobile') {
        sUrl = sUrl.replace(aTemp[0]+'.', '');
    } else if (pattern.test(aTemp[0]) === true) {
        var aExplode = aTemp[0].split('--');
        aTemp[0] = aExplode[1];
        sUrl = aTemp.join('.');
    }
    window.location.href = '//' + sUrl + '/?is_pcver=T';
};

// 도움말
$('body').delegate('.ec-base-tooltip-area .eTip', 'click', function(e){
    var findArea = $($(this).parents('.ec-base-tooltip-area'));
    var findTarget = $($(this).siblings('.ec-base-tooltip'));
    var findTooltip = $('.ec-base-tooltip');
    $('.ec-base-tooltip-area').removeClass('show');
    $(this).parents('.ec-base-tooltip-area:first').addClass('show');
    findTooltip.hide();
    findTarget.show();
    e.preventDefault();
});

$('body').delegate('.ec-base-tooltip-area .eClose', 'click', function(e){
    var findTarget = $(this).parents('.ec-base-tooltip:first');
    $('.ec-base-tooltip-area').removeClass('show');
    findTarget.hide();
    e.preventDefault();
});

$('.ec-base-tooltip-area').find('input').focusout(function() {
    var findTarget = $(this).parents('.ec-base-tooltip-area').find('.ec-base-tooltip');
    $('.ec-base-tooltip-area').removeClass('show');
    findTarget.hide();
});

/* =========================
   공용 숫자 파서
========================= */
function __toNum__(s){
  return parseInt(String(s||'').replace(/[^\d]/g,''),10) || 0;
}

/* =========================
   리스트 할인율
========================= */
function runListDiscount(){
  $('.ec-base-product .prdList .description').each(function(){
    var $desc = $(this);
    if ($desc.data('rateApplied')) return;

    var msrp  = __toNum__($desc.find('p.custom').text());                 // 소비자가
    var price = __toNum__($desc.find('p.price').not('.sale').text());     // 판매가(일반)
    if (!price) price = __toNum__($desc.find('p.price.sale').text());     // 판매가(세일)

    if (msrp > 0 && price > 0 && price < msrp){
      var rate = Math.round((msrp - price)/msrp*100);
      var $priceLine = $desc.find('p.price').not('.sale').first();
      if ($priceLine.length){
        $priceLine.find('.rate-list').remove();
        $('<span class="rate-list">'+rate+'%</span>').css({
          marginRight:'2px', fontSize:'13px', color:'#000', fontWeight:'400'
        }).prependTo($priceLine);
      }
      $desc.data('rateApplied', true);
    }
  });
}

/* =========================
   상세 할인율 (가시 노드 우선)
========================= */
function __mkBadge__(rate){
  return $('<strong class="rate-detail">'+rate+'%</strong>').attr('style',
    'display:inline-block !important; margin-right:6px;'+
    'font-size:2rem; color:#000 !important;'+
    'font-weight:600 !important; line-height:1;');
}

// 텍스트 노드 앞 삽입도 안전하게
function __insertBadgeBefore($target, $badge){
  if (!$target || !$target.length) return false;
  if ($target.prev('.rate-detail').length) return true; // 이미 있음
  var node = $target[0];
  if (node.nodeType === 3){ // TextNode
    // 텍스트 노드 앞에 바로 삽입 시도
    try { $(node).before($badge); }
    catch(e){ $(node.parentNode).prepend($badge); }
  } else {
    $target.before($badge);
  }
  return true;
}

function getDetailPrices(){
  var msrp = 0, price = 0, $priceInsertTarget = $();

  // 우선 영역들
  var $detail   = $('.xans-product-detail');
  var $infoArea = $detail.find('.infoArea');

  /* (A) 정가(소비자가) — infoArea 가시 ID 우선 */
  var $msrpID = $infoArea.find('#span_product_price_custom:visible');
  if (!$msrpID.length) $msrpID = $detail.find('#span_product_price_custom:visible');
  if (!$msrpID.length) $msrpID = $detail.find('#span_product_price_custom');
  if ($msrpID.length) msrp = __toNum__($msrpID.text());

  /* (B) 판매가 후보 — infoArea 가시 ID 우선 */
  var $priceCand = $infoArea.find('#span_product_price_sale:visible, #span_product_price_text:visible, #span_product_price:visible');
  if (!$priceCand.length) $priceCand = $detail.find('#span_product_price_sale:visible, #span_product_price_text:visible, #span_product_price:visible');
  if (!$priceCand.length) $priceCand = $detail.find('#span_product_price_sale, #span_product_price_text, #span_product_price');

  // 후보들 중 숫자 가진 첫 요소 채택
  $priceCand.each(function(){
    var n = __toNum__($(this).text());
    if (n>0 && !price){
      price = n;
      $priceInsertTarget = $(this);
      return false;
    }
  });

  /* (C) 테이블 tr 폴백 */
  if (!(msrp>0)){
    var $rowMsrp = $infoArea.find('.info_box table tr.product_custom_css').first();
    if ($rowMsrp.length) msrp = __toNum__($rowMsrp.text());
  }
  if (!(price>0)){
    var $rowPrice = $infoArea.find('.info_box table tr.product_price_css').first();
    if ($rowPrice.length){
      var n = __toNum__($rowPrice.text());
      if (n>0) {
        price = n;
        var $inline = $rowPrice.find('span:visible,strong:visible').first();
        if ($inline.length) $priceInsertTarget = $inline;
        else {
          $priceInsertTarget = $rowPrice.find('td').first().contents().filter(function(){
            return this.nodeType===3 || this.nodeType===1;
          }).first();
        }
      }
    }
  }

  /* (D) ul/li 폴백 */
  if (!(msrp>0) || !(price>0)){
    var $ulBox = $detail.find('.headingArea .info_box, .infoArea .info_box');
    var $priceLi = $();
    $ulBox.find('ul li').each(function(){
      var t = $(this).text(), n = __toNum__(t);
      if(!n) return;
      if(/소비자|정가/i.test(t)) if(n>msrp) msrp = n;
      if(/판매가|최종가|할인가|구매가/i.test(t)) { price = n; $priceLi = $(this); }
    });
    if ($priceLi.length && !$priceInsertTarget.length){
      $priceInsertTarget = $priceLi.contents().filter(function(){
        return this.nodeType===3 || this.nodeType===1;
      }).first();
    }
  }

  /* (E) del/strike 보조 */
  if (!(msrp>0)){
    var $del = $infoArea.find('del, strike, td .sale').first();
    if ($del.length) msrp = __toNum__($del.text());
  }

  return { msrp: msrp, price: price, $target: $priceInsertTarget };
}

function runDetailDiscount(){
  var p = getDetailPrices();
  if (!(p.msrp>0 && p.price>0 && p.price<p.msrp)) return;

  var rate = Math.round((p.msrp - p.price)/p.msrp*100);

  // 가격 노출 보장(스킨에 의해 숨김 방지)
  $('#span_product_price_text, #span_product_price, #span_product_price_sale')
    .css('display','inline-block');

  if (p.$target && p.$target.length){
    __insertBadgeBefore(p.$target, __mkBadge__(rate));
  } else {
    // 최후 폴백: infoArea 맨 위
    var $fallback = $('.xans-product-detail .infoArea .info_box').first();
    if ($fallback.length && !$fallback.find('.rate-detail').length){
      $fallback.prepend(__mkBadge__(rate));
    }
  }
}

/* =========================
   실행 + 비동기 대응
========================= */
$(function(){
  runListDiscount();
  runDetailDiscount();

  setTimeout(runDetailDiscount, 300);
  setTimeout(runDetailDiscount, 1000);

  $(document).ajaxComplete(runDetailDiscount);

  if (window.MutationObserver){
    new MutationObserver(function(){
      runDetailDiscount();
    }).observe(document.body, {childList:true, subtree:true, characterData:true});
  }
});
