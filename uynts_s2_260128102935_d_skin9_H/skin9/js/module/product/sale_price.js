<script>
$(document).ready(function () {
    // 상품 리스트 영역의 가격+할인 표시 요소들 순회
    $('.ec-base-product .description .price.sale').each(function () {
        var $p = $(this);
        // p 안에서 할인율 span 찾기 (보통 마지막 span)
        var $saleSpan = $p.find('span').last();

        if ($saleSpan.length) {
            // 할인율 span을 p의 맨 앞으로 이동
            $saleSpan.prependTo($p);

            // 보기 좋게 간격 조정
            $saleSpan.css({
                'margin-right': '6px',
                'font-size': '12px',
                'color': '#555555',
                'font-weight': '600'
            });
        }
    });
});
</script>