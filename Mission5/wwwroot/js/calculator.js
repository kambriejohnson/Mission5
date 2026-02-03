$(function () {
    $("#calcBtn").on("click", function () {
        $("#hoursError").hide();

        const hoursText = $("#hours").val();
        const hours = parseFloat(hoursText);
        const rate = parseFloat($("#rate").val());

        // validation: must be a number and > 0
        if (!hoursText || isNaN(hours) || hours <= 0) {
            $("#total").val("");
            $("#hoursError").show();
            return;
        }

        const total = hours * rate;
        $("#total").val("$" + total.toFixed(2));
    });
});
