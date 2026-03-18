document.addEventListener('DOMContentLoaded', function() {
    const tabs = document.querySelectorAll('.tabs');
    tabs.forEach(tab => {
        const tabList = tab.querySelector('ul[role="tablist"]');
        const tabPanels = tab.querySelectorAll('[role="tabpanel"]');
        const tabLinks = tab.querySelectorAll('a');

        tabList.addEventListener('click', e => {
            if (e.target.tagName === 'A') {
                e.preventDefault();

                // Remove 'active' class from all tabs and panels
                tabLinks.forEach(link => link.classList.remove('active'));
                tabPanels.forEach(panel => panel.classList.remove('active'));

                // Add 'active' class to the clicked tab and panel
                const clickedTab = e.target;
                clickedTab.classList.add('active');
                const targetPanelId = clickedTab.getAttribute('href').substring(1);
                const targetPanel = tab.querySelector(`#${targetPanelId}`);
                targetPanel.classList.add('active');
            }
        });

        // Set the first tab and panel as active by default
        tabLinks[0].classList.add('active');
        tabPanels[0].classList.add('active');
    });
});
    