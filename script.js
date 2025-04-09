new Swiper('.card-wrapper', {
    // Optional parameters
    direction: 'horizontal',
    loop: true,
    centeredSlides: false,
    slidesPerView: 3,
  
    // If we need pagination
    pagination: {
      el: '.swiper-pagination',
    },
  
    // Navigation arrows
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
});

