document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menuToggle');
    const sidebarMenu = document.querySelector('.sidebar-menu');
    const overlay = document.getElementById('sidebarOverlay');
    
    if (menuToggle && sidebarMenu && overlay) {
        menuToggle.addEventListener('click', function() {
            sidebarMenu.classList.toggle('active');
            overlay.classList.toggle('active');
        });
        
        overlay.addEventListener('click', function() {
            sidebarMenu.classList.remove('active');
            overlay.classList.remove('active');
        });
        
        sidebarMenu.querySelectorAll('a').forEach(function(link) {
            link.addEventListener('click', function() {
                sidebarMenu.classList.remove('active');
                overlay.classList.remove('active');
            });
        });
    }
});