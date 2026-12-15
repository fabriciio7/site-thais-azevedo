window.addEventListener('scroll', function () {
    var header = document.querySelector('.topo');
    if (window.scrollY > 50) {
        header.classList.add('topo-scroll');
    } else {
        header.classList.remove('topo-scroll');
    }
});