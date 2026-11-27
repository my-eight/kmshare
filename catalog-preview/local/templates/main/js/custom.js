(() => {
    'use strict';
    // Страницы «Дизайн-проект» и «Госзаказчикам», новые блоки: изолируем инициализацию от общего JS сайта.
    function init() {
        // Страница «Дизайн-проект», галерея/преимущества/проекты/FAQ: существующий интерактив не меняем.
        const page = document.querySelector('.task-page--design-project');
        if (!page || page.dataset.servicePagesReady === 'true') return;
        page.dataset.servicePagesReady = 'true';

        // Страница «Дизайн-проект», блок «3D-визуализация»: декодируем фото до показа; последний быстрый выбор побеждает.
        page.querySelectorAll('.project-gallery').forEach((gallery) => {
            const images = [...gallery.querySelectorAll('.project-gallery__image')];
            const thumbnails = [...gallery.querySelectorAll('.project-gallery__thumbnail')];
            const status = gallery.querySelector('.project-gallery__status');
            if (!images.length || images.length !== thumbnails.length) return;
            let index = 0;
            let request = 0;
            async function show(next) {
                index = (next + images.length) % images.length;
                const target = index;
                const current = ++request;
                try {
                    if (images[target].decode) await images[target].decode();
                } catch (error) {
                    if (current === request && status) status.textContent = 'Изображение не загрузилось. Выберите другое.';
                    return;
                }
                if (current !== request) return;
                images.forEach((image, i) => {
                    image.classList.toggle('is-active', i === target);
                    image.setAttribute('aria-hidden', String(i !== target));
                });
                thumbnails.forEach((button, i) => button.setAttribute('aria-pressed', String(i === target)));
                if (status) status.textContent = 'Изображение ' + (target + 1) + ' из ' + images.length + ': ' + images[target].alt;
            }
            thumbnails.forEach((button, i) => button.addEventListener('click', () => show(i)));
            const previous = gallery.querySelector('.project-gallery__arrow--previous');
            const next = gallery.querySelector('.project-gallery__arrow--next');
            if (previous) previous.addEventListener('click', () => show(index - 1));
            if (next) next.addEventListener('click', () => show(index + 1));
            gallery.addEventListener('keydown', (event) => {
                if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
                event.preventDefault();
                show(index + (event.key === 'ArrowRight' ? 1 : -1));
            });
        });

        // Страница «Дизайн-проект», блок «Преимущества»: четыре карточки на мобильном; без JS весь контент виден.
        page.querySelectorAll('.design-benefits').forEach((section) => {
            const button = section.querySelector('.design-benefits__more');
            if (!button) return;
            const mobile = window.matchMedia('(max-width: 620px)');
            section.classList.add('is-collapsible');
            const sync = () => { button.hidden = !mobile.matches; };
            if (mobile.addEventListener) mobile.addEventListener('change', sync);
            else mobile.addListener(sync);
            sync();
            button.addEventListener('click', () => {
                const expanded = section.classList.toggle('is-expanded');
                button.setAttribute('aria-expanded', String(expanded));
                button.textContent = expanded ? 'Скрыть' : 'Показать ещё';
            });
        });

        // Страница «Дизайн-проект», блок «Проекты»: отдельная панель категории, несколько работ внутри; стрелки, Home/End и ARIA.
        page.querySelectorAll('.projects').forEach((section) => {
            const tablist = section.querySelector('.projects__tabs');
            const tabs = [...section.querySelectorAll('.projects__tab')];
            const panels = [...section.querySelectorAll('.projects__panel')];
            if (!tablist || !tabs.length || tabs.length !== panels.length) return;
            tablist.setAttribute('role', 'tablist');
            tablist.hidden = false;
            tabs.forEach((tab, i) => {
                tab.setAttribute('role', 'tab');
                tab.setAttribute('aria-controls', panels[i].id);
                panels[i].setAttribute('role', 'tabpanel');
                panels[i].setAttribute('aria-labelledby', tab.id);
                panels[i].tabIndex = 0;
            });
            function select(index) {
                tabs.forEach((tab, i) => {
                    const selected = i === index;
                    tab.setAttribute('aria-selected', String(selected));
                    tab.tabIndex = selected ? 0 : -1;
                    panels[i].hidden = !selected;
                });
            }
            tabs.forEach((tab, index) => {
                tab.addEventListener('click', () => select(index));
                tab.addEventListener('keydown', (event) => {
                    let next;
                    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
                    else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
                    else if (event.key === 'Home') next = 0;
                    else if (event.key === 'End') next = tabs.length - 1;
                    else return;
                    event.preventDefault();
                    select(next);
                    tabs[next].focus();
                });
            });
            select(0);
        });

        // Страница «Дизайн-проект», блок FAQ: один раскрытый ответ; без JS все ответы доступны для чтения.
        page.querySelectorAll('.design-faq').forEach((section) => {
            const items = [...section.querySelectorAll('.faq-item')];
            const questions = items.map((item) => item.querySelector('.faq-item__question'));
            function setOpen(item, open) {
                item.classList.toggle('is-open', open);
                item.querySelector('.faq-item__question').setAttribute('aria-expanded', String(open));
                const answer = item.querySelector('.faq-item__answer');
                answer.setAttribute('aria-hidden', String(!open));
                answer.inert = !open;
            }
            items.forEach((item, i) => setOpen(item, i === 1 || (items.length === 1 && i === 0)));
            questions.forEach((question, i) => {
                question.addEventListener('click', () => {
                    const open = !items[i].classList.contains('is-open');
                    items.forEach((item, j) => setOpen(item, j === i && open));
                });
                question.addEventListener('keydown', (event) => {
                    let next;
                    if (event.key === 'ArrowDown') next = (i + 1) % questions.length;
                    else if (event.key === 'ArrowUp') next = (i - 1 + questions.length) % questions.length;
                    else if (event.key === 'Home') next = 0;
                    else if (event.key === 'End') next = questions.length - 1;
                    else return;
                    event.preventDefault();
                    questions[next].focus();
                });
            });
        });


    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
    else init();
})();

// Forms belong only to the two preview service pages; old site forms are unchanged.
(() => {
    'use strict';
    function initServiceForms() {
        const forms = [...document.querySelectorAll('form[data-service-form]')];
        if (!forms.length) return;
        const endpoint = '/local/inc/ajax/service-request.php';
        const requestId = () => [...crypto.getRandomValues(new Uint8Array(16))]
            .map((byte) => byte.toString(16).padStart(2, '0')).join('');
        function status(form, message, error = false) {
            const node = form.querySelector('[data-service-status]');
            node.textContent = message;
            node.hidden = !message;
            node.classList.toggle('is-error', error);
        }
        function setCaptcha(form, captcha) {
            form.elements.captcha_code.value = captcha.code;
            form.elements.captcha_word.value = '';
            const image = form.querySelector('.request-form__captcha-image');
            image.src = captcha.src;
            image.hidden = false;
            form.dataset.captchaReady = 'true';
        }
        async function post(data) {
            const controller = new AbortController();
            const timeout = setTimeout(() => controller.abort(), 30000);
            try {
                const response = await fetch(endpoint, {
                    method: 'POST', body: data, credentials: 'same-origin',
                    headers: { 'Accept': 'application/json' }, signal: controller.signal,
                });
                const result = await response.json();
                if (typeof result.ok !== 'boolean') throw new Error('Unexpected response');
                return result;
            } finally {
                clearTimeout(timeout);
            }
        }
        async function refreshCaptcha(form) {
            if (form.dataset.busy === 'true') return;
            form.dataset.busy = 'true';
            form.dataset.captchaReady = 'false';
            const submit = form.querySelector('[type="submit"]');
            const refresh = form.querySelector('[data-captcha-refresh]');
            submit.disabled = true;
            refresh.disabled = true;
            const data = new FormData();
            data.set('action', 'captcha');
            data.set('sessid', form.elements.sessid.value);
            try {
                const result = await post(data);
                if (!result.ok || !result.captcha) throw new Error(result.message);
                setCaptcha(form, result.captcha);
            } catch (error) {
                status(form, 'Не удалось обновить код. Нажмите «Обновить код» ещё раз. Если сессия истекла, обновите страницу.', true);
            } finally {
                form.dataset.busy = 'false';
                refresh.disabled = false;
                submit.disabled = form.dataset.captchaReady !== 'true';
            }
        }
        forms.forEach((form) => {
            const phone = form.elements.phone;
            phone.placeholder = '+7 (___) ___-__-__';
            phone.inputMode = 'tel';
            // Reuse the site's already loaded jquery.maskedinput plugin.
            if (window.jQuery && window.jQuery.fn.mask) {
                window.jQuery(phone).mask('+7 (999) 999-99-99');
            }
            form.elements.request_id.value = requestId();
            form.dataset.captchaReady = form.elements.captcha_code.value ? 'true' : 'false';
            form.querySelector('[data-captcha-refresh]').addEventListener('click', () => refreshCaptcha(form));
            form.addEventListener('submit', async (event) => {
                event.preventDefault();
                if (form.dataset.busy === 'true' || form.dataset.captchaReady !== 'true') return;
                if (!form.reportValidity()) return;
                status(form, 'Отправляем заявку…');
                form.querySelectorAll('[aria-invalid="true"]').forEach((field) => field.removeAttribute('aria-invalid'));
                form.dataset.busy = 'true';
                const submit = form.querySelector('[type="submit"]');
                const refresh = form.querySelector('[data-captcha-refresh]');
                submit.disabled = true;
                refresh.disabled = true;
                try {
                    const result = await post(new FormData(form));
                    if (result.captcha) setCaptcha(form, result.captcha);
                    if (!result.ok) {
                        const errors = result.errors || {};
                        Object.keys(errors).forEach((name) => {
                            const field = form.elements.namedItem(name);
                            if (field) field.setAttribute('aria-invalid', 'true');
                        });
                        status(form, Object.values(errors).join(' ') || result.message || 'Не удалось отправить заявку.', true);
                        const first = form.querySelector('[aria-invalid="true"]');
                        if (first) first.focus();
                    } else {
                        const type = form.elements.type.value;
                        form.reset();
                        form.elements.type.value = type;
                        form.elements.request_id.value = requestId();
                        status(form, result.message);
                        form.dataset.busy = 'false';
                        await refreshCaptcha(form);
                    }
                } catch (error) {
                    // Keep request_id on network errors: a retry must not create a second record.
                    status(form, 'Не удалось получить ответ. Проверьте соединение и повторите отправку. Если сессия истекла, обновите страницу.', true);
                } finally {
                    form.dataset.busy = 'false';
                    refresh.disabled = false;
                    submit.disabled = form.dataset.captchaReady !== 'true';
                }
            });
        });
        const modal = document.querySelector('[data-remodal-id="service-request"]');
        if (!modal) return;
        document.addEventListener('click', (event) => {
            const trigger = event.target.closest('[data-service-request]');
            if (!trigger) return;
            const form = modal.querySelector('form');
            // Do not replace the active request while its submission is pending.
            if (form.dataset.busy === 'true') return;
            form.reset();
            form.querySelectorAll('[aria-invalid="true"]').forEach((field) => field.removeAttribute('aria-invalid'));
            form.elements.type.value = trigger.dataset.serviceRequest;
            form.elements.request_id.value = requestId();
            modal.querySelector('#service-request-title').textContent = trigger.dataset.requestTitle;
            status(form, '');
            refreshCaptcha(form);
        }, true);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initServiceForms, { once: true });
    else initServiceForms();
})();

(function initAdminCatalogFilter() {
    const filter = document.querySelector('.af_theme_admin .list_filt > .catalog-page__left.new_filt');
    if (!filter) return;

    const stockLabel = filter.closest('.list_filt')
        ?.querySelector('.catalog-page__top label[for="arrFilter_142_22949585031"]');
    if (stockLabel) stockLabel.textContent = 'В наличии';

    const desktop = window.matchMedia('(min-width: 993px) and (pointer: fine)');
    const header = document.querySelector('.header');
    const toolbar = document.getElementById('bx-panel');

    function updatePinnedFilter() {
        if (!desktop.matches) {
            filter.classList.remove('is-pinned');
            return;
        }

        const top = Math.max(0, header?.getBoundingClientRect().bottom ?? 0,
            toolbar?.getBoundingClientRect().bottom ?? 0);
        filter.style.setProperty('--catalog-filter-top', top + 'px');
        const panelTop = filter.getBoundingClientRect().top;
        filter.style.setProperty('--catalog-filter-viewport-top', Math.max(top, panelTop) + 'px');
        filter.classList.toggle('is-pinned', Math.abs(panelTop - top) <= 1);
    }

    window.addEventListener('scroll', updatePinnedFilter, { passive: true });
    window.addEventListener('resize', updatePinnedFilter);
    window.addEventListener('load', () => requestAnimationFrame(updatePinnedFilter), { once: true });
    desktop.addEventListener('change', updatePinnedFilter);

    const observer = new ResizeObserver(updatePinnedFilter);
    if (header) observer.observe(header);
    if (toolbar) observer.observe(toolbar);
    observer.observe(document.body);

    updatePinnedFilter();
})();

(function initAdminSeriesCards() {
    const list = document.querySelector('.af_theme_admin .list_filt > .catalog-page__right > .catalog-page__list');
    if (!list) return;

    const cardSelector = '.catalog__item_list.catalog__item_bg.catalog__series_list';

    function updateCard(card) {
        if (card.classList.contains('admin-series-card')) return;

        const content = card.querySelector('.catalog__item-in');
        if (!content) return;

        card.classList.add('admin-series-card');
        const title = content.querySelector('.catalog__item-title');
        if (title) content.prepend(title);

        const tools = content.querySelector('.card-product__tools');
        const meta = content.querySelector('.card-product__infotools > div:first-child');
        if (tools && meta) meta.append(tools);

        const media = card.firstElementChild;
        const videos = media.querySelectorAll('.card-product__info-link-video');
        const colors = content.querySelector('.catalog__wrapper-colors');
        const actions = content.querySelector('.catalog__item-butn');
        if (actions) actions.classList.add('catalog-mvp__series-controls');

        const mediaControls = document.createElement('div');
        mediaControls.className = 'catalog-mvp__series-media-controls';
        if (videos.length) {
            media.classList.add('catalog-mvp__series-media');
            mediaControls.append(...videos);
            media.append(mediaControls);
        }

        const products = content.querySelector('.catalog__item-compilation');
        const more = products?.querySelector('.catalog__item-compilation-item.all');
        const thumbnails = products?.querySelectorAll('.catalog__item-compilation-img');
        const lastThumbnail = thumbnails?.[thumbnails.length - 1];
        const count = more?.textContent.trim().match(/^\+\d+/)?.[0];
        if (more && lastThumbnail && count) {
            more.title = 'Посмотреть все элементы серии';
            more.setAttribute('aria-label', more.title + ', ещё ' + count.slice(1));
            more.className = 'catalog-mvp__series-count';
            more.textContent = count;
            lastThumbnail.append(more);
        }

        const swatches = [...(colors?.querySelectorAll('.catalog__li-colors') ?? [])]
            .map((item) => ({
                name: item.querySelector('.catalog__sign-colors')?.textContent.trim(),
                image: item.querySelector('.catalog__image-colors'),
            }))
            .filter(({ name }) => name);
        if (!swatches.length) return;

        const field = document.createElement('div');
        field.className = 'select catalog-mvp__color-select';
        const select = document.createElement('select');
        select.setAttribute('aria-label', 'Доступные цвета');
        const placeholder = new Option('Доступные цвета', '', true, true);
        placeholder.disabled = true;
        placeholder.className = 'catalog-mvp__color-placeholder';
        select.add(placeholder);
        swatches.forEach(({ name }, index) => select.add(new Option(name, String(index))));
        field.append(select);
        if (actions) {
            actions.classList.add('catalog-mvp__series-controls--colors');
            actions.prepend(field);
            colors.remove();
        } else {
            colors.replaceWith(field);
        }

        function renderSwatch(item) {
            const row = document.createElement('span');
            row.className = 'catalog-mvp__color-option';
            const swatch = item.value === '' ? null : swatches[Number(item.value)];
            if (swatch?.image) {
                const image = document.createElement('img');
                image.src = swatch.image.src;
                image.alt = '';
                row.append(image);
            }
            row.append(item.text);
            return row.outerHTML;
        }

        if (window.jQuery?.fn.selectric) {
            window.jQuery(select).selectric({
                responsive: true,
                arrowButtonMarkup: '<span class="button" aria-hidden="true"></span>',
                optionsItemBuilder: renderSwatch,
                labelBuilder(item) {
                    const label = document.createElement('span');
                    label.className = 'catalog-mvp__color-option catalog-mvp__color-label';
                    const text = document.createElement('span');
                    text.textContent = item.text;
                    const palette = document.createElement('img');
                    palette.src = 'catalog-preview/upload/uf/504/4kfg6t0sbc2viqshvrpjum8lobjta8qv.jpg';
                    palette.alt = '';
                    label.append(text, palette);
                    return label.outerHTML;
                },
            });
            field.querySelector('.selectric-input')?.setAttribute('aria-label', 'Доступные цвета');
        }
    }

    list.querySelectorAll(cardSelector).forEach(updateCard);

    const observer = new MutationObserver(records => {
        for (const record of records) {
            for (const node of record.addedNodes) {
                if (!(node instanceof Element)) continue;
                if (node.matches(cardSelector)) updateCard(node);
                node.querySelectorAll(cardSelector).forEach(updateCard);
            }
        }
    });
    observer.observe(list, { childList: true, subtree: true });
})();

(function initCatalogFilterPopup() {
    const filter = window.smartFilter;
    if (!filter) return;

    const topFilterNames = new Set([
        'arrFilter_226_3809617268',
        'arrFilter_411_351873914',
        'arrFilter_513_106554667',
        'arrFilter_551_1767913190'
    ]);
    const popup = document.getElementById('modef');
    if (popup) popup.style.display = 'none';

    // Also handle pages served with an older Bitrix component script from cache.
    const postHandler = filter.postHandler;
    filter.postHandler = function () {
        const result = postHandler.apply(this, arguments);
        if (topFilterNames.has(this.curFilterinput?.name)) {
            const popup = document.getElementById('modef');
            if (popup) popup.style.display = 'none';
        }
        return result;
    };
})();
