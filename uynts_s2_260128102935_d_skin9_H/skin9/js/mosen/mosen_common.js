$(function () {
    $('#left').delay(300).fadeIn(500);
    $('#right,#snslink').delay(300).fadeIn(500);
    $('#titleArea h2 , .xans-board-title .titleArea h2,  .xans-product-menupackage .title h2, .xans-product-menupackage .menuCategory').addClass('title_move');
    $('.ec-base-product .prdList ').addClass('move_Bottom_In_product');
    $('.xans-product-detail .headingArea').addClass('move_Bottom_In_box');
    $('.xans-product-detail .imgArea, .xans-product-detail .infoArea').addClass('move_Top_In_box');
});

(function($) {
$(".fade_item").hover(function(){
$(this).find(".item_fadebox,.item_fadebox_bg").fadeIn('fast');
},function(){
$(this).find(".item_fadebox,.item_fadebox_bg").fadeOut('fast');
});
})(jQuery);

/*
if ($(window).width() > 1024) {
(function($) {
$(".ec-base-product li, .ec-base-product-best li").hover(function(){
    $(this).find(".toggle_img").fadeIn('fast');
},function(){
$(this).find(".toggle_img").fadeOut('fast');
});
})(jQuery);    
}

if ($(window).width() > 1024) {
(function($) {
$(".ec-base-product li, .ec-base-product-best li").hover(function(){
    $(this).find(".description_gallery").fadeIn('fast');
},function(){
$(this).find(".description_gallery").fadeOut('fast');
});
})(jQuery);
}
 */

$( "#r_search, .close_btn" ).click(function() {
  $( ".search_header" ).slideToggle( "fast" );
});
 
/*
(function($) {
$("#left, #header").hover(function(){
$(this).addClass('show_bg').removeClass('hide_bg');
},function(){
$(this).addClass('hide_bg').removeClass('show_bg');
});
})(jQuery);
*/
 

/*상단메뉴 마우스오버시 반응*/
(function($) {
    $("#header .header li").hover(function(){
        $(this).find(".category").fadeIn('fast');
    },function(){
        $(this).find(".category").fadeOut(50); 
    });    
})(jQuery);


/*스크롤시 상단메뉴 반응*/
$(document).ready(function(){
    var topBar1 = $("#wrap , #layout_wrap").offset();
    $(window).scroll(function(){
        var docScrollY = $(document).scrollTop()
        var fix01 = $("#header")
            if( docScrollY > topBar1.top ) {
                fix01.addClass("scroll");
            }else{
                fix01.removeClass("scroll");
            }    
    });  
});

