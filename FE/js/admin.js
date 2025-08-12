document.addEventListener('DOMContentLoaded', () => {
    let infoAside = document.querySelector('.info-aside');

    let tabLinks = {
        dashboard: document.querySelector('.link-dashboard'),
        in4: document.querySelector('.link-in4'),
        film: document.querySelector('.link-film'),
        showtimes: document.querySelector('.link-showtimes'),
        admin: document.querySelector('.link-admin'),
        users: document.querySelector('.link-users'),
        pay: document.querySelector('.link-pay')
    };

    function activateTab(tab) {
        infoAside.classList.remove('show-dashboard', 'show-film', 'show-showtimes', 'show-admin', 'show-users', 'show-in4', 'show-pay');
        infoAside.classList.add(`show-${tab}`);

        Object.keys(tabLinks).forEach(key => {
            tabLinks[key].classList.toggle('active', key === tab);
        });
    }

    tabLinks.dashboard.addEventListener('click', (e) => {
        e.preventDefault();
        activateTab('dashboard');
    });

    tabLinks.in4.addEventListener('click', (e) => {
        e.preventDefault();
        activateTab('in4');
    });

    tabLinks.film.addEventListener('click', (e) => {
        e.preventDefault();
        activateTab('film');
    });

    tabLinks.showtimes.addEventListener('click', (e) => {
        e.preventDefault();
        activateTab('showtimes');
    });

    tabLinks.admin.addEventListener('click', (e) => {
        e.preventDefault();
        activateTab('admin');
    });

    tabLinks.users.addEventListener('click', (e) => {
        e.preventDefault();
        activateTab('users');
    });

    tabLinks.pay.addEventListener('click', (e) => {
        e.preventDefault();
        activateTab('pay');
    });

    activateTab('dashboard');

    let modal = document.getElementById('addFilmModal');
    let btn = document.querySelector('.btn.add-btn');

    modal.addEventListener('show.bs.modal', function () {
        btn.classList.add('modal-open-btn');
    });

    modal.addEventListener('hidden.bs.modal', function () {
        btn.classList.remove('modal-open-btn');
    });

    document.querySelectorAll('.dropdown-menu .dropdown-item').forEach(function (item) {
        item.addEventListener('click', function (e) {
            let inputGroup = e.target.closest('.input-group');
            let input = inputGroup.querySelector('input.form-control');
            let button = inputGroup.querySelector('.dropdown-toggle');

            input.value = e.target.textContent.trim();

            let dropdown = bootstrap.Dropdown.getInstance(button) || new bootstrap.Dropdown(button);
            dropdown.hide();
            button.blur();
        });
    });
});