"use strict";

$(document).ready(function () {
    // Set the date we're counting down to
    let date
    const demos = document.querySelectorAll('[add-timer]')

    if (demos.length) {
        demos.forEach(demo => {
            date = demo.getAttribute('add-timer')
            callingX(demo, new Date(date).getTime())
        })
    } else {
        date = 'Aug 30, 2023 15:37:25'
        callingX(undefined, new Date(date).getTime())
    }

    // Update the count down every 1 second
    function callingX(demo, countDownDate) {
        var x = setInterval(function () {
            var now = new Date().getTime();
            var distance = countDownDate - now;

            var days = Math.floor(distance / (1000 * 60 * 60 * 24));
            var hours = Math.floor(distance % (1000 * 60 * 60 * 24) / (1000 * 60 * 60));
            var minutes = Math.floor(distance % (1000 * 60 * 60) / (1000 * 60));
            var seconds = Math.floor(distance % (1000 * 60) / 1000);

            minutes = String(minutes).padStart(2, '0');
            seconds = String(seconds).padStart(2, '0');

            if (demo) {
                demo.innerHTML = hours + " : " + minutes + " : " + seconds + " ";
            }

            if (distance < 0) {
                clearInterval(x);
                if (demo) {
                    demo.innerHTML = "EXPIRED";
                }
            }
        }, 1000);
    }


    $(".card-product__info-btns, .card-product__pr-links").on("click", "a", function (event) {
        event.preventDefault();
        var id = $(this).attr('href'),
            top = $(id).offset().top;
        $('body,html').animate({ scrollTop: top }, 1500);
    });

    $('ul.tabs li').click(function () {
        var $this = $(this);
        var $theTab = $(this).attr('id');

        if ($this.hasClass('active')) {
            // do nothing
        } else {
            $this.closest('.tabs_wrapper').find('ul.tabs li, .tabs_container .tab_content').removeClass('active');
            $('.tabs_container .tab_content[data-tab="' + $theTab + '"], ul.tabs li[id="' + $theTab + '"]').addClass('active');
        }
    });

    var box = $(".add");

    $(document).click(function () {
        box.removeClass('open');
    });

    $(".js-add").click(function (e) {
        e.stopPropagation();
        box.addClass("open");
        setTimeout(function () {
            box.removeClass('open');
        }, 3000);
        $(this).toggleClass('on');
    });

    box.click(function (e) {
        e.stopPropagation();
        // preventing parent click handler
    });

    $('.catalog__m-hover-title').on('click', function (event) {
        $(this).parent().toggleClass('opn');
    });

    // $('.js-filter').on('click', function (event) {
    //     $('.catalog-page__left').addClass('open-mob');
    //     $('body').addClass('overfl');
    // });

    $('.js-close-filter').on('click', function (event) {
        $('.catalog-page__left').removeClass('open-mob');
        $('body').removeClass('overfl');
    });

    $('.js-other-all, .js-pr-all, .js-colors-i').on('click', function (event) {
        $(this).parent().addClass('open');
    });

    $('.js-tb-all').on('click', function (event) {
        $(this).prev().addClass('open');
    });

    $('.sorting__title').on('click', function (event) {
        $(this).parent().toggleClass('open');
    });

    $('.js-select').selectric();

    $('.filter__item-title').on('click', function (event) {
        $(this).parent().toggleClass('open');
    });
    $('.filter__item-list-all').on('click', function (event) {
        $(this).closest('.filter__item-container').css({'height' : 'auto'});
        $(this).parent().toggleClass('op');
    });

    // $('.js-inp').on('click', function (event) {
    //     $('.header__search').addClass('open');
    //     $('body').addClass('overfl');
    // });
    function search() {
        const headerSearch = document.querySelector('.header__search')

        if (!headerSearch) return

        document.addEventListener('click', (event) => {
            const el = event.target
            if (el.closest('.header__search')) {
                if (el.closest('.js-inp')) {
                    const input = el.closest('.js-inp')
                    if (input.value) headerSearch.classList.add('open')
                }
            } else {
                headerSearch.classList.remove('open')
            }
        })
    }

    search()

    $('.js-back').on('click', function (event) {
        $('.header__search').removeClass('open');
        $('body').removeClass('overfl');
    });

    $(".js-tel").mask("+7(999)999-99-99");

    // $(".js-ab-btn").on('click', function (event) {
    //     $(this).prev().toggleClass('open');
    // });

    $(document).on('click', ".js-order-nm",function (e) {
        $(this).parent().toggleClass('open');
        $('.order__info-top-nm-list, .selectric-scroll').mCustomScrollbar();
        changeMng();
    });

    $(document).on('click', function (e) {
        if (!$(e.target).closest(".header__mn-inner").length) {
            // $('.header__mn-catalog').removeClass('open');
        }
        e.stopPropagation();
    });

    $(".js-catalog-mob-close").on('click', function (event) {
        $('.header__mn-catalog').removeClass('open');
        $('.header__mn-catalog-main').removeClass('op-main');
        $('.header__mn-catalog-item').removeClass('op');
        $('body').css({'overflow' : 'unset'});
    });

    $(".header__mn-catalog-title").on('click', function (event) {
        $(this).parent().addClass('op');
        $('.header__mn-catalog-main').addClass('op-main');
    });

    $(".footer__row-title .arrow").on('click', function (event) {
        $(this).parent().parent().toggleClass('open');
    });

    $(".js-mn-tit").on('click', function (event) {
        $(this).parent().toggleClass('open');
    });


    if ($(window).width() > 991) {
        setTimeout(() => {
            $('.header__search-main, .header__main-search, .header__mn-catalog-drop').mCustomScrollbar();
        },100)

    }

    $('ul.tabs li').click(function () {
        var tab_id = $(this).attr('data-tab');

        $('ul.tabs li').removeClass('current');
        $('.tab-content').removeClass('current');

        $(this).addClass('current');
        $("#" + tab_id).addClass('current');
    });

    // $(function () {
    //
    //     $(".accordion__title").on("click", function (e) {
    //
    //         e.preventDefault();
    //         var $this = $(this);
    //
    //         if (!$this.hasClass("accordion-active")) {
    //             $(".accordion__content").slideUp(400);
    //             $(".accordion__title").removeClass("accordion-active");
    //         }
    //
    //         $this.toggleClass("accordion-active");
    //         $this.next().slideToggle();
    //     });
    // });

    $('.js-about-slider').slick({
        infinite: false,
        slidesToShow: 1,
        slidesToScroll: 1,
        dots: false,
        arrows: true
    });

    $('.js-stock-video').slick({
        infinite: false,
        slidesToShow: 1,
        slidesToScroll: 1,
        dots: false,
        arrows: true
    });

    $('.js-banner-slider').slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        speed: 1000,
        dots: true,
        arrows: true,
        responsive: [{
            breakpoint: 991,
            settings: {
                dots: false,
                variableWidth: true,
                adaptiveHeight: true,
            }
        }]
    });

    $('.js-block-video').slick({
        infinite: false,
        slidesToShow: 2,
        slidesToScroll: 1,
        dots: true,
        arrows: true,
        responsive: [{
            breakpoint: 768,
            settings: {
                slidesToShow: 1
            }
        }]
    });

    $('.js-tab-slider').slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        dots: false,
        arrows: true,
        slickSetOption: true
    });

    $('.js-address-slider').slick({
        infinite: false,
        slidesToShow: 1,
        slidesToScroll: 1,
        dots: true,
        arrows: true,
        responsive: [{
            breakpoint: 991,
            settings: {
                arrows: false
            }
        }]
    });

    $('.js-product-slider').slick({
        infinite: false,
        slidesToShow: 4,
        slidesToScroll: 1,
        dots: true,
        arrows: true,
        responsive: [{
            breakpoint: 1300,
            settings: {
                slidesToShow: 3
            }
        }]
    }).on('setPosition', function (event, slick) {
        slick.$slides.css('height', slick.$slideTrack.height() + 'px');
    });

    // $('.js-contacts-people').slick({
    //     infinite: false,
    //     slidesToShow: 6,
    //     slidesToScroll: 1,
    //     dots: false,
    //     arrows: true,
    //     responsive: [{
    //         breakpoint: 1300,
    //         settings: {
    //             slidesToShow: 5
    //         }
    //     }, {
    //         breakpoint: 1200,
    //         settings: {
    //             slidesToShow: 4
    //         }
    //     }, {
    //         breakpoint: 991,
    //         settings: {
    //             arrows: false,
    //             slidesToShow: 3,
    //             variableWidth: true
    //         }
    //     }]
    // });

    if (window.matchMedia('(min-width: 991px)').matches) {
        $('.js-slider-portf').slick({
            infinite: false,
            slidesToShow: 4,
            slidesToScroll: 1,
            dots: true,
            arrows: true,
            responsive: [{
                breakpoint: 1200,
                settings: {
                    slidesToShow: 3
                }
            }]
        });
    }


    $('.js-slider-video').slick({
        infinite: false,
        slidesToShow: 1,
        slidesToScroll: 1,
        dots: false,
        arrows: true,
    });

    $('.js-col-slider').slick({
        infinite: false,
        slidesToShow: 4,
        slidesToScroll: 1,
        dots: false,
        arrows: true,
        responsive: [{
            breakpoint: 1200,
            settings: {
                slidesToShow: 3
            }

        }, {
            breakpoint: 991,
            settings: {
                slidesToShow: 2,
                arrows: false
            }

        }, {
            breakpoint: 768,
            settings: {
                slidesToShow: 1,
                arrows: false
            }

        }]
    });

    $('.js-ft-slider').slick({
        infinite: false,
        slidesToShow: 4,
        slidesToScroll: 1,
        dots: false,
        arrows: true,
        responsive: [{
            breakpoint: 1200,
            settings: {
                slidesToShow: 3
            }

        }, {
            breakpoint: 991,
            settings: {
                slidesToShow: 2,
                arrows: false
            }

        }, {
            breakpoint: 768,
            settings: {
                slidesToShow: 1,
                arrows: false
            }

        }]
    });

        // if (window.matchMedia('(min-width: 991px)').matches) {
        $('.js-prod-catalog2').slick({
            infinite: false,
            centerMode: false,
            slidesToShow: 3,
            slidesToScroll: 1,
            dots: false,
            arrows: true,
            responsive: [{
                breakpoint: 1200,
                settings: {
                    slidesToShow: 2
                }
            }]
        });
    // }

    function prodCatalog2() {
        const blocks = document.querySelectorAll('.js-prod-catalog2')
        if (!blocks.length) return

        blocks.forEach(block => {
            const heightBlock = block.offsetHeight
            const slides = block.querySelectorAll('.prod-catalog2__slider-item')

            slides.forEach(slide => {
                slide.style.height = `${heightBlock}px`
            })
            
           
        })
        

    }

    prodCatalog2()

    if (window.matchMedia('(min-width: 991px)').matches) {
        $('.js-prod-catalog').slick({
            infinite: false,
            slidesToShow: 4,
            slidesToScroll: 1,
            dots: true,
            arrows: true,
            responsive: [{
                breakpoint: 1200,
                settings: {
                    slidesToShow: 3
                }
            }]
        });
    }

    function prodCatalog() {
        const blocks = document.querySelectorAll('.js-prod-catalog')
        if (!blocks.length) return

        blocks.forEach(block => {
            const heightBlock = block.offsetHeight
            const slides = block.querySelectorAll('.prod-catalog__slider-item')

            slides.forEach(slide => {
                slide.style.height = `${heightBlock}px`
            })
        })
    }

    prodCatalog()

    $('.js-banner-prod').slick({
        infinite: false,
        slidesToShow: 1,
        slidesToScroll: 1,
        dots: false,
        arrows: true,
        responsive: [{
            breakpoint: 991,
            settings: {
                dots: true,
                arrows: false
            }
        }]
    });

    $('.js-popular').slick({
        infinite: true,
        slidesToShow: 6,
        slidesToScroll: 1,
        dots: false,
        arrows: true,
        responsive: [
            {
                breakpoint: 991,
                settings: {
                    slidesToShow: 4,
                    rows: 2,
                    arrows: false
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 3,
                    rows: 2,
                    arrows: false
                }
            },
            {
                breakpoint: 567,
                settings: {
                    slidesToShow: 2,
                    rows: 2,
                    arrows: false
                }
            },
            {
                breakpoint: 350,
                settings: {
                    slidesToShow: 1,
                    rows: 2,
                    arrows: false
                }
            }
        ]
    });

    $('.js-card-product-slider-for').slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: true,
        dots: false,
        fade: true,
        asNavFor: '.js-card-product-slider-nav',

        responsive: [{
            breakpoint: 991,
            settings: {
                arrows: false,
                dots: true
            }
        }]
    });
    $('.js-card-product-slider-nav').slick({
        infinite: false,
        slidesToShow: 5,
        slidesToScroll: 1,
        asNavFor: '.js-card-product-slider-for',
        dots: false,
        arrows: false,
        centerMode: false,
        focusOnSelect: true
    });

    function previewPhotoSliderProductCard() {
        const slider = document.querySelector('.js-card-product-slider-nav')
        if (!slider) return

        const heightSlider = slider.offsetHeight
        const slides = slider.querySelectorAll('.slick-slide')
        const heightSlide = slides[0].offsetHeight
        let countSlides

        if (window.matchMedia("(max-width: 1400px)").matches) {
            countSlides = 3
        } else {
            countSlides = 4
        }

        if (slides.length > countSlides) {
            slides.forEach((itemSlide, index) => {
                slider.style.height = `${heightSlide}px`

                if (index === (countSlides - 1)) {
                    itemSlide.classList.add('card-product__slide-nav')

                    itemSlide.addEventListener('click', (event) => {
                        if (itemSlide.classList.contains('card-product__slide-nav')) {
                            itemSlide.classList.remove('card-product__slide-nav')
                            slider.style.height = `${heightSlider}px`
                        }
                    })
                }
            })
        }
    }

    // previewPhotoSliderProductCard()

    function filter() {
        const filter = document.querySelector('.catalog-page__left')
        let btnOpen = document.querySelector('.tg__btn-filter')

        if (!filter || !btnOpen) return

        const remove = () => {
            filter.classList.remove('active')
            // document.body.classList.remove('overfl')
        }

        let btnClass

        if (window.matchMedia("(max-width: 992px)").matches) {
            btnOpen = document.querySelector('.js-filter')
            btnClass = '.js-filter'
        } else {
            btnOpen = document.querySelector('.tg__btn-filter')
            btnClass = '.tg__btn-filter'
        }

        document.addEventListener('click', (event) => {
            const el = event.target

            if (!el.closest('.catalog-page__left') && !el.closest(`${btnClass}`) || el.closest('.js-close-filter')) {
                remove()
            } else {
                filter.classList.add('active')
                // document.body.classList.add('overfl')
            }
        })

        btnOpen.addEventListener('click', () => {
            filter.classList.add('active')
            // document.body.classList.add('overfl')
        })
    }

    filter()

    if ($(window).width() < 991) {
        $(".prod-catalog__slider .slick-track").mCustomScrollbar({
            axis: "x",
            theme: "dark-3",
            advanced: {
                autoExpandHorizontalScroll: 2
            }
        });
    }

    $('.down').click(function () {
        var $input = $(this).parent().find('input');
        var count = parseInt($input.val()) - 1;
        count = count < 1 ? 1 : count;
        $input.val(count);
        $input.change();
        return false;
    });
    $('.up').click(function () {
        var $input = $(this).parent().find('input');
        $input.val(parseInt($input.val()) + 1);
        $input.change();
        return false;
    });

    $(".polzunok-5").slider({
        min: 0,
        max: 1200,
        values: [300, 11870],
        range: true,
        animate: true,
        slide: function slide(event, ui) {
            $(".polzunok-input-5-left").val(ui.values[0]);
            $(".polzunok-input-5-right").val(ui.values[1]);
        }
    });
    $(".polzunok-input-5-left").val($(".polzunok-5").slider("values", 0));
    $(".polzunok-input-5-right").val($(".polzunok-5").slider("values", 1));
    $(document).focusout(function () {
        var input_left = $(".polzunok-input-5-left").val(),
            opt_left = $(".polzunok-5").slider("option", "min"),
            where_right = $(".polzunok-5").slider("values", 1),
            input_right = $(".polzunok-input-5-right").val(),
            opt_right = $(".polzunok-5").slider("option", "max"),
            where_left = $(".polzunok-5").slider("values", 0);
        if (input_left > where_right) {
            input_left = where_right;
        }
        if (input_left < opt_left) {
            input_left = opt_left;
        }
        if (input_left == "") {
            input_left = 0;
        }
        if (input_right < where_left) {
            input_right = where_left;
        }
        if (input_right > opt_right) {
            input_right = opt_right;
        }
        if (input_right == "") {
            input_right = 0;
        }
        $(".polzunok-input-5-left").val(input_left);
        $(".polzunok-input-5-right").val(input_right);
        $(".polzunok-5").slider("values", [input_left, input_right]);
    });
    $('.polzunok-5').draggable();

    $('.js-article-main').slick({
        slidesToShow: 3,
        slidesToScroll: 1,
        dots: false,
        arrows: true,
        responsive: [{
            breakpoint: 992,
            settings: {
                variableWidth: true,
                arrows: false
            }
        }]
    });

    $('.js-simple-text').slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        dots: false,
        arrows: true,
        infinite: false,
    });

    function sliderCell() {
        const jsSliderCell = document.querySelector('.js-slider-cell')
        if (!jsSliderCell) return

        const btn = jsSliderCell.querySelector('button')
        const listCells = jsSliderCell.querySelectorAll('.about-product__list-cell')
        let countElements = 4
        const hideElements = () => {
            listCells.forEach((listCell, index) => {
                if (index >= countElements) {
                    listCell.style.display = 'none'
                }
            })
            btn.textContent = `Показать еще ${listCells.length - countElements}`
        }

        hideElements()

        if (listCells.length > countElements) {
            btn.addEventListener('click', () => {
                if (!btn.classList.contains('open')) {
                    listCells.forEach((listCell, index) => {
                        if (index >= countElements) {
                            listCell.style.display = 'block'
                        }
                    })
                    btn.textContent = `Скрыть ${listCells.length - countElements}`
                    btn.classList.add('open')
                } else {
                    hideElements()
                    btn.classList.remove('open')
                }
            })
        } else {
            btn.style.display = 'none'
        }
    }

    sliderCell()

    function smoothView(btn, el, startHeight = 0) {

        if (!btn && !el) return

        let heightEl = el.offsetHeight + 2
        el.classList.add('not-active')
        el.style.height = `${startHeight}px`

        if (startHeight > 0) {
            if (heightEl < startHeight) {
                el.classList.remove('not-active')
                el.style.height = `${heightEl}px`
            }
        }

        const update = () => {
            el.style.height = 'auto'
            setTimeout(() => {
                heightEl = el.offsetHeight
                el.style.height = `${heightEl}px`
            }, 100)
        }

        btn.addEventListener('click', () => {
            if (el.classList.contains('not-active')) {
                el.classList.remove('not-active')
                el.style.height = `${heightEl}px`
            } else {
                el.classList.add('not-active')
                el.style.height = `${startHeight}px`
            }
        })

        let observer = new MutationObserver(mutationRecords => {
            update()
        })

        observer.observe(el, {
            childList: true,
            subtree: true,
            characterDataOldValue: true
        })
    }

    function videoSlider() {
        const videoSlider = document.querySelectorAll('.video-slider')

        if (!videoSlider.length) return

        videoSlider.forEach(itemVideoSlider => {
            const slider = itemVideoSlider.querySelector('.video-slider__slider')

            $(slider).slick({
                slidesToShow: 5,
                slidesToScroll: 1,
                dots: false,
                arrows: true,
                infinite: false,
                responsive: [
                    {
                        breakpoint: 1200,
                        settings: {
                            slidesToShow: 4,
                        }
                    },
                    {
                        breakpoint: 992,
                        settings: {
                            slidesToShow: 3,
                            autoplay: true,
                            autoplaySpeed: 2000,
                        }
                    },
                    {
                        breakpoint: 768,
                        settings: {
                            slidesToShow: 2.5,
                            autoplay: true,
                            autoplaySpeed: 2000,
                        }
                    },
                ]
            })
        })
    }

    videoSlider()

    function page() {
        const header = document.querySelector('.header')
        const notice = document.querySelector('.notice')

        if (!header) return

        const body = document.body

        if (notice) {
            const heightNotice = notice.offsetHeight
            body.style.paddingTop = `${header.offsetHeight + heightNotice}px`
            header.style.marginTop = `${heightNotice}px`
        } else {
            body.style.paddingTop = `${header.offsetHeight}px`
        }
    }

    page()

    function scrollHeader() {
        const header = document.querySelector('.header')

        if (!header) return

        if (window.matchMedia("(min-width: 992px)").matches) {
            const catalog = header.querySelector('.header__mn-catalog')
            const rows = header.querySelectorAll('.header__row')
            const logo = header.querySelector('.header__logo')
            const wrapperLinks = header.querySelector('.header__mn')
            const inner = header.querySelector('.header__mn-inner')

            const heightFirstRow = rows[0].offsetHeight
            const heightWrapperLinks = wrapperLinks.offsetHeight

            window.addEventListener('scroll', (event) => {
                const scrolled = window.pageYOffset ? window.pageYOffset : document.body.scrollTop;

                if (scrolled >= 200) {
                    header.classList.add('scroll-active')
                    logo.after(catalog)
                    rows[0].style.height = 0
                    wrapperLinks.style.height = 0
                    // document.querySelector('.header').style.zIndex = 100;
                    // document.querySelector('.overlay').style.opacity = 0;
                    // document.querySelector('.overlay').style.zIndex = -1;
                } else {
                    inner.prepend(catalog)
                    rows[0].style.height = `${heightFirstRow}px`
                    wrapperLinks.style.height = `${heightWrapperLinks}px`
                    header.classList.remove('scroll-active')
                    // if (ovrldByButton == true){
                    //     document.querySelector('.header').style.zIndex = 5000;
                    //     document.querySelector('.overlay').style.opacity = 0.5;
                    //     document.querySelector('.overlay').style.zIndex = 500;
                    // }
                }
            })
        } else {
            window.addEventListener('scroll', (event) => {
                const scrolled = window.pageYOffset ? window.pageYOffset : document.body.scrollTop;

                if (scrolled >= 10) {
                    header.classList.add('scroll-active-mob')
                } else {
                    header.classList.remove('scroll-active-mob')
                }
            })
        }
    }

    scrollHeader()

    // function catalogToggle() {
    //     const catalog = document.querySelectorAll('.header__mn-catalog')
    //     const jsHdBtn = document.querySelectorAll('.js-hd-btn')
    //     console.log(catalog)
    //     console.log(jsHdBtn)
    //     if (!catalog.length) return
    //
    //     catalog.forEach(itemCatalog => {
    //         const btn = itemCatalog.querySelector('.js-hd-btn')
    //
    //         btn.addEventListener('click', () => {
    //             itemCatalog.classList.toggle('open')
    //         })
    //     })
    // }
    //
    // catalogToggle()

    let ovrldByButton = false;

    document.addEventListener('click', (event) => {
        let el = event.target
        let catalog = document.querySelectorAll('.header__mn-catalog')
        if (el.closest('.header__mn-catalog')) {
            if (el.closest('.js-hd-btn')) {
                let btn = el.closest('.js-hd-btn')
                let catalog = btn.closest('.header__mn-catalog')
                catalog.classList.toggle('open')
                if (window.matchMedia("(min-width: 991px)").matches) {
                    if (catalog.classList.contains('open')) {
                        document.querySelector('.overlay').style.opacity = 0.5;
                        document.querySelector('.overlay').style.zIndex = 20;
                        ovrldByButton = true;
                    } else {
                        document.querySelector('.overlay').style.opacity = 0;
                        document.querySelector('.overlay').style.zIndex = -1;
                        ovrldByButton = false;
                    }
                }
                if (window.matchMedia("(max-width: 990px)").matches) {
                    if (catalog.classList.contains('open')) {
                        document.querySelector('body').style.overflow = "hidden";
                    } else {
                        document.querySelector('body').style.overflow = "unset";
                    }
                }
            }
        } else {
            catalog.forEach(itemCatalog => {
                itemCatalog.classList.remove('open')
                if (window.matchMedia("(min-width: 991px)").matches) {
                    document.querySelector('.overlay').style.opacity = 0;
                    document.querySelector('.overlay').style.zIndex = -1;
                    ovrldByButton = false;
                }
            })
        }
    })

    function ovrly() {
        if (window.matchMedia("(min-width: 991px)").matches) {
            let menu = document.querySelector('.header__mn-inner')
            let overlay = document.querySelector('.overlay')
            let header = document.querySelector('.header')

            menu.addEventListener('mouseenter', ()=>{
                if (ovrldByButton !== true) {
                    overlay.style.opacity = 0.5;
                    overlay.style.zIndex = 20;
                }
            })

            menu.addEventListener('mouseleave', ()=>{
                if (ovrldByButton !== true) {
                    overlay.style.opacity = 0;
                    overlay.style.zIndex = -1;
                }
            })
        }
    }
    ovrly()

    function faq() {
        const faq = document.querySelector('.faq')

        if (!faq) return

        const blocksQuestion = faq.querySelectorAll('.faq__block-question')

        blocksQuestion.forEach(itemBlock => {
            const head = itemBlock.querySelector('.faq__head-question')
            const body = itemBlock.querySelector('.faq__body-question')

            smoothView(head, body)

            head.addEventListener('click', () => {
                itemBlock.classList.toggle('active')
            })
        })
    }

    faq()

    function cardProduct() {
        const cardProduct = document.querySelector('.card-product')

        if (!cardProduct) return
        if( cardProduct.classList.contains('none')) return
        const name = cardProduct.querySelector('.card-product__info > h1').textContent
        const srcImage = cardProduct.querySelector('.card-product__slider-for-inner > img').getAttribute('src')
        let btnAddCard,
            nowPrice,
            oldPrice,
            blockColors

        if (cardProduct.querySelector('.komplect_offer')) {
            btnAddCard = cardProduct.querySelector('.card-product__info-tabs-tbl-btn > .to_series')
            nowPrice = cardProduct.querySelector('.card-product__info-tabs-tbl-pr').textContent
            oldPrice = undefined
            blockColors = cardProduct.querySelector('.card-product__info-colors-list')
        } else {
            btnAddCard = cardProduct.querySelector('.card-product__info-bt > .to_cart')
            if (!nowPrice) {
                nowPrice = cardProduct.querySelector('.card-product__info-val-now').textContent
            } else {
                nowPrice = ''
            }
            oldPrice = cardProduct.querySelector('.card-product__info-val-old')
            blockColors = undefined
        }

        let clonedBtnAddCard
        if (btnAddCard) {
            clonedBtnAddCard = btnAddCard.cloneNode(true)
        } else {
            const btnQuickOrder = cardProduct.querySelector('.card-product__info-bt > .order_cart')
            if (btnQuickOrder) {
                clonedBtnAddCard = btnQuickOrder.cloneNode(true)
            }
        }

        let valueOldPrice = undefined
        if (oldPrice) {
            valueOldPrice = oldPrice.textContent
        } else {
            valueOldPrice = ''
        }
        const addColors = () => {
            if (blockColors) {
                    const flyingProductCard = document.querySelector('.flying-product-card')
                    const name = flyingProductCard.querySelector('.flying-product-card__name')
                    const cloneNode = blockColors.cloneNode(true)
                    const wrapperColors = document.createElement('div')

                    flyingProductCard.append(wrapperColors)
                    wrapperColors.classList.add('flying-product-card__block-colors')
                    wrapperColors.append(cloneNode)

                    name.after(wrapperColors)
            }
        }

        const valideteOldPrice = () => {
            if (oldPrice) {
                return valueOldPrice
            } else {
                return ''
            }
        }

        document.body.insertAdjacentHTML('afterbegin', `
            <div class="flying-product-card">
                <div class="container">
                    <div class="flying-product-card__block-image">
                        <img src="${srcImage}" class="flying-product-card__image" alt="">
                    </div>
                    <span class="flying-product-card__name">${name}</span>
                    <!-- flying-product-card__block-colors -->
                    <div class="flying-product-card__block-price">
                        <span class="flying-product-card__current-price">${nowPrice}</span>
                        <span class="flying-product-card__old-price">${valideteOldPrice()}</span>
                    </div>
                </div>
            </div>
        `)

        addColors()

        const fPC = document.querySelector('.flying-product-card')
        const fPCContainer = fPC.querySelector('.container')
        fPCContainer.append(clonedBtnAddCard)

        document.addEventListener('scroll', () => {
            if (window.pageYOffset > 900) {
                fPC.classList.add('active')
            } else {
                fPC.classList.remove('active')
            }
        })

        if (window.matchMedia("(min-width: 992px)").matches) {

            const infoColorsLists = document.querySelectorAll('.card-product__info-colors-list')
            if (infoColorsLists.length) {
                infoColorsLists.forEach(infoColorsList => {
                    const infoColorItems = infoColorsList.querySelectorAll('.card-product__info-colors-list-item')
                    //infoColorItems[0].classList.add('active')
                })
            }

            document.addEventListener('click', (event) => {
                const el = event.target

                if (el.closest('.card-product__info-colors-list-item')) {
                    const infoColorItem = el.closest('.card-product__info-colors-list-item')
                    const input = infoColorItem.querySelector('input')
                    const infoColorItems = document.querySelectorAll('.card-product__info-colors-list-item')

                    if (infoColorItems.length) {
                        infoColorItems.forEach((infoColorItem, index) => {
                            infoColorItem.classList.remove('active')
                        })
                    }

                    infoColorItem.classList.add('active')

                    setTimeout(() => {
                        const infoColorItems = document.querySelectorAll('.card-product__info-colors-list-item')

                        infoColorItems.forEach(item => {
                            const itemInput = item.querySelector('input')

                            if (itemInput.id === input.id) item.classList.add('active')
                        })
                    }, 1000)
                }
            })
        }
    }

    if (window.matchMedia("(min-width: 992px)").matches) {
        cardProduct()

        const footer = document.querySelector('.footer')
        const flyingProductCard = document.querySelector('.flying-product-card')
        if (flyingProductCard && footer) {
            footer.style.paddingBottom = `${flyingProductCard.offsetHeight}px`
        }
    }

    function showMoreText() {
        const abText = document.querySelectorAll('.ab__text')

        if (!abText.length) return

        abText.forEach(itemAbText => {
            const blockText = itemAbText.querySelector('.ab__tx')
            const btn = itemAbText.querySelector('.js-ab-btn')
            const btnText = btn.querySelectorAll('span')[0]
            smoothView(btn, blockText, 327)

            btn.addEventListener('click', () => {
                btn.classList.toggle('active')
                if (btn.classList.contains('active')) {
                    btnText.innerText = 'Скрыть'
                } else {
                    btnText.innerText = 'Показать еще'
                }
            })
        })
    }

    showMoreText()

    function showMoreVideo() {
        let rowHeight = $( '.video-spoiler__spoiler a' ).height() + 8;

        if (!rowHeight) return
        const spoiler = document.querySelector('.video-spoiler__spoiler');
        const link = document.querySelector('.video-spoiler__link');

        const btn = document.querySelector('.button-spoiler')
        smoothView(btn, spoiler, rowHeight)

        btn.addEventListener('click', () => {
            btn.classList.toggle('active')
            if (btn.classList.contains('active')) {
                link.style.display = 'block';
            } else {
                link.style.display = 'none';
            }
        })
    }

    showMoreVideo()

    function youTube() {
        const remodalWrapper = document.querySelectorAll('.remodal-wrapper')

        if (!remodalWrapper.length) return

        remodalWrapper.forEach(itemModal => {
            const video = itemModal.querySelector('[data-remodal-video]')
            if (video) {
                const tag = document.createElement('script')

                tag.src = "https://www.youtube.com/iframe_api"
                const firstScriptTag = document.getElementsByTagName('script')[0]
                firstScriptTag.parentNode.insertBefore(tag, firstScriptTag)

                function script() {
                    const id = video.getAttribute('data-remodal-video')
                    const player = new YT.Player(video, {
                        height: "100%",
                        width: "100%",
                        videoId: id,
                        events: {
                            onReady: targetPauseVideo
                        }
                    })

                    function targetPauseVideo() {
                        const closeBtn = itemModal.querySelector('.remodal-close')

                        if (closeBtn) {
                            closeBtn.addEventListener('click', () => player.pauseVideo())
                        }

                        document.addEventListener('click', (event) => {
                            if (event.target.closest('.remodal-wrapper') && !event.target.closest('.remodal--video')) {
                                player.pauseVideo()
                            }
                        })
                    }
                }

                setTimeout(function check() {
                    if (YT) {
                        script()
                    } else setTimeout(() => check(), 1500)
                }, 1500);
            }
        })
    }

    // youTube()

        function kinescope() {
        const remodalWrapper = document.querySelectorAll('.remodal-wrapper')

        if (!remodalWrapper.length) return

        remodalWrapper.forEach(itemModal => {
            const video = itemModal.querySelector('[data-remodal-video]')
            if (video) {
                const tag = document.createElement('script')

                tag.src = "https://www.youtube.com/iframe_api"
                const firstScriptTag = document.getElementsByTagName('script')[0]
                firstScriptTag.parentNode.insertBefore(tag, firstScriptTag)

                function script() {
                    const id = video.getAttribute('data-remodal-video')
                    const player = new YT.Player(video, {
                        height: "100%",
                        width: "100%",
                        videoId: id,
                        events: {
                            onReady: targetPauseVideo
                        }
                    })

                    function targetPauseVideo() {
                        const closeBtn = itemModal.querySelector('.remodal-close')

                        if (closeBtn) {
                            closeBtn.addEventListener('click', () => player.pauseVideo())
                        }

                        document.addEventListener('click', (event) => {
                            if (event.target.closest('.remodal-wrapper') && !event.target.closest('.remodal--video')) {
                                player.pauseVideo()
                            }
                        })
                    }
                }

                setTimeout(function check() {
                    if (YT) {
                        script()
                    } else setTimeout(() => check(), 1500)
                }, 1500);
            }
        })
    }

    function smoothScrolling() {
        const anchors = document.querySelectorAll('[data-smooth-scrolling*="#"]')

        if (!anchors.length) return

        anchors.forEach(anchor => {
            anchor.addEventListener('click', (event) => {
                event.preventDefault()

                const blockID = anchor.getAttribute('data-smooth-scrolling').substr(1)

                document.querySelector(`[data-smooth-scrolling="${blockID}"]`).scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                })
            })
        })
    }

    smoothScrolling()

    function fancyboxYoutube() {
        const dataFancyboxs = document.querySelectorAll('[data-fancybox]')
        if (!dataFancyboxs.length) return

        jQuery(document).ready(function ($) {
            $("[data-fancybox]").fancybox({
                helpers: {
                    media: true
                },
                youtube: {
                    autoplay: 1,
                    start: 0
                }
            });
        });

        // dataFancyboxs.forEach(dataFancybox => {
        //     dataFancybox.bind("[data-fancybox]", {
        //       Html: {
        //         video: {
        //           autoplay: true,
        //         },
        //       },
        //     });
        // })
    }

    fancyboxYoutube()

    function fancyTumbs() {
        const dataFancyboxs = document.querySelectorAll('[data-fancybox]')
        if (!dataFancyboxs.length) return

        jQuery(document).ready(function ($) {
            $('[data-fancybox]').fancybox({
                thumbs: {
                    autoStart: true,
                    axis: 'x',
                    type: "modern",
                }
            });
        });
    }
    fancyTumbs();

    function scrollToTabs() {
        const link = document.querySelector('.card-product__info-tabs-link')
        const wrapperTabs = document.querySelector('.card-product__descr')
        const linkVideo = document.querySelector('.card-product__info-link-video')

        if (wrapperTabs) {
            const li = document.querySelectorAll('.card-product__descr .tabs > li')
            const tabsContent = document.querySelectorAll('.card-product__descr .tabs_container > .tab_content')

            const scrollBlockTabs = () => {
                wrapperTabs.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center'
                })
            }

            const getIdLi = (word) => {
                let liId = 0
                li.forEach((itemLi, index) => {
                    const text = itemLi.textContent
                    if (text === word) {
                        liId = itemLi.getAttribute('id')
                    }
                })

                return liId
            }

            const activeTab = (liId) => {
                li.forEach((itemLi, index) => {
                    const tabsContentId = tabsContent[index].getAttribute('data-tab')
                    if (liId === tabsContentId) {
                        itemLi.classList.add('active')
                        itemLi.classList.add('current')
                        tabsContent[index].classList.add('active')
                    } else {
                        itemLi.classList.remove('active')
                        itemLi.classList.remove('current')
                        tabsContent[index].classList.remove('active')
                    }
                })
            }

            if (linkVideo) {
                linkVideo.addEventListener('click', (event) => {
                    event.preventDefault()
                    const liId = getIdLi('Видео')

                    if (liId !== 0) {
                        activeTab(liId)
                        scrollBlockTabs()
                    }
                })
            }

            if (link) {
                $(document).on("click", '.card-product__info-tabs-link', function(event){
                    event.preventDefault()
                    const liId = getIdLi('Характеристики')

                    if (liId !== 0) {
                        activeTab(liId)
                        scrollBlockTabs()
                    }
                })
            }
        }
    }

    scrollToTabs()

    function aboutFormAll() {
        const aboutFormAll = document.querySelector('.about-form__all')

        if (!aboutFormAll) return

        const ORDER_PROP_4 = aboutFormAll.querySelector('[name="ORDER_PROP_4"]')
        const ORDER_PROP_5 = aboutFormAll.querySelector('[name="ORDER_PROP_5"]')

        const choiceDelivery = aboutFormAll.querySelector('.about-form__all-choice--delivery')
        const choicePickup = aboutFormAll.querySelector('.about-form__all-choice--pickup')

        if (choiceDelivery && choicePickup) {
            if (ORDER_PROP_4 && ORDER_PROP_5) {

                const inputChoiceDelivery = choiceDelivery.querySelector('input')
                const inputChoicePickup = choicePickup.querySelector('input')

                const block_ORDER_PROP_4 = ORDER_PROP_4.closest('.about-form__row')
                const block_ORDER_PROP_5 = ORDER_PROP_5.closest('.about-form__row')

                const hide = () => {
                    block_ORDER_PROP_4.style.display = 'none'
                    block_ORDER_PROP_5.style.display = 'none'
                    ORDER_PROP_4.removeAttribute('required')
                    ORDER_PROP_5.removeAttribute('required')
                    ORDER_PROP_4.style.border = '1px solid #F6F7F9'
                    ORDER_PROP_5.style.border = '1px solid #F6F7F9'
                }

                const show = () => {
                    block_ORDER_PROP_4.style.display = 'block'
                    block_ORDER_PROP_5.style.display = 'block'
                    ORDER_PROP_4.setAttribute('required', '')
                    ORDER_PROP_5.setAttribute('required', '')
                }

                if (inputChoiceDelivery.hasAttribute('checked')) {
                    show()
                } else {
                    hide()
                }

                choiceDelivery.addEventListener('click', () => {
                    show()
                })

                choicePickup.addEventListener('click', () => {
                    hide()
                })
            }
        }
    }

    aboutFormAll()

    function tg() {
        const mainTg = document.querySelector('.tg')

        if (!mainTg) return

        const list = mainTg.querySelector('.tg__list')
        const listItems = list.querySelectorAll('.tg__list-item:not(.js-tg-all)')
        const chechBoxs = list.querySelectorAll('.filter__range-it')
        const btnMore = mainTg.querySelector('.js-tg-all')

        let limitListItems = 0

        if (window.matchMedia("(max-width: 991px)").matches) {
           limitListItems = 3

            if (chechBoxs.length) {
                chechBoxs.forEach(chechBox => {
                    const clonedChechBox = chechBox.cloneNode(true)
                    list.after(clonedChechBox)
                    chechBox.remove()
                })
            }
        } else {
            limitListItems = 9
        }

        if (listItems.length > limitListItems && btnMore) {
            const remains = listItems.length - limitListItems
            limitListItems = limitListItems - 1
            btnMore.style.display = 'inline-block'
            btnMore.textContent = `Еще ${remains}`

            listItems.forEach((listItem, index) => {
                if (index > limitListItems) {
                    listItem.style.display = 'none'
                }
            })

            btnMore.addEventListener('click', () => {
                if (!btnMore.classList.contains('btn-show')) {
                    listItems.forEach((listItem, index) => {
                        if (index > limitListItems) {
                            listItem.style.display = 'block'
                        }
                    })
                    btnMore.classList.add('btn-show')
                    btnMore.textContent = `Скрыть`
                } else {
                    listItems.forEach((listItem, index) => {
                        if (index > limitListItems) {
                            listItem.style.display = 'none'
                        }
                    })
                    btnMore.classList.remove('btn-show')
                    btnMore.textContent = `Еще ${remains}`
                }
            })
        }
    }

    tg()

    function sidebar() {
        const sidebar = document.querySelector('[data-sidebar="sidebar"]')
        const blackout = document.querySelector('[data-blackout="blackout"]')

        if (!sidebar) return
        if (!blackout) return

        document.addEventListener('click', (event) => {
            const el = event.target

            if (el.closest('[data-sidebar="sidebar"]')) {
                const elSidebar = el.closest('[data-sidebar="sidebar"]')
                if (el.closest('[data-sidebar="close"]')) {
                    elSidebar.classList.remove('active')
                    blackout.classList.remove('active')
                    document.body.style.overflowY = 'scroll'
                }
            } else  if (el.closest('.card-product__info-in-item--nested')) {
                sidebar.classList.add('active')
                blackout.classList.add('active')
                document.body.style.overflowY = 'hidden'
            } else {
                sidebar.classList.remove('active')
                blackout.classList.remove('active')
                document.body.style.overflowY = 'scroll'
            }
        })
    }

    sidebar()

    window.onclick = function(event) {
        if (!event.target.matches('.header__contacts-link')) {

            var dropdowns = document.getElementsByClassName("dropdown-content");
            var i;
            for (i = 0; i < dropdowns.length; i++) {
                var openDropdown = dropdowns[i];
                if (openDropdown.classList.contains('show')) {
                    openDropdown.classList.remove('show');
                }
            }
        }
    }
});
function callButton() {
    document.getElementById("myDropdown").classList.toggle("show");
};
