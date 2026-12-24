/**
 * Prashanth.dev — Portfolio Interactions (jQuery 3.7.1)
 */
$(function () {
    'use strict';

    $('html').addClass('js-enabled');
    $('.js-current-year').text(new Date().getFullYear());

    const $today = $('.js-today-date');
    if ($today.length) {
        $today.text(new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }));
    }

    const page = $('body').data('page');
    if (page) $('.p-nav .p-nav-link[data-nav="' + page + '"]').addClass('is-active');

    $('#mobileToggle').on('click', function () {
        const $nav = $('#primaryNav');
        const open = $nav.toggleClass('is-open').hasClass('is-open');
        $(this).attr('aria-expanded', open ? 'true' : 'false');
    });

    $('.p-nav a').on('click', function () {
        $('#primaryNav').removeClass('is-open');
        $('#mobileToggle').attr('aria-expanded', 'false');
    });

    const $topBtn = $('#scrollTopBtn');
    $(window).on('scroll', function () {
        $topBtn.toggleClass('is-visible', $(this).scrollTop() > 220);
    });
    $topBtn.on('click', function () { $('html, body').animate({ scrollTop: 0 }, 380); });

    $('#printResumeBtn, #printBiodataBtn').on('click', function () { window.print(); });
    if (window.location.search.indexOf('print=1') !== -1) {
        setTimeout(function () { window.print(); }, 350);
    }

    const $revs = $('.reveal');
    if ('IntersectionObserver' in window) {
        const obs = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    $(entry.target).addClass('is-revealed');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08 });
        $revs.each(function () { obs.observe(this); });
    } else {
        $revs.addClass('is-revealed');
    }

    const $cf = $('#contactForm');
    if ($cf.length) {
        const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        function setErr(id, msg) {
            const $e = $('#err_' + id);
            const $f = $e.closest('.c-field');
            if (msg) { $e.text(msg); $f.addClass('has-error'); return false; }
            $e.text(''); $f.removeClass('has-error'); return true;
        }
        const vName = () => $.trim($('#cName').val()).length >= 2 ? setErr('cName', '') : setErr('cName', 'Enter your name (min 2 chars).');
        const vEmail = () => emailRe.test($.trim($('#cEmail').val())) ? setErr('cEmail', '') : setErr('cEmail', 'Enter a valid email address.');
        const vSub = () => $.trim($('#cSubject').val()) ? setErr('cSubject', '') : setErr('cSubject', 'Enter a subject.');
        const vMsg = () => $.trim($('#cMessage').val()).length >= 10 ? setErr('cMessage', '') : setErr('cMessage', 'Enter at least 10 characters.');

        $('#cName').on('blur', vName);
        $('#cEmail').on('blur', vEmail);
        $('#cSubject').on('blur', vSub);
        $('#cMessage').on('blur', vMsg);

        $cf.on('submit', function (e) {
            e.preventDefault();
            if (![vName(), vEmail(), vSub(), vMsg()].includes(false)) {
                const href = 'mailto:prashu333999@gmail.com?subject=' + encodeURIComponent($.trim($('#cSubject').val()))
                    + '&body=' + encodeURIComponent('From: ' + $.trim($('#cName').val()) + ' (' + $.trim($('#cEmail').val()) + ')\n\n' + $.trim($('#cMessage').val()));
                $('#contactSuccess').html('<strong>Message validated!</strong> <a href="' + href + '">Open your email app</a> to send to prashu333999@gmail.com.').prop('hidden', false);
                $cf[0].reset();
            }
        });
    }
});
