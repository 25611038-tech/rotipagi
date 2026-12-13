/*!
* Start Bootstrap - Creative v7.0.7 (https://startbootstrap.com/theme/creative)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-creative/blob/master/LICENSE)
*/
//
// Scripts
// 

window.addEventListener('DOMContentLoaded', event => {

    // Navbar shrink function
    var navbarShrink = function () {
        const navbarCollapsible = document.body.querySelector('#mainNav');
        if (!navbarCollapsible) {
            return;
        }
        if (window.scrollY === 0) {
            navbarCollapsible.classList.remove('navbar-shrink')
        } else {
            navbarCollapsible.classList.add('navbar-shrink')
        }

    };

    // Shrink the navbar 
    navbarShrink();

    // Shrink the navbar when page is scrolled
    document.addEventListener('scroll', navbarShrink);

    // Activate Bootstrap scrollspy on the main nav element
    const mainNav = document.body.querySelector('#mainNav');
    if (mainNav) {
        new bootstrap.ScrollSpy(document.body, {
            target: '#mainNav',
            rootMargin: '0px 0px -40%',
        });
    };

    // Collapse responsive navbar when toggler is visible
    const navbarToggler = document.body.querySelector('.navbar-toggler');
    const responsiveNavItems = [].slice.call(
        document.querySelectorAll('#navbarResponsive .nav-link:not(.dropdown-toggle), #navbarResponsive .dropdown-item')
    );
    responsiveNavItems.map(function (responsiveNavItem) {
        responsiveNavItem.addEventListener('click', () => {
            if (window.getComputedStyle(navbarToggler).display !== 'none') {
                navbarToggler.click();
            }
        });
    });

    // Activate SimpleLightbox plugin for portfolio items
    new SimpleLightbox({
        elements: '#portfolio a.portfolio-box'
    });

    // ===== Kustomisasi Roti Pagi: kirim data formulir ke Google Sheets =====
    // Ganti dengan URL Web App hasil deploy Google Apps Script milik Anda
    const scriptURL = 'https://script.google.com/macros/s/AKfycbzVtoo4WyAmkR1PckYg8t8KougHdFflEHM56qDfCzC0mT0w1gZuloXk_69NCAXr_6zB/exec';

    function kirimFormulir(formId, prefix) {
        const form = document.getElementById(formId);
        const tombol = document.getElementById(prefix + 'Button');
        const pesanSukses = document.getElementById(prefix + 'Success');
        const pesanGagal = document.getElementById(prefix + 'Error');
        form.addEventListener('submit', e => {
            e.preventDefault();
            const teksAsli = tombol.innerHTML;
            tombol.innerHTML = 'Sedang Mengirim...';
            tombol.disabled = true;
            pesanSukses.classList.add('d-none');
            pesanGagal.classList.add('d-none');
            fetch(scriptURL, { method: 'POST', mode: 'no-cors', body: new FormData(form) })
                .then(() => {
                    pesanSukses.classList.remove('d-none');
                    form.reset();
                })
                .catch(error => {
                    console.error('Error!', error.message);
                    pesanGagal.classList.remove('d-none');
                })
                .finally(() => {
                    tombol.innerHTML = teksAsli;
                    tombol.disabled = false;
                });
        });
    }
    kirimFormulir('formCustom', 'custom');
    kirimFormulir('formOnline', 'online');
    // Tanggal pengambilan minimal hari ini
    document.getElementById('cTanggal').min = new Date().toISOString().split('T')[0];

});
