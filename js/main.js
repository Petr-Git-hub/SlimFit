

$(document).ready( function () {

    $('.hamburger').on('click', function () {
        $(this).toggleClass('active');
        $('body').toggleClass('menu-open');
    });

});