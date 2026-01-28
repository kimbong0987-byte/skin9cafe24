$(document).ready(function(){

    $('#mallAgree').click(function() {
        if ($(this).attr('checked') === true) {
            $('#mall_agreement_radio0').attr('checked', true);
        } else {
            $('#mall_agreement_radio1').attr('checked', true);
        }
    });


    $('#personAgree').click(function() {
        if ($(this).attr('checked') === true) {
            $('#nm_agreement0').attr('checked', true);
        } else {
            $('#nm_agreement1').attr('checked', true);
        }
    });


    $('#subscription').click(function() {
        if ($(this).attr('checked') === true) {
            $('#subscription_agreement0').attr('checked', true);
        } else {
            $('#subscription_agreement1').attr('checked', true);
        }
    });

    var fixLayerPriceRest = function() {
        $('#checked_order_count, #checked_order_price').html('').css('padding-bottom','0');
    };


    fixLayerPriceRest();


    var fixedLayerPriceSet = function() {
        var iSumPrice = 0;
        var iCheckPrdCnt = 0;
        $('[id^="chk_order_cancel_list"]').each(function(){
            if ($(this).attr('checked') == true) {
                var sCheckId = $(this).attr('id');
                var aTemp = sCheckId.split('_');
                var iCheckId = aTemp[3].replace(/[^0-9]/g, '');
                var iProductPrice = aBasketProductOrderData[iCheckId].product_sum_price;
                iSumPrice = iSumPrice + iProductPrice;
                iCheckPrdCnt = iCheckPrdCnt + 1;
             }
        });
        if (iCheckPrdCnt > 0) {
            var sTotalPrice = SHOP_PRICE_FORMAT.toShopPrice(iSumPrice);
            $('#checked_order_count').html('<strong>' + sprintf(__('%s'),iCheckPrdCnt) + '</strong>' +'sản phẩm đã chọn').css('padding-bottom','5px');
            $('#checked_order_price').html('Tổng giá <strong><em>'+sTotalPrice+'</em></strong>').css('padding-bottom','5px');
        } else {
            fixLayerPriceRest();
        }

        var sPriceRef = SHOP_PRICE_FORMAT.shopPriceToSubPrice(iSumPrice);
        if (sPriceRef != '') $('#checked_order_price').find('strong').append(sPriceRef);
    };


    $('[id^="chk_order_cancel_list"]').click(function(e) {
        fixedLayerPriceSet();
    });


    $('#btn_payment_fix').unbind().bind('click', function() {
        $('#btn_payment').trigger('click');
    });

    // All check
    $('#product_select_all').bind('click', function() {
        var _status = $(this).data('status');

        $('[id^="chk_order_cancel_list"]').each(function(){
            var bChecked = $(this).is(":checked");

            if (_status == 'off') {
                if (bChecked === false) $(this).attr('checked', true);
            } else {
                $(this).attr('checked', false);
            }
        });

        $(this).data('status', _status == 'off' ? 'on' : 'off');
        fixedLayerPriceSet();
    });


    $('#all_use_mileage, #all_use_deposit').unbind().bind('click', function() {
        var id = $(this).attr('id');
        var total_mileage = parseInt($('#ori_total_avail_mileage').val());
        var total_deposit = parseInt($('#ori_total_deposit').val());
        if (id == 'all_use_mileage') {
            $('#input_mile').attr('value', total_mileage);
            $('#input_mile').trigger('blur');
        } else {
            $('#input_deposit').attr('value', total_deposit);
            $('#input_deposit').trigger('blur');
        }
    });
});


function viewMallAgree() {
    window.open('/order/agreement/mallagree.html?basket_type='+$('#basket_type').val()+'&delvtype='+getQueryString('delvtype'));
}

function viewPersonAgree() {
    window.open('/order/agreement/personagree.html?basket_type='+$('#basket_type').val()+'&delvtype='+getQueryString('delvtype'));
}

function viewSubscription() {
    window.open('/order/agreement/subscription.html?basket_type='+$('#basket_type').val());
}

function viewInsurance() {
    window.open('/order/agreement/insurance.html?basket_type='+$('#basket_type').val()+'&delvtype='+getQueryString('delvtype'));
}

function viewDaum() {
    window.open('/order/agreement/daum.html?basket_type='+$('#basket_type').val());
}

function viewDelivery() {
    window.open('/order/agreement/delivery.html?basket_type='+$('#basket_type').val()+'&delvtype='+getQueryString('delvtype'));
}

function viewIdentification() {
    window.open('/order/agreement/identification.html?basket_type='+$('#basket_type').val()+'&delvtype='+getQueryString('delvtype'));
}

function viewMemberJoinAgree() {
    window.open('/order/agreement/privacy_agreement.html?basket_type='+$('#basket_type').val()+'&delvtype='+getQueryString('delvtype'));
}

function viewInformationAgree() {
    window.open('/order/agreement/information_agreement.html?basket_type='+$('#basket_type').val()+'&delvtype='+getQueryString('delvtype'));
}

function viewConsignmentAgree() {
    window.open('/order/agreement/consignment_agreement.html?basket_type='+$('#basket_type').val()+'&delvtype='+getQueryString('delvtype'));
}

function selBasketDel(id) {
    $('[id^="'+BASKET_CHK_ID_PREFIX+'"]').attr('checked', false);
    $('[id="'+id+'"]').attr('checked', true);
    Basket.deleteBasket();
}

// tooltip
$('body').delegate('.mTooltip .eTip', 'click', function(e){
        var findSection = $(this).parents('.section:first');
        var findTarget = $($(this).siblings('.tooltip'));
        var findTooltip = $('.tooltip');
        $('.mTooltip').removeClass('show');
        $(this).parents('.mTooltip:first').addClass('show');
        $('.section').css({'zIndex':0, 'position':'static'});
        findSection.css({'zIndex':100, 'position':'relative'});

        findTooltip.hide();
        findTarget.show();
        e.preventDefault();
    });
    $('body').delegate('.mTooltip .eClose', 'click', function(e){
        var findSection = $(this).parents('.section:first');
        var findTarget = $(this).parents('.tooltip:first');
        $('.mTooltip').removeClass('show');
        findTarget.hide();
        findSection.css({'zIndex':0, 'position':'static'});
        e.preventDefault();
    });
