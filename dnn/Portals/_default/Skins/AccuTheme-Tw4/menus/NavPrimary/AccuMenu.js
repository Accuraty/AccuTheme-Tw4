// AccuTheme-Tw4 NavPrimary - close open dropdowns on a click outside them or on Escape.
// <details> has no light-dismiss of its own, see https://github.com/Accuraty/AccuTheme-Tw4/issues/95
(() => {
  const openDropdowns = () => [
    ...document.querySelectorAll('details[data-menu-dropdown][open]'),
  ];

  document.addEventListener('click', (event) => {
    openDropdowns().forEach((dropdown) => {
      if (!dropdown.contains(event.target)) {
        dropdown.open = false;
      }
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') {
      return;
    }
    const dropdowns = openDropdowns();
    // Document order puts the outermost first, so focus returns to the top-level item
    const focusOwner = dropdowns.find((dropdown) =>
      dropdown.contains(document.activeElement)
    );
    dropdowns.forEach((dropdown) => {
      dropdown.open = false;
    });
    focusOwner?.querySelector(':scope > summary').focus();
  });
})();
