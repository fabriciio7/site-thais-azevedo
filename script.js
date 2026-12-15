window.addEventListener('scroll', function () {
    var header = document.querySelector('.topo');
    if (window.scrollY > 50) {
        header.classList.add('topo-scroll');
    } else {
        header.classList.remove('topo-scroll');
    }
});
var linksDoMenu = document.querySelectorAll('.menu a');
var checkboxMenu = document.getElementById('menu-toggle');

linksDoMenu.forEach(function (link) {
    link.addEventListener('click', function () {
        checkboxMenu.checked = false;
    });
});