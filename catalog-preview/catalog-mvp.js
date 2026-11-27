// Мебель для персонала → фильтр → сохраняем локальное состояние элементов управления для проверки вёрстки.
(() => {
    'use strict';

    // Мебель для персонала → ссылки → оставляем демонстрацию на текущей странице.
    document.addEventListener('click', (event) => {
        if (event.target.closest?.('a[href="#"], area[href="#"]')) event.preventDefault();
    }, true);

    const prototype = window.JCSmartFilter?.prototype;
    if (!prototype) return;

    prototype.reload = function (input) {
        this.curFilterinput = input;
    };

    prototype.bindUrlToButton = function () {};

    document.addEventListener('DOMContentLoaded', () => {
        const filter = document.querySelector('.catalog-mvp .catalog-page__left');
        const form = filter?.querySelector('.smartfilter');
        if (!form) return;

        // Мебель для персонала → фильтр → совмещаем разделитель заголовка с линией сортировки.
        const layout = filter.closest('.list_filt');
        const toolbar = layout?.querySelector('.catalog-page__top');
        const heading = filter.querySelector('.filter__top');
        const title = heading?.querySelector('.filter__title');
        if (layout && toolbar && title) {
            const desktop = window.matchMedia('(min-width: 993px) and (pointer: fine)');
            const alignDividers = () => {
                if (!desktop.matches) return;

                const toolbarBottom = toolbar.getBoundingClientRect().bottom - layout.getBoundingClientRect().top;
                const titleBottom = title.getBoundingClientRect().bottom - filter.getBoundingClientRect().top;
                const borderWidth = parseFloat(getComputedStyle(heading).borderBottomWidth);
                const gap = Math.max(0, toolbarBottom - titleBottom - borderWidth);
                heading.style.setProperty('--catalog-filter-heading-gap', gap + 'px');
            };

            const dividerObserver = new ResizeObserver(alignDividers);
            dividerObserver.observe(toolbar);
            dividerObserver.observe(title);
            desktop.addEventListener('change', alignDividers);
            alignDividers();
        }

        const clear = () => {
            form.reset();
            for (const checkbox of document.querySelectorAll('.catalog-page__top input[type="checkbox"]')) {
                checkbox.checked = checkbox.defaultChecked;
            }
        };

        filter.querySelector('.filter__top-del')?.addEventListener('click', (event) => {
            event.preventDefault();
            clear();
        });
        form.querySelector('#del_filter')?.addEventListener('click', clear);
    }, { once: true });
})();
