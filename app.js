$(document).ready(function () {

    let cartTotal = 0;

    $('.add-to-cart').on('click', function () {

        let button = $(this);                
        let oldText = button.html();         

        button.html('Added');
        button.removeClass('btn-gold');
        button.addClass('btn-success');

        cartTotal++;
        $('.cart-count').text(cartTotal);

        setTimeout(function () {
            button.html(oldText);
            button.removeClass('btn-success');
            button.addClass('btn-gold');
        }, 1500);
    });

    $('a[href^="#"]').on('click', function (e) {

        let target = $(this.getAttribute('href'));

        if (target.length) {
            e.preventDefault();

            $('html, body').animate({
                scrollTop: target.offset().top - 70
            }, 800);
        }
    });

});