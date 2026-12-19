
$(function () {

    $('.product').each(function () {

        var $product = $(this);
        var $owl = $product.find('.news.owl-carousel');

        // Owl Carousel 설정
        $owl.owlCarousel({
            items: 3,
            autoWidth: true,
            margin: 10,
            loop: true,
            nav: false,
            dots: false,
            smartSpeed: 400,
            slideBy: 1
        });

        // 왼쪽 버튼 클릭
        $product.find('.product_prev').on('click', function () {
            $owl.trigger('prev.owl.carousel', [400]);
        });

        // 오른쪽 버튼 클릭
        $product.find('.product_next').on('click', function () {
            $owl.trigger('next.owl.carousel', [400]);
        });

        // 페이지 로딩 완료 후 캐러셀 크기 재계산
        $(window).on('load', function () {
            $owl.trigger('refresh.owl.carousel');
        });

    });

});