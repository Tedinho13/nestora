const listingsSection = document.querySelectorAll(".listings__section");

const swipeCarousel = (e, listingGroup) => {
  const listingGroupWidth = listingGroup.clientWidth;
  const classList = e.currentTarget.classList;

  if (classList.contains("arrow-backward")) {
    listingGroup.scrollBy({ left: -listingGroupWidth, behavior: "smooth" });
  }
  if (classList.contains("arrow-forward")) {
    listingGroup.scrollBy({
      left: listingGroupWidth,
      behavior: "smooth",
    });
  }
};

listingsSection.forEach((section) => {
  const listingGroup = section.querySelector(".listing__group");
  const arrow = section.querySelectorAll(".arrow");

  arrow.forEach((arr) =>
    arr.addEventListener("click", (e) => swipeCarousel(e, listingGroup)),
  );
});

// INDICATORS MENUS

function setupTabIndicator(
  linksSelector,
  indicatorSelector,
  listSelector,
  activeClass,
) {
  const links = document.querySelectorAll(linksSelector);
  const indicator = document.querySelector(indicatorSelector);
  const list = document.querySelector(listSelector);

  const move = (link) => {
    const linkRect = link.getBoundingClientRect();
    const listRect = list.getBoundingClientRect();
    indicator.style.left = `${linkRect.left - listRect.left}px`;
    indicator.style.width = `${linkRect.width}px`;
  };

  links.forEach((link) =>
    link.addEventListener("click", (e) => {
      e.preventDefault();
      links.forEach((l) => l.classList.remove(activeClass));
      link.classList.add(activeClass);
      move(link);
    }),
  );

  window.addEventListener("load", () => {
    const active = document.querySelector(`.${activeClass}`);
    if (active) move(active);
  });
}

setupTabIndicator(
  ".category-nav__link",
  ".category-nav__indicator",
  ".category-nav__list",
  "category-nav__link--active",
);
setupTabIndicator(
  ".footer-menu__link",
  ".footer-menu__indicator",
  ".footer-menu__list",
  "footer-menu__link--active",
);
