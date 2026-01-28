$(document).ready(function(){

    $('#addr_paymethod').find("option[value='tcash']").remove();
    $('#addr_paymethod').find("option[value='esc_vcash']").remove();
    $('#payment_input_tcash').hide();
    $('#payment_input_esc_vcash').hide();
});

order = {


    dLoadingHide:function()
    {
        $('input, a, select, button, textarea, .trigger').show();
        $('#progressPaybar').hide();
    },


    processPayModule:function()
    {
        $('#progressPaybarView').hide();
        document.getElementById('payReqForm').target = '';
        document.getElementById('payReqForm').CAFE24EncData.value = '';

        if ( $('#addr_paymethod').val() == 'cell' ) {

            processCellPay(document.getElementById('payForm'));
        }else{

            processPay(document.getElementById('payForm'));
        }

        window.scrollTo(0,0);
    },

    SSLencryptSubmit:function(frmName, callbackName)
    {
        var aData = new Array();
        var hObjList = document.getElementById(frmName);
        for (var i=0; i<hObjList.length; i++)
        {
            if (hObjList[i].name && hObjList[i].name != 'CAFE24EncData')
            {
                aData[aData.length] = 'frm_order_act::'+hObjList[i].name;
            }
        }

        AuthSSLManager.weave({
            'auth_mode': 'encrypt1.9'
            , 'aEleId': aData
            , 'auth_callbackName': callbackName
        });
    },

    payEncSubmit_Complete:function(output)
    {
        var payReqForm = document.getElementById('payReqForm');
        var payForm = document.getElementById('payForm');
        var sParam;

        if ( AuthSSLManager.isError(output) == true )
        {
            alert('[ERR-03] An error occured processing your payment.');
            order.dLoadingHide();
            return;
        }


        payReqForm.CAFE24EncData.value = encodeURIComponent(output);

        payReqForm.pgName.value = payForm.pgName.value;
        payReqForm.reqType.value = payForm.reqType.value;
        payReqForm.action = '/Pay/request.php';
        payReqForm.submit();
    },


    processPayResult:function(bType)
    {
        if (bType === true)
        {
            order.SSLencryptSubmit('payForm', 'order.payEncSubmit_Complete');
        }else{

            $('#paymentFormWrap').html('');

            try
            {
                var frmObj = document.createElement('<form name="payForm">');
            }
            catch (e)
            {
                var frmObj = document.createElement('form');
                frmObj.setAttribute('name', 'payForm');
            }
            frmObj.setAttribute('id', 'payForm');
            frmObj.setAttribute('method', 'post');
            frmObj.setAttribute('action', '/Pay/request.php');

            document.getElementById('paymentFormWrap').appendChild(frmObj);
        }
    }

};
