/**
* Template Name: Dewi
* Template URL: https://bootstrapmade.com/dewi-free-multi-purpose-html-template/
* Updated: Aug 07 2024 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  mobileNavToggleBtn.addEventListener('click', mobileNavToogle);

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
      filters.addEventListener('click', function() {
        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
        this.classList.add('filter-active');
        initIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        if (typeof aosInit === 'function') {
          aosInit();
        }
      }, false);
    });

  });

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function(e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);

})();

class PortfolioItem {
  constructor(id, title, category, description, imgSrc, gallery, detailsLink) {
    this.id = id;
    this.title = title;
    this.category = category;
    this.description = description;
    this.imgSrc = imgSrc;
    this.gallery = gallery;
    this.detailsLink = detailsLink;
  }
  createHtml() {
    return `
      <div class="col-lg-4 col-md-6 portfolio-item isotope-item ${this.category}">
        <div class="portfolio-content h-100">
          <img src="${this.imgSrc}" class="img-fluid" alt="${this.title}">
          <div class="portfolio-info">
            <h4>${this.title}</h4>
            <p>${this.description}</p>
            <a href="${this.imgSrc}" title="${this.title}" data-gallery="${this.gallery}" class="glightbox preview-link">
              <i class="bi bi-zoom-in"></i>
            </a>
            <a href="${this.detailsLink}" title="More Details" class="details-link">
              <i class="bi bi-link-45deg"></i>
            </a>
          </div>
        </div>
      </div>`;
  }
}

const portfolioList = [
  new PortfolioItem(1, "App 1", "filter-app", "Lorem ipsum, dolor sit amet consectetur", "assets/img/portfolio/app-1.jpg", "portfolio-gallery-app", "portfolio-details.html"),
  new PortfolioItem(2, "Product 1", "filter-product", "Lorem ipsum, dolor sit amet consectetur", "assets/img/portfolio/product-1.jpg", "portfolio-gallery-product", "portfolio-details.html"),
  new PortfolioItem(3, "Branding 1", "filter-branding", "Lorem ipsum, dolor sit amet consectetur", "assets/img/portfolio/branding-1.jpg", "portfolio-gallery-branding", "portfolio-details.html"),
  new PortfolioItem(4, "Books 1", "filter-books", "Lorem ipsum, dolor sit amet consectetur", "assets/img/portfolio/books-1.jpg", "portfolio-gallery-book", "portfolio-details.html"),
  new PortfolioItem(5, "App 2", "filter-app", "Lorem ipsum, dolor sit amet consectetur", "assets/img/portfolio/app-2.jpg", "portfolio-gallery-app", "portfolio-details.html"),
  new PortfolioItem(6, "Product 2", "filter-product", "Lorem ipsum, dolor sit amet consectetur", "assets/img/portfolio/product-2.jpg", "portfolio-gallery-product", "portfolio-details.html"),
  new PortfolioItem(7, "Branding 2", "filter-branding", "Lorem ipsum, dolor sit amet consectetur", "assets/img/portfolio/branding-2.jpg", "portfolio-gallery-branding", "portfolio-details.html"),
  new PortfolioItem(8, "Books 2", "filter-books", "Lorem ipsum, dolor sit amet consectetur", "assets/img/portfolio/books-2.jpg", "portfolio-gallery-book", "portfolio-details.html"),
  new PortfolioItem(9, "App 3", "filter-app", "Lorem ipsum, dolor sit amet consectetur", "assets/img/portfolio/app-3.jpg", "portfolio-gallery-app", "portfolio-details.html"),
  new PortfolioItem(10, "Product 3", "filter-product", "Lorem ipsum, dolor sit amet consectetur", "assets/img/portfolio/product-3.jpg", "portfolio-gallery-product", "portfolio-details.html"),
  new PortfolioItem(11, "Branding 3", "filter-branding", "Lorem ipsum, dolor sit amet consectetur", "assets/img/portfolio/branding-3.jpg", "portfolio-gallery-branding", "portfolio-details.html"),
  new PortfolioItem(12, "Books 3", "filter-books", "Lorem ipsum, dolor sit amet consectetur", "assets/img/portfolio/books-3.jpg", "portfolio-gallery-book", "portfolio-details.html")
];

const container = document.querySelector('.isotope-container');
for(let i = 0 ; i<portfolioList.length;i++){
  container.innerHTML += portfolioList[i].createHtml();
}
class ServiceItem{
  constructor(id,title,description,imgSrc,iconClass,delay,detailsLink){
    this.id = id;
    this.title = title;
    this.description = description;
    this.imgSrc = imgSrc;
    this.iconClass = iconClass;
    this.delay = delay;
    this.detailsLink = detailsLink;
  }
  createHtml(){
    return `
      <div class="col-xl-4 col-md-6" data-aos="zoom-in" data-aos-delay="${this.delay}">
        <div class="service-item">
          <div class="img">
            <img src="${this.imgSrc}" class="img-fluid" alt="${this.title}">
          </div>
          <div class="details position-relative">
            <div class="icon">
              <i class="bi ${this.iconClass}"></i>
            </div>
            <a href="${this.detailsLink}" class="stretched-link">
              <h3>${this.title}</h3>
            </a>
            <p>${this.description}</p>
          </div>
        </div>
      </div>`;
  }
}

const servicesList = [
  new ServiceItem(
    1, 
    "Nesciunt Mete", 
    "Provident nihil minus qui consequatur non omnis maiores. Eos accusantium minus dolores iure perferendis.", 
    "assets/img/services-1.jpg", 
    "bi-activity", 
    "200"
  ),
  new ServiceItem(
    2, 
    "Eosle Commodi", 
    "Ut autem aut autem non a. Sint sint sit facilis nam iusto sint. Libero corrupti neque eum hic non ut nesciunt dolorem.", 
    "assets/img/services-2.jpg", 
    "bi-broadcast", 
    "300"
  ),
  new ServiceItem(
    3, 
    "Ledo Markt", 
    "Ut excepturi voluptatem nisi sed. Quidem fuga consequatur. Minus ea aut. Vel qui id voluptas adipisci eos earum corrupti.", 
    "assets/img/services-3.jpg", 
    "bi-easel", 
    "400"
  )
];

const servicesContainer = document.querySelector('#services .row');
for(let i = 0 ;i<servicesList.length;i++){
  servicesContainer.innerHTML += servicesList[i].createHtml()
}