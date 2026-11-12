var antiCusel = 0;

$(document).ready(function(){
     var $btn = $(`[data-key="0"]`); // замените на ваш класс

  if ($btn.length) {
    setTimeout(function() {
 
    if (window.matchMedia('(max-width: 991px)').matches) {
         $('.js-prod-catalog2').slick('unslick');

            prodCatalog2();
            
    }
        $('.js-prod-catalog2').slick('slickUnfilter');
        const filterValue = 0;
        $(`[data-tab="${filterValue}"]`).addClass("on_card");
        $(`[data-tab="${filterValue}"]`).parents('.slick-slide').addClass("on_card");
        $(this).toggleClass("active");
        
        // if (window.matchMedia('(min-width: 991px)').matches) {
        $('.js-prod-catalog2').slick('slickFilter', '.on_card');
        // }
       
//  filterSlider('.on_card');
//   $btn.trigger('click');
}, 1000);
 }
     $(document).on('click','.tab', function() {
       
        $('.js-prod-catalog2').slick('slickUnfilter');
        $('.js-prod-catalog2').slick('unslick');

        //  $('.js-prod-catalog2').slick();
        prodCatalog2();
         
        $(".card").removeClass("on_card");
        $(".card").parents('.slick-slide').removeClass("on_card");
        $(".tab").removeClass("active");
        const filterValue = $(this).data("key");
        $(`[data-tab="${filterValue}"]`).toggleClass("on_card");
        $(`[data-tab="${filterValue}"]`).parents('.slick-slide').addClass("on_card");
        $(this).toggleClass("active");
       
        $('.js-prod-catalog2').slick('slickFilter', '.on_card');
		 
        
      
        // filterSlider('.on_card');
     })
}
)
    function prodCatalog2() {
    if (window.matchMedia('(min-width: 991px)').matches) {
       $('.js-prod-catalog2').slick({
            infinite: false,
            slidesToShow: 3,
            slidesToScroll: 1,
            dots: false,
            arrows: true,
            
        });
    }
    if (window.matchMedia('(max-width: 991px)').matches) {
         $('.js-prod-catalog2').slick({
            infinite: false,
            slidesToShow: 2,
            slidesToScroll: 1,
            dots: false,
            arrows: true,
            
        });
    }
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
function filterSlider(filter) {
   
    $('.js-prod-catalog2').slick('slickFilter', filter);
    // $('.js-prod-catalog2').slick('slickFilter', function() {
    //   return $('[data-filter="'+filter+'"]', this).length === 1;
    // });
  }
function smoothView(btn, el, startHeight = 0) {

    if (!btn && !el) return

    const add = () => {
        btn.classList.add('not-active')
        el.classList.add('not-active')
    }

    const remove = () => {
        btn.classList.remove('not-active')
        el.classList.remove('not-active')
    }

    let heightEl = el.offsetHeight
    add()
    el.style.height = `${startHeight}px`

    if (startHeight > 0) {
        if (heightEl < startHeight) {
            remove()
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
            remove()
            el.style.height = `${heightEl}px`
        } else {
            add()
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
function mTags() {
    const mains = document.querySelectorAll('[data-m-tags="main"]')

    if (!mains.length) return

    mains.forEach(main => {
        const list = main.querySelector('[data-m-tags="list"]')
        const widthList = list.offsetWidth
        const liIs = list.querySelectorAll('a')
        const btnMore = main.querySelector('[data-m-tags="btn-more"]')
        // const btnMoreText = btnMore.querySelector('[data-m-tags="btn-more-text"]')
        let allWidthLiIs = 0
        let heightLi = 0

        if (liIs.length) {
            heightLi = liIs[0].offsetHeight + 4

            liIs.forEach(li => {
                allWidthLiIs = allWidthLiIs + li.offsetWidth
            })

            if (allWidthLiIs > widthList) {
                btnMore.style.display = 'flex'
                smoothView(btnMore, list, heightLi)

                btnMore.addEventListener('click', () => {
                    if (!btnMore.classList.contains('not-active')) {
                        $(btnMore).addClass('active');
                        // btnMoreText.textContent = 'Скрыть'
                    } else {
                        $(btnMore).removeClass('active');
                        // btnMoreText.textContent = 'Показать еще'
                    }
                })
            } else {
                btnMore.style.display = 'none'
            }
        }
    })
}
$(document).ready(function () {
    mTags();
})
$(function(){
    $(".uniform").initUnuform();
    b_loaded();

    //показать еще. Клиенты
    $(document).on('click','#ajax_client', function() {
        $.post($(this).attr('href'), {ajax:"Y"}, function(data) {
            $(".load-more").remove();
            $('.ajax_client').children().remove();
            $('.ajax_client').append($(data).find('.ajax_client').html());
        });
        return false;
    });

    $(document).on('click','.check-store', function() {
            $('input[name="arrFilter_226_3809617268"]').click();
            setTimeout(() => {
                $('input[id="set_filter"]').click();
            }, 1000);
    });
    if(!$('input[name="arrFilter_551_1767913190"]').length){
        $('label[data-role="label_arrFilter_551_17679131901"]').css('display','none');
    }
    $(document).on('click','.check-legko', function() {
            $('input[name="arrFilter_551_1767913190"]').click();
            setTimeout(() => {
                $('input[id="set_filter"]').click();
            }, 1000);
    });

    $(document).on('click','.check-room', function() {
        $('input[name="arrFilter_411_351873914"]').click();
        setTimeout(() => {
            $('input[id="set_filter"]').click();
        }, 1000);
    });

    $(document).on('click','.check-video', function() {
        $('input[name="arrFilter_513_106554667"]').click();
        setTimeout(() => {
            $('input[id="set_filter"]').click();
        }, 1000);
    });

    $(document).ready(function() {
        if ($('.catalog-page__left input[name="arrFilter_226_3809617268"]').length == 0) {
            $('label[data-role="label_arrFilter_142_22949585031"]').hide();
        }
        if ($('.catalog-page__left input[name="arrFilter_411_351873914"]').length == 0) {
            $('label[data-role="label_arrFilter_142_22949585032"]').hide();
        }
        if ($('.catalog-page__left input[name="arrFilter_513_106554667"]').length == 0) {
            $('label[data-role="label_arrFilter_142_22949585033"]').hide();
        }
    });

    //element. select model
    $('body').on('click','.js-select-model', function() {
        window.location.href = $(this).attr('data-rel');
    });

    //поиск по товарам
    $(document).on("keyup focus", '[data-main-search-input]', function () {
        let value = $(this).val();
        if(value.length > 0) {
            $('.search-container').load('/local/inc/ajax/search.php', {'name': value});
            const headerSearch = document.querySelector('.header__search')
            headerSearch.classList.add('open')
        }
    });

    //Подгрузить ТП по цвету

    $(document).on('click','.too_off', function() {
        const accordionItems = document.querySelectorAll('.accordion__item')
        const accordionItemsOpenArr = []
        const cvet= $(this).find('input').attr('id');
// alert($(this).find('input').attr('id'));
        if (accordionItems.length) {
            accordionItems.forEach((accordionItem, index) => {
                // $(accordionItem).find('a').attr('data-cvet', cvet);
                if(  $(accordionItem).find('.accordion__title').hasClass('accordion-active')){

                    accordionItemsOpenArr.push($(accordionItem).attr('id'));
                }
            })
        }
        $(".ajax_goods_ls").attr('data-cvet', cvet);
        $.post($(this).attr('data-color'), {ajax:"Y"}, function(data) {
            // $('.onload_offer').replaceWith($(data).find('.onload_offer').html());
            // $('html,body').stop().animate({ scrollTop: $('#skroll').offset().top }, 1000);
            // $('.onload_offer').replaceWith('<div class="card-product onload_offer">'+ $(data).find('.onload_offer').html() + '</div>');
            $('.cvet_offer').replaceWith('<div class="card-product__info-colors cvet_offer">'+ $(data).find('.cvet_offer').html() + '</div>');
            $('.photo_offer').replaceWith('<div class="card-product__slider js-card-product-slider photo_offer">'+ $(data).find('.photo_offer').html() + '</div>');


            $('.komplect_offer').replaceWith('<div class="card-product__info-tabs-inner komplect_offer">'+ $(data).find('.komplect_offer').html() + '</div>');
            // console.log();


            
            if ($(data).find('.onload_offer .accordion__item').length) {
                $(data).find('.onload_offer .accordion__item').each(function( index ) {
                    let attr_id = $(this).attr('id');
                    // console.log('attr_id', attr_id);
                    $('.onload_offer .accordion__item#'+attr_id).find('.onload_offer').html($(this).find('.onload_offer').html());
                })
            }

            if($(document).find('.card-product__tools-favor').length > 0) {
                $('.card-product__tools-favor').on('click', function (e) {
                    var favorID = $(this).attr('data-item');
                    if ($(this).hasClass('active')) {
                        var doAction = 'delete'
                        $('.fav_page').find('.card-product__tools-favor[data-item="' + favorID + '"]').parents('.cat_list').remove() // Моментальное удаление, если мы на странице избранного
                    } else {
                        var doAction = 'add';
                    }
                    addFavorite(favorID, doAction);
                });
            }
            if($(document).find('.card-product__tools-compar').length > 0) {
                $('.card-product__tools-compar').on('click', function (e) {
                    var favorID = $(this).attr('data-item');
                    if ($(this).hasClass('active')) {
                        var doAction = 'delete'
                        $('.compare').find('.card-product__tools-compar[data-item="' + favorID + '"]').parents('.cat_list').remove() // Моментальное удаление, если мы на странице избранного
                    } else {
                        var doAction = 'add';
                    }
                    addCompare(favorID, doAction);
                });
            }

            var activeTab = $('.ajax_goods_ls.active:visible').first();
            if (!activeTab.length) {
                activeTab = $('.ajax_goods_ls.active').first();
            }
            if ($('#toot').length && activeTab.length) {
                activeTab.trigger('click');
            }

            // setTimeout(() => {
            //     dropDownList(accordionItemsOpenArr )
            // }, 1000)
        });
        return false;
    });
   $(document).on('click','.compare_delit', function() {
         addCompare("","delete");
         setTimeout(() => {
   window.location.reload(1);
}, 2000);
    })

    $(document).on('change','#allprop', function() {
        $(".hide").toggleClass("displaynone");
    })
    

    $(document).on('click','.foto_off', function() {
        $.post($(this).attr('data-color'), {ajax:"Y"}, function(data) {
            $('.cvet_offer').replaceWith('<div class="card-product__info-colors cvet_offer">'+ $(data).find('.cvet_offer').html() + '</div>');
            $('.photo_offers').replaceWith('<div class="js-card-product-slider-for photo_offers">'+ $(data).find('.photo_offers').html() + '</div>');
            $('.offer-mini').replaceWith('<div class="js-card-product-slider-nav offer-mini">'+ $(data).find('.offer-mini').html() + '</div>');
            $('.price-color').replaceWith('<div class="card-product__fix  price-color">'+ $(data).find('.price-color').html() + '</div>');
            $('.price1-color').replaceWith('<div class="card-product__info-tabs-tbl-row  price-color1">'+ $(data).find('.price-color1').html() + '</div>');
            $('.price2-color').replaceWith('<div class="card-product__info-colors tw price2-color">'+ $(data).find('.price2-color').html() + '</div>');
        });
        return false;
    });

    // $(document).on('click','.accordion__title', function(e) {
    //     e.preventDefault();
    //     var $this = $(this);
    //
    //     if (!$this.hasClass("accordion-active")) {
    //         $(".accordion__content").slideUp(400);
    //         $(".accordion__title").removeClass("accordion-active");
    //     }
    //
    //     $this.toggleClass("accordion-active");
    //     $this.next().slideToggle();
    // });
    let tmpCallback
    function dropDownList() {
        const accordionItems = document.querySelectorAll('.accordion__item')

        if (!accordionItems.length) return

        let allHeight = []

        accordionItems.forEach((accordionItem, index) => {
            const content = accordionItem.querySelector('.accordion__content')
            const title = accordionItem.querySelector('.accordion__title')
            const attr_id = $(accordionItem).attr('id');
            if(content){
                content.style.display = 'block'}

            accordionItem.setAttribute('data-accordion-title-index', index)

            const btn = accordionItem.querySelector('.load-more')
            let insideBtn
            if (btn) {
                insideBtn = btn.querySelector('.button')
            }
            if (!insideBtn && !document.querySelectorAll('.card-product__pr-links-item').length) {
                 if(content)
                allHeight.push(content.offsetHeight)
            } else if (!insideBtn) {
                if(content)
                    allHeight.push(content.offsetHeight + 70)
            } else {
                 if(content)
                allHeight.push(content.offsetHeight)
            }


            if (index != 0) {
                 if(content){
                content.style.height = 0
                content.classList.add('not-active')
                title.classList.remove('accordion-active')
                 }
            } else {
                 if(content){
                content.style.height = `${allHeight[index]}px`
                content.classList.remove('not-active')
                title.classList.add('accordion-active')
                 }
            }

        })


        if(tmpCallback) document.removeEventListener('click', tmpCallback)

        tmpCallback = (event) => {
            const el = event.target

            const item = el.closest('.accordion__item')
            const title = el.closest('.accordion__title')

            if (el.closest('.card-product__pr-links-item')) {
                const tab = el.closest('.card-product__pr-links-item')
                const tabId = tab.getAttribute('href').replace(/^.|.$/g,"")
                accordionItems.forEach((accordionItem, index) => {
                    const accordionItemId = accordionItem.getAttribute('id')

                    if (tabId === accordionItemId) {
                        const content = accordionItem.querySelector('.accordion__content')
                        const title = accordionItem.querySelector('.accordion__title')
                        title.classList.add('accordion-active')
                        content.classList.remove('not-active')
                        content.style.height = `${allHeight[index]}px`
                    }
                })
            }

            if (el.closest('.accordion__item') && el.closest('.accordion__title')) {
                const content = item.querySelector('.accordion__content')
                if (!title.classList.contains('accordion-active')) {
                    title.classList.add('accordion-active')
                    content.classList.remove('not-active')
                    const mainAccordionItemId = item.getAttribute('id')
                    const currentIndex = item.getAttribute('data-accordion-title-index')

                    accordionItems.forEach((accordionItem, index) => {
                        const accordionItemId = accordionItem.getAttribute('id')
                        $(accordionItem).find('.accordion__content').show();

                        if (accordionItemId) {
                            if (mainAccordionItemId === accordionItemId) {
                                content.style.height = `${allHeight[index]}px`
                            }
                        } else {
                            content.style.height = `${allHeight[currentIndex]}px`
                        }
                    })
                } else {
                    content.style.height = 0
                    content.classList.add('not-active')
                    title.classList.remove('accordion-active')
                }
            }

            if (el.closest('.accordion__item') && el.closest('.load-more')) {
                const content = item.querySelector('.accordion__content')
                const itemIndex = item.getAttribute('data-accordion-title-index')
                content.style.height = `auto`
                setTimeout(() => {
                    const newHeightContent = content.offsetHeight + 70
                    allHeight[itemIndex] = newHeightContent
                    content.style.height = `${newHeightContent}px`
                }, 500)
            }
        }
        document.addEventListener('click', tmpCallback)
    }

    dropDownList()

    $(document).on('click','.down', function() {
        var $input = $(this).parent().find('input');
        var count = parseInt($input.val()) - 1;
        count = count < 1 ? 1 : count;
        $input.val(count);
        $input.change();
        return false;
    });

    $(document).on('click','.up', function() {
        var $input = $(this).parent().find('input');
        $input.val(parseInt($input.val()) + 1);
        $input.change();
        return false;
    });

    function previewImage() {
        const itemImg = document.querySelectorAll('[data-preview-product="main"]')

        if (!itemImg.length) return

        itemImg.forEach(elImg => {
            const img = elImg.querySelector('[data-preview-product="image"]')
            const wrapperPreview = elImg.querySelector('[data-preview-product="wrapper-preview"]')

            if (!wrapperPreview) return

            const imgPreview = wrapperPreview.querySelectorAll('[data-preview-product-image]')

            wrapperPreview.style.gridTemplateColumns = `repeat(${imgPreview.length}, 1fr)`
            img.setAttribute('src', imgPreview[0].getAttribute('data-preview-product-image'))

            imgPreview.forEach(itemImgPreview => {
                itemImgPreview.addEventListener('mouseover', (event) => {
                    img.setAttribute('src', itemImgPreview.getAttribute('data-preview-product-image'))
                })
            })

            elImg.addEventListener('mouseout', () => {
                img.setAttribute('src', imgPreview[0].getAttribute('data-preview-product-image'))
            })
        })
    }
    if (window.matchMedia("(min-width: 992px)").matches) {
        previewImage()
    }

    function mobSlideImage() {
        const itemImg = document.querySelectorAll('[data-preview-product="main"]')

        if (!itemImg.length) return

        itemImg.forEach(elImg => {
            const itemDots = elImg.nextElementSibling.querySelectorAll('li');

            if (!itemDots.length) return

            const img = elImg.querySelector('[data-preview-product="image"]')
            const wrapperPreview = elImg.querySelector('[data-preview-product="wrapper-preview"]')

            if (!wrapperPreview) return

            const imgPreview = wrapperPreview.querySelectorAll('[data-preview-product-image]')
            let i = 0;
            img.setAttribute('src', imgPreview[0].getAttribute('data-preview-product-image'))
            itemDots[0].classList.add('slick-active')

            let x;
            img.addEventListener('touchstart', e => x = e.changedTouches[0].clientX);
            let inswipe = 0;
            img.addEventListener('touchend', e => e.changedTouches[0].clientX - x < -20 && swipeLeft());
            img.addEventListener('touchend', e => e.changedTouches[0].clientX - x > 20 && swipeRight());

            async function swipeLeft() {
                if (inswipe == 1 || i >= 6) {
                    return
                }
                inswipe = 1;
                if (imgPreview[++i]) {
                    img.style.opacity = 1;
                    do {
                        img.style.opacity = Number(img.style.opacity) - 0.05;
                        await new Promise(function(s) { setTimeout(s, 10); });
                    } while (img.style.opacity > 0.5);
                    img.setAttribute('src', imgPreview[i].getAttribute('data-preview-product-image'))
                    itemDots[i-1].classList.remove('slick-active')
                    itemDots[i].classList.add('slick-active')
                    do {
                        img.style.opacity = Number(img.style.opacity) + 0.05;
                        await new Promise(function(s) { setTimeout(s, 10); });
                    } while (img.style.opacity < 1);
                } else {
                    i--
                }
                inswipe = 0;
            }
            async function swipeRight() {
                if (inswipe == 1) {
                    return
                }
                inswipe = 1;
                if (imgPreview[--i]) {
                    img.style.opacity = 1;
                    do {
                        img.style.opacity = Number(img.style.opacity) - 0.05;
                        await new Promise(function(s) { setTimeout(s, 10); });
                    } while (img.style.opacity > 0.5);
                    img.setAttribute('src', imgPreview[i].getAttribute('data-preview-product-image'))
                    itemDots[i].classList.add('slick-active')
                    itemDots[i+1].classList.remove('slick-active')
                    do {
                        img.style.opacity = Number(img.style.opacity) + 0.05;
                        await new Promise(function(s) { setTimeout(s, 10); });
                    } while (img.style.opacity < 1);
                } else {
                    i++
                }
                inswipe = 0;
            }
        })
    }
    if (window.matchMedia("(max-width: 991px)").matches) {
        mobSlideImage()
    }


    //показать еще. Каталог блок
    $(document).on('click','#ajax_goods_stoly', function() {
        $.post($(this).attr('href'), {ajax:"Y"}, function(data) {
            $(".ajax_goods_stoly .load-more").remove();
            $('.ajax_goods_stoly').append($(data).find('.ajax_goods_stoly').html());
        });
        return false;
    });
    $(document).on('click','#ajax_goods_tumby', function() {
        $.post($(this).attr('href'), {ajax:"Y"}, function(data) {
            $(".ajax_goods_tumby .load-more").remove();

            $('.ajax_goods_tumby').append($(data).find('.ajax_goods_tumby').html());
        });
        return false;
    });
     $(document).on('click','#ajax_goods_rabochie_stantsii', function() {
        $.post($(this).attr('href'), {ajax:"Y"}, function(data) {
            $(".ajax_goods_rabochie_stantsii .load-more").remove();
            $('.ajax_goods_rabochie_stantsii').append($(data).find('.ajax_goods_rabochie_stantsii').html());
        });
        return false;
    });
    $(document).on('click','#ajax_goods_dopolnitelnye_elementy', function() {
        $.post($(this).attr('href'), {ajax:"Y"}, function(data) {
            $(".ajax_goods_dopolnitelnye_elementy .load-more").remove();
            $('.ajax_goods_dopolnitelnye_elementy').append($(data).find('.ajax_goods_dopolnitelnye_elementy').html());
        });
        return false;
    });
    $(document).on('click','#ajax_goods_stellazhi', function() {
        $.post($(this).attr('href'), {ajax:"Y"}, function(data) {
            $(".ajax_goods_stellazhi .load-more").remove();
            $('.ajax_goods_stellazhi').append($(data).find('.ajax_goods_stellazhi').html());
        });
        return false;
    });
    $(document).on('click','#ajax_goods_pristavki', function() {
        $.post($(this).attr('href'), {ajax:"Y"}, function(data) {
            $(".ajax_goods_pristavki .load-more").remove();
            $('.ajax_goods_pristavki').append($(data).find('.ajax_goods_pristavki').html());
        });
        return false;
    });
    
    $(document).on('click','#ajax_goods_shkafy', function() {
        $.post($(this).attr('href'), {ajax:"Y"}, function(data) {
            $(".ajax_goods_shkafy .load-more").remove();
            $('.ajax_goods_shkafy').append($(data).find('.ajax_goods_shkafy').html());
        });
        return false;
    });
    $(document).on('click', '.js-series-more', function(event) {
        event.preventDefault();
        var button = $(this);
        var container = $('#toot');
        if (!container.length || button.data('loading')) {
            return;
        }

        button.data('loading', true).attr('aria-disabled', 'true');
        $.post(button.attr('href'), {
            sessid: BX.bitrix_sessid(),
            series: button.attr('data-series'),
            tabID: button.attr('data-tab-id'),
            cvet: button.attr('data-cvet')
        }, function(html) {
            // Ignore a response if the user has already switched tabs.
            if (!$.contains(container[0], button[0]) || !html.trim()) {
                return;
            }
            container.find('.load-more').remove();
            container.append(html);
            if (window.matchMedia('(min-width: 992px)').matches) {
                previewImage();
            }
        }).always(function() {
            button.removeData('loading').removeAttr('aria-disabled');
        });
    });
    $(document).on('click','#ajax_goods', function() {
        $.post($(this).attr('href'), {ajax:"Y"}, function(data) {
            $(".load-more").remove();
            $('.ajax_goods').append($(data).find('.ajax_goods').html());
        });
        setTimeout(() => {
            if (window.matchMedia("(min-width: 992px)").matches) {
                previewImage()
            }
        }, 1000)
        return false;
    });
    //быстрый заказ
    $(document).on('click','.order_cart', function() {
        var data = {'add': $(this).attr('data-rel')};
        $.ajax({
            type: 'POST',
            url: '/local/inc/ajax/orderform-ajax.php',
            dataType: 'json',
            data: data,
            success: function (data) {
                if (data.success) {
                    $('.remodal__prod-img').attr("style", data.pict);
                    $('#remodal_id').attr("value", data.id);
                }
            }
        });
    });
    //Онлайн показ
    $(document).on('click','.online', function() {
        var id = $(this).attr('data-rel');
        $('#modal_id').attr("value", id);
        $('.remodal__prod-img').attr("style", 'background-image: url("/local/templates/main/public/assets/images/online-display.jpg"); background-size: cover;');
    });
    // Добавление в корзину товара
    $(document).on('click', ".to_cart", function(){
        if($(this).hasClass("active")){
            location.href = '/basket/';
        }else{
            var num = $(".amount-card[data-rel="+$(this).attr("data-rel")+"]").val();
            if (num < 1 || num === undefined) num = 1;
            $(this).addClass("active").next().find('input').val(1).addClass('focus');

            const infoAmount = document.querySelector('.header__mb-item.info-amount')
            let srcImage
            if (window.matchMedia("(max-width: 992px)").matches) {
                if (infoAmount) {
                    const img = infoAmount.querySelector('img')
                    srcImage = img.getAttribute('src')
                }
            }

            $(".info-amount").load("/local/inc/ajax/basket.php",{"add":$(this).attr('data-rel'),"color":$(this).attr('data-color'),'num':num},b_loaded);

            if (window.matchMedia("(max-width: 992px)").matches) {
                if (infoAmount) {
                    setTimeout(() => {
                        const svg = infoAmount.querySelector('svg')
                        console.log(svg)
                        svg.remove()
                        infoAmount.insertAdjacentHTML('afterBegin', `
                        <img src="${srcImage}" alt="">
                    `)

                        const numb = infoAmount.querySelector('.header__cart-numb')
                        const title = infoAmount.querySelector('.header__cart-title')
                        numb.classList.remove('header__cart-numb')
                        numb.classList.add('header__mb-numb')
                        title.remove()
                        // infoAmount.insertBefore(title, numb);
                    }, 500)
                }
            }

            $(".add").addClass("open");
            setTimeout(function () {
                $(".add").removeClass('open');
            }, 3000);
            ym(10084180,'reachGoal','ym-dobavit-v-korzinu');
        }
        return false;
    });
    // Добавление в корзину серии
    $(document).on('click', ".to_series", function(){

        var num = [];
        var id = [];
        $('.amount-series').each(function(index){
            if( $(this).val() != '' )
            {
                num[index] = $(this).val() ;
                id[index] =  $(this).attr('data-rel');
            }
        });

        const infoAmount = document.querySelector('.header__mb-item.info-amount')
        let srcImage
        if (window.matchMedia("(max-width: 992px)").matches) {
            if (infoAmount) {
                const img = infoAmount.querySelector('img')
                srcImage = img.getAttribute('src')
            }
        }

        $(".info-amount").load("/local/inc/ajax/basket_series.php",{"add":id,"color":$(this).attr('data-color'),'num':num});

        if (window.matchMedia("(max-width: 992px)").matches) {
            if (infoAmount) {
                setTimeout(() => {
                    const svg = infoAmount.querySelector('svg')
                    console.log(svg)
                    svg.remove()
                    infoAmount.insertAdjacentHTML('afterBegin', `
                        <img src="${srcImage}" alt="">
                    `)

                    const numb = infoAmount.querySelector('.header__cart-numb')
                    const title = infoAmount.querySelector('.header__cart-title')
                    numb.classList.remove('header__cart-numb')
                    numb.classList.add('header__mb-numb')
                    title.remove()
                    // infoAmount.insertBefore(title, numb);
                }, 500)
            }
        }

        $(".add").addClass("open");
        setTimeout(function () {
            $(".add").removeClass('open');
        }, 3000);

        // console.log(num);
        // console.log(id);

        return false;
    });

$(document).ready(function(){
    $("a[href*='tel:']").bind({
        copy : function(){
            ym(10084180,'reachGoal','phone_copy');
            
        }
    });
});
$(document).ready(function(){
    $("a[href*='mailto:']").bind({
        copy : function(){
            ym(10084180,'reachGoal','email_copy');
        }
    });
});



});



//  Uniform
$.fn.initUnuform = function(){
    // jquery uniform - needs Jquery
    $("<input type='hidden' name='antibot' value='1'>").appendTo($(this));

    $(this).find("input.repl, textarea.repl").focus(function(){if($(this).val()==$(this).attr("data-alt")) $(this).val("");});
    $(this).find("input.repl, textarea.repl").blur(function(){if($(this).val()=="") $(this).val($(this).attr("data-alt"));});
    $(this).find("input.repl, textarea.repl").keyup(function(){if($(this).val()=="" || $(this).val()==$(this).attr("data-alt")) $(this).removeClass("act"); else $(this).addClass("act");});
    $(this).find("input.repl, textarea.repl").keyup();

    $(this).find(".submit").off('click').on('click',function(){
        if($(this).attr('name')!=undefined) $("<input type='hidden' name='"+$(this).attr('name')+"' class='tempadd'  value='1'>").appendTo($(this).parents('form'));
        $(this).parents('form').submit(); return false;
    });

    $(this).find("input").on('keypress',function(event,form){
        if(event.keyCode==13){
            $(this).parents("form").submit();
        }
    });


    $(this).submit(function(){

        if(antiCusel == 0){
            $(".uniform.active p.step").html('');
            $(".uniform.active .errortext").each(function(){$(this).closest(".error").removeClass("error")})
            $(this).addClass("active").removeClass("success");
            $(this).find(".element-form").removeClass("error");
            var inps = $(this).find("input.repl, textarea.repl");
            for(i=0;i<inps.length;i++){
                $("<input type='hidden' name='"+inps.eq(i).attr("name")+"_default_value' value='"+inps.eq(i).attr('data-alt')+"' class='tempadd'>").appendTo($(this));
            }

            $("#newframe").remove();
            var newframe = $('<iframe id="newframe" name="newframe" src="'+$(this).attr('action')+'"></iframe>').appendTo("body").hide();
            var newform = $(this).attr("target","newframe").attr("method","post").attr("enctype","multipart/form-data");



            //newform.submit();

            newframe.bind('load',function(){
                $(".tempadd").remove();
                var data = $(this).contents().find('body').html();
                if (typeof handler == 'function') {
                    handler(data);
                }
                if(data.match("step") && $(".uniform.active").find(".step").length){
                    var mat = data.match(/step ([0-9]+):([0-9]+)/);
                    $(".uniform.active").find(".skipadr").remove();
                    $(".uniform.active").find(".skip_adr").remove();
                    $(".uniform.active").append($("<input type='hidden' name='skip' class='skip'>").val(mat[2]));
                    $(".uniform.active").append($("<input type='hidden' name='skip_adr' class='skip_adr'>").val(mat[1]));
                    $(".uniform.active p.step").html($(".uniform.active p.step").html()+'<br>'+data.replace('step','').replace('error',''));
                    $(".uniform.active p.active").html('');
                    setTimeout(function(){$(".uniform.active").removeClass('active').submit();},2000);
                }else if(data.match("error")){
                    setTimeout((function(data_){return function(){
                        var mat = data.match(/errorblock/);
                        if(mat){
                            dataArr = data.replace("error ","").split(/errorblock:[0-9a-zA-Z_\-]+/);
                            codesArr = data.replace("error ","").match(/errorblock:[0-9a-zA-Z_\-]+/g);
                            for(i in dataArr){
                                if(codesArr[i]!=undefined){
                                    code = codesArr[i].replace('errorblock:','');
                                    $code = $(".uniform.active").find("input[name='"+code+"'], textarea[name='"+code+"']");
                                    if($code.length){
                                        $code.parent().addClass("error").find(".errortext").html(dataArr[i]);
                                        data = data.replace(dataArr[i]+codesArr[i],"");
                                    }else{
                                        data = data.replace(dataArr[i],"");
                                    }
                                }
                            }
                            if($(".uniform.active .incorrect-password div.error").length){
                                $(".uniform.active .incorrect-password").show().find('div.error').html(data.replace("error ","")).fadeIn();
                            }
                            else{
                                $(".uniform.active p.error").html(data.replace("error ","")).fadeIn();
                                $(".uniform.active .performed, .uniform.active .preloader").hide();
                            }
                            $(".uniform.active").removeClass("active");
                        }else{
                            if($(".uniform.active .incorrect-password div.error").length){
                                $(".uniform.active .incorrect-password").show().find('div.error').html(data.replace("error ","")).fadeIn();
                            }
                            else{
                                $(".uniform.active p.error").html(data.replace("error ","")).fadeIn();
                                $(".uniform.active .performed, .uniform.active .preloader").hide();
                            }
                        }
                    }})(data),200);
                }else  if(data.match("success")){
                    setTimeout((function(data_){return function(){
                        if(data.match("refresh")) history.go(0);
                        else if(data.match("redirect")){
                            //ym(10084180,'reachGoal','ym-bystryj-zakaz');
                            var mat = data.split(":");
                            if(mat) location.href = (mat[1]);
                        }else if(data.match("alert")){
                            alert("success");
                        }else if(data.match("closeit")){
                            $(".uniform.active").html("<p>"+data.replace("success ","").replace("closeit","")+"</p>");
                            setTimeout(function(){$(".popup_bg").click();},3000);
                        }else{
                            if(data.match("clear")){
                                //data = data.replace("clear", "");
                                $(".uniform.active input").each(function(){
                                    if($(this).attr("type")=="mailto") $(this).val("");
                                    //else if($(this).is("textarea")) $(this).val("");
                                    //else if($(this).attr("type")=="checkbox") $(this).arrt("checked", false);
                                    //else if($(this).attr("type")=="radio") $(this).arrt("checked", false);

                                });
                                $(".uniform.active p.error").html("");
                                setTimeout(function(){$(".modalSub").click();},1000);
                            }
                            else if(data.match("branch")){

                                $(".uniform.active input").each(function(){
                                    if($(this).attr("type")=="text") $(this).val("");

                                });
                                $(".uniform.active p.error").html("");
                                setTimeout(function(){$(".btn-close").click();},1000);
                                setTimeout(function(){$(".modalThx").click();},1000);
                            }
                            else if(data.match("nodelete")){
                                if($('.performed').length){
                                    $(".uniform.active .performed").html(data.replace("success ","").replace("nodelete","")).show();
                                    $(".uniform.active .error, .uniform.active .preloader").hide();
                                }
                                else{
                                    $(".uniform.active p.error").html(data.replace("success ","").replace("nodelete","")).addClass("success");
                                }
                            }else{
                                $(".uniform.active").html("<p>"+data.replace("success ","")+"</p>");
                            }
                            //$(".uniform.active p.error").html(data.replace("success ","")).addClass("success").fadeIn();
                        }
                        $(".uniform.active").removeClass("active");
                    }})(data),200);
                }else{
                    $(".uniform.active p.error").html("").fadeIn();
                    $(".uniform.active").removeClass("active");
                }
            });
        }
        //return false;
    });
    // $(window).resize(function(){
    // 	$(".popup").eq(0).height(getClientHeight());
    // });
}

function b_loaded(){
    //$(".to_cart").show();
    $(".amount-card input:not(.focus)").each(function(){$(this).parent().hide();});
    $(".info-amount input").each(function(){
        //var cell = $(".to_cart[data-rel="+$(this).attr("name")+"]").hide();
        var cell = $(".to_cart[data-rel="+$(this).attr("name")+"]:not(.bt_gray)").html('В корзине').addClass("active");
        var inp = $(".amount-card[data-rel="+$(this).attr("name")+"]");
        var val = inp.show().find("input:not(.focus)").val($(this).val());
        $('input[data-rel='+$(this).attr("name")+']').val($(this).val());
    });

    $(".numgoods").html($(".info-amount input[name=numgoods]").val());
    $("span.discount_value").html(jQuery(".info-amount input[name=discount_value]").val());
    $(".allgoods").html($(".info-amount input[name=allgoods]").val());
    $(".total-pay strong").html(($(".info-amount input[name=allsumm]").val())+$(".info-amount input[name=valute]").val());
    $(".amount-card input.focus").focus().parent().show().prev().hide();

    if($(".info-amount input").length > 4) $(".total-pay, .info-amount").show();
    else $(".total-pay, .info-amount").hide();




}
$(document).ready(function () {
    if($(document).find('.foto_off').length > 0){
        $(document).find('.foto_off')[0].click();
    }
    if($(document).find('.too_off').length > 0){
        // $(document).find('.too_off')[0].click();
    }
});

$(document).ready(function () {
    /* Favorites */
    if($(document).find('.card-product__tools-favor').length > 0) {
        $('.card-product__tools-favor').on('click', function (e) {
            var favorID = $(this).attr('data-item');
            if ($(this).hasClass('active')) {
                var doAction = 'delete'
                $('.fav_page').find('.card-product__tools-favor[data-item="' + favorID + '"]').parents('.cat_list').remove() // Моментальное удаление, если мы на странице избранного
            } else {
                var doAction = 'add';
            }
            addFavorite(favorID, doAction);
        });
        /* Favorites */
    }
});

/* Избранное */
function addFavorite(id, action) {
    var param = 'id=' + id + "&action=" + action;
    $.ajax({
        url: '/local/inc/ajax/favorites.php', // URL отправки запроса
        type: "GET",
        dataType: "html",
        data: param,
        success: function (response) {
            var result = $.parseJSON(response);
            if (result == 1) { // Если всё хорошо, то выполняем действия, которые показывают, что данные отправлены
                $('.card-product__tools-favor[data-item="' + id + '"]').addClass('active');
                var wishCount = parseInt($('#want .header__mb-numb').html()) + 1;
                if (wishCount > 0) {
                    $('#want .header__cart-numb').css('display', 'flex')
                    $('#want .header__mb-numb').css('display', 'inline-flex')
                }
                $('#want .header__mb-numb').html(wishCount);
                $('#want .header__cart-numb').html(wishCount); // Визуально меняем количество у иконки
            }
            if (result == 2) {
                $('.card-product__tools-favor[data-item="' + id + '"]').removeClass('active');
                var wishCount = parseInt($('#want .header__mb-numb').html()) - 1;
                if (wishCount == 0) {
                    $('#want .header__cart-numb').css('display', 'none')
                    $('#want .header__mb-numb').css('display', 'none')
                }
                $('#want .header__mb-numb').html(wishCount);
                $('#want .header__cart-numb').html(wishCount); // Визуально меняем количество у иконки
            }
        },
        error: function (jqXHR, textStatus, errorThrown) {
            console.log('Error: ' + errorThrown);
        }
    });
}
/* Избранное */

$(document).ready(function () {
    /* Сравнение */
    if($(document).find('.card-product__tools-compar').length > 0) {
        $('.card-product__tools-compar').on('click', function (e) {
            var favorID = $(this).attr('data-item');
            if ($(this).hasClass('active')) {
                var doAction = 'delete'
                $(this).parents('.slick-slide').remove()
                $('.compare').find('.card-product__tools-compar[data-item="' + favorID + '"]').parents('.cat_list').remove() // Моментальное удаление, если мы на странице избранного
            } else {
                var doAction = 'add';
            }
            addCompare(favorID, doAction);
        });
        /* Сравнение */
    }
});

/* Сравнение */
function addCompare(id, action) {
    var param = 'id=' + id + "&action=" + action;
    $.ajax({
        url: '/local/inc/ajax/compares.php', // URL отправки запроса
        type: "GET",
        dataType: "html",
        data: param,
        success: function (response) {
            var result = $.parseJSON(response);
            if (result == 1) { // Если всё хорошо, то выполняем действия, которые показывают, что данные отправлены
                $('.card-product__tools-compar[data-item="' + id + '"]').addClass('active');
                
                var wishCount = parseInt($('#comp .header__cart-numb').html()) + 1;
                
                if (wishCount > 0) {
                    $('#comp .header__cart-numb').css('display', 'flex')
                    $('#comp .header__mb-numb').css('display', 'inline-flex')
                }
                
                $('#comp .header__mb-numb').html(wishCount);
                $('#comp .header__cart-numb').html(wishCount); // Визуально меняем количество у иконки
            }
            if (result == 2) {
                $('.card-product__tools-compar[data-item="' + id + '"]').removeClass('active');
                var wishCount = parseInt($('#comp .header__mb-numb').html()) - 1;
                if (wishCount == 0) {
                    $('#comp .header__cart-numb').css('display', 'none')
                    $('#comp .header__mb-numb').css('display', 'none')
                }
                $('#comp .header__mb-numb').html(wishCount);
                $('#comp .header__cart-numb').html(wishCount); // Визуально меняем количество у иконки
            }
        },
        error: function (jqXHR, textStatus, errorThrown) {
            console.log('Error: ' + errorThrown);
        }
    });
}
/* Сравнение */



function getCookie(name) {
    let matches = document.cookie.match(new RegExp(
        "(?:^|; )" + name.replace(/([\.$?*|{}\(\)\[\]\\\/\+^])/g, '\\$1') + "=([^;]*)"
    ));
    return matches ? decodeURIComponent(matches[1]) : undefined;
}
function setCookie(name, value, options = {}) {
    options = {
        path: '/',
    };
    if (options.expires instanceof Date) {
        options.expires = options.expires.toUTCString();
    }
    let updatedCookie = encodeURIComponent(name) + "=" + encodeURIComponent(value);
    for (let optionKey in options) {
        updatedCookie += "; " + optionKey;
        let optionValue = options[optionKey];
        if (optionValue !== true) {
            updatedCookie += "=" + optionValue;
        }
    }
    document.cookie = updatedCookie;
}
function deleteCookie(name) {
    setCookie(name, "", {
        'max-age': -1
    })
}
$(document).ready(function () {
    let menuLinks = document.querySelectorAll('[data-menu-id]');
    
    menuLinks.forEach(function(link) {
        link.addEventListener('click', function(event) {
            event.preventDefault();

            deleteCookie('menuId');
            let data = this.getAttribute('data-menu-id');

            setCookie('menuId', data);
            window.location.href = this.href;
        });
    })
});
$(document).ready(function () {
 $(document).on('click', ".ajax_goods_ls", function(event){
    event.preventDefault();
    
    param = $(this).attr('data-id');
    series = $(this).attr('data-series');
    cvet = $(this).attr('data-cvet');
   
    if(!$(this).hasClass("sm")){
        $(`.lp.accordion__item`).removeClass("active");
        $(`.lp.accordion__item.${param}`).addClass("active");
        $(".ajax_goods_ls.active").removeClass("active");
        $(this).addClass("active");
    }else{
         $(".sm.ajax_goods_ls.active").removeClass("active");
        $(this).addClass("active");
    }
var postData = {
      sessid: BX.bitrix_sessid(),
    //   SECTION_ID: btn.dataset.sectionId || '',
      tabID: param || '',
      series: series || '',
      cvet: cvet || '',
    //   PRODUCT_ID: btn.dataset.productId || '',
    //   PAGEN_1: btn.dataset.page || '',
    //   country: btn.dataset.country || '',
    //   TUBCODE: btn.dataset.tubcode || '',
    };

     BX.ajax({
      url: '/local/inc/ajax/series.php',
      data: postData,
      method: 'POST',
      dataType: 'html',
      onsuccess: function(html) {
       
        // container.innerHTML = html;
        document.querySelector('#toot').innerHTML = html;
       
        // Переинициализация JS-скриптов Битрикса в подгруженном HTML
        if (typeof BX !== 'undefined' && BX.load) {
          BX.load(BX('onload_offer'), function() {
            // Скрипты внутри контейнера выполнены
          });
        }

      },
      onfailure: function() {
       
  
      }
    });

 }) })
 $(document).ready(function () {
(function () {
    const cookieNotice = document.getElementById("cookie-notice");
    if (!cookieNotice) return;
    const okBtn = cookieNotice.querySelector(".cookie-ok");
    const isMobile = window.innerWidth <= 768;
    const cookieBox = cookieNotice.querySelector(".cookie-box");

    const storageKey = "cookieNoticeShownAt";
    const timeoutMinutes = 120; // Время, через которое уведомление будет показано снова при отсутствии активности
    const timeoutMs = timeoutMinutes * 60 * 1000;
    const now = Date.now();

    const lastShown = parseInt(localStorage.getItem(storageKey), 10);
    const shouldShow = isNaN(lastShown) || (now - lastShown) > timeoutMs;

    if (shouldShow) {
        cookieNotice.classList.remove("hidden");
        cookieBox.focus();
        if (isMobile) {
            document.body.classList.add("cookie-lock");
        }

        okBtn.addEventListener("click", () => {
            cookieNotice.classList.add("hidden");
            document.body.classList.remove("cookie-lock");
            localStorage.setItem(storageKey, Date.now().toString());
        });
    } else {
        localStorage.setItem(storageKey, Date.now().toString());
    }
})();
 })
