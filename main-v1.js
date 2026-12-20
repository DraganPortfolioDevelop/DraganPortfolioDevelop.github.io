// ------------------ nav - menu-open

$(document).ready(function(){
  $(".ham-burger, .nav ul li a").click(function(){

    $(".nav").toggleClass("open")
    $(".ham-burger").toggleClass("active")
  })
})

// ------------------ Background video

// ------------------ Background Video
$(document).ready(function () {

    const videoEl = document.getElementById('bg-video');

    if (!videoEl) return;

    // Video je spreman za prikaz
    function showVideo() {
        videoEl.classList.add('is-ready');
    }

    // Čekamo da video može da počne reprodukciju
    videoEl.addEventListener('canplay', function () {
        showVideo();
    }, { once: true });

    // Ako je video već spreman
    if (videoEl.readyState >= 3) {
        showVideo();
    }

    // Pokretanje videa
    videoEl.muted = true;

    const playPromise = videoEl.play();

    if (playPromise !== undefined) {
        playPromise.catch(function (error) {
            console.log('Video autoplay blocked:', error);

            // Pokušaj ponovnog pokretanja na prvu interakciju
            $(document).one('click touchstart', function () {
                videoEl.play().catch(function () {});
            });
        });
    }

});

// $(document).ready(function() {
//   const $video = $('#bg-video');
//   if ($video.length) {
//       const videoEl = $video[0];
//       videoEl.play();
//   }

//   const videoEl = $video[0]; // Get the native DOM element
  
//   // Ensure video plays only once (remove loop if exists)
//   $video.removeAttr('loop');
  
//   // Pause video when it ends
//   $video.on('ended', function() {
//     videoEl.pause();
//   });
  
//   // Try autoplay first
//   videoEl.play().catch(function(error) {
//     console.log('Autoplay blocked, will play on first interaction');
    
//     // Fallback: Play on first click/touch (only once)
//     $(document).one('click touchstart', function() {
//       videoEl.play();
//     });
//   });
// });

// ------------------ Arrow scroll the page back to the top
$(document).ready(function() {
  const $scrollButton = $('.scroll-to-top');
  
  // Show/hide button based on scroll position
  $(window).scroll(function() {
    const scrollTop = $(this).scrollTop();
    const windowHeight = $(this).height();
    const docHeight = $(document).height();
    
    // Calculate scroll percentage
    const scrollPercent = (scrollTop / (docHeight - windowHeight)) * 100;
    
    // Update progress ring
    $('.progress-circle circle').css('stroke-dashoffset', 100 - scrollPercent);
    
    // Toggle visibility
    if (scrollTop > 300) {
      $scrollButton.addClass('visible');
    } else {
      $scrollButton.removeClass('visible');
    }
  }).trigger('scroll');

  // Smooth scroll to top
  $scrollButton.on('click', function(e) {
    e.preventDefault();
    $('html, body').animate({
      scrollTop: 0
    }, 800, 'easeInOutQuint');
    
    // Add click animation
    $(this).addClass('clicked');
    setTimeout(() => $(this).removeClass('clicked'), 300);
  });
  
  // Add easing function for smooth scrolling
  $.extend($.easing, {
    easeInOutQuint: function(x, t, b, c, d) {
      if ((t/=d/2) < 1) return c/2*t*t*t*t*t + b;
      return c/2*((t-=2)*t*t*t*t + 2) + b;
    }
  });
});
// $(document).ready(function() {
//   $(window).scroll(function() {
//     if ($(this).scrollTop() > 100) {
//       $('.scroll-to-top').fadeIn();
//     } else {
//       $('.scroll-to-top').fadeOut();
//     }
//   });

//   $(window).trigger('scroll'); // Trigger scroll event on page load

//   $('.scroll-to-top').click(function() {
//     $('html, body').animate({scrollTop : 0}, 100);
//     return false;
//   });
// });

// ------------------ Highlight each second line
$(".accordian-container p span").each(function(index){
  if (index % 2 == 1) {
    $(this).parent().css({"background-color": "#AC7D88", "border-radius": "0 1rem 0 1rem"});
  }
});

// ------------------ Create an infinite horizontal scroll animation
$(document).ready(function() {
  // Initialize scroller
  $('.brands-scroller').attr('data-animated', 'true');
});

// Video La Folie - ciklus se ponavlja — video → tekst → pauza 3s → video → ...
$(document).ready(function () {
  const $typingElement = $('#typingElement');
  const $videoContainer = $('#videoContainer');
  const $video = $('#serviceVideo');

  // Linije teksta — ispisuju se odjednom, jedna ispod druge
  const lines = [
    'Marka Oreškovića 9, Beograd',
    'Zakažite termin',
    'Telefon: +381 64 9329522',
    'Lepota počinje frizurom, a završava osmehom!',
    'Salon La Folie'
  ];

  let videoPlayed = false;
  let cycleTimeout = null;

  // Prikaži ceo tekst odjednom
  function showText() {
    $videoContainer.addClass('video-ended');

    // Ispiši sve linije odjednom, jednu ispod druge
    $typingElement.html(
      lines.map(line => `<div class="typing-line">${line}</div>`).join('')
    );
  }

  // Sakrij tekst i vrati video na početak
  function resetAndReplay() {
    // Ukloni klasu — CSS će sakriti tekst
    $videoContainer.removeClass('video-ended');

    // Sačekaj da se CSS tranzicija završi (0.8s) pre nego što resetujemo video
    setTimeout(() => {
      $typingElement.empty();
      $video[0].currentTime = 0;
      $video[0].play().then(() => {
        console.log('Video restarted');
      }).catch((error) => {
        console.log('Video restart failed:', error);
        // Ako video ne može da se pusti, ponovo prikaži tekst
        showText();
      });
    }, 900);
  }

  // Pusti video kada je element u vidokrugu
  function playVideoWhenVisible() {
    if (videoPlayed) return;

    const element = $videoContainer[0];
    const rect = element.getBoundingClientRect();
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;

    if (rect.top <= windowHeight * 0.8 && rect.bottom >= 0) {
      $video[0].play().then(() => {
        console.log('Video started playing');
        videoPlayed = true;
      }).catch((error) => {
        console.log('Video play failed, showing text directly:', error);
        showText();
      });
    }
  }

  // Kada video završi — prikaži tekst, pa posle 3s ponovo pokreni video
  $video.on('ended', function () {
    console.log('Video ended - showing text');
    showText();

    // Pauza 3 sekunde, zatim reset i ponovo pokretanje videa
    cycleTimeout = setTimeout(() => {
      resetAndReplay();
    }, 3000);
  });

  // Ako video baci grešku — prikaži tekst odmah
  $video.on('error', function () {
    console.log('Video error - showing text directly');
    showText();
  });

  // Osiguraj da video ne loopuje
  $video.attr('loop', false);

  // Ako je video već završio (učitano brzo)
  if ($video[0].readyState >= 3 && $video[0].ended) {
    showText();
    cycleTimeout = setTimeout(() => {
      resetAndReplay();
    }, 3000);
  }

  // Scroll event
  $(window).on('scroll', playVideoWhenVisible);

  // Provera na učitavanju
  playVideoWhenVisible();

  // Fallback: ako video ne triggeruje ended u 10s, prikaži tekst
  setTimeout(function () {
    if (!$videoContainer.hasClass('video-ended') && !videoPlayed) {
      console.log('Fallback triggered - showing text');
      $video[0].pause();
      showText();
      cycleTimeout = setTimeout(() => {
        resetAndReplay();
      }, 3000);
    }
  }, 10000);
});

// =====================================
// GALERIJA — pokretanje i zaustavljanje videa
// =====================================

function playGalleryVideo(button) {
  const currentItem = button.closest('.gallery-item');
  const currentVideo = currentItem.querySelector('.gallery-video');

  if (!currentVideo) return;

  // Osiguraj da je video mute po defaultu
  currentVideo.muted = true;

  // Zaustavi sve druge videe
  document.querySelectorAll('.gallery-item').forEach(item => {
    const video = item.querySelector('.gallery-video');
    if (video && video !== currentVideo) {
      video.pause();
      video.currentTime = 0;
      item.classList.remove('is-playing');
    }
  });

  // Prikaži video
  currentItem.classList.add('is-playing');

  requestAnimationFrame(() => {
    if (currentVideo.readyState === 0) {
      currentVideo.load();
    }

    const playPromise = currentVideo.play();
    if (playPromise !== undefined) {
      playPromise.catch((error) => {
        console.error('Video play error:', error);
        currentItem.classList.remove('is-playing');
      });
    }
  });
}

// Vrati fotografiju kada se video završi
document.querySelectorAll('.gallery-video').forEach(video => {
  video.addEventListener('ended', function () {
    this.pause();
    this.currentTime = 0;
    this.closest('.gallery-item').classList.remove('is-playing');
  });

  video.addEventListener('error', function () {
    console.error('Video error:', this.error);
    this.closest('.gallery-item').classList.remove('is-playing');
  });
});

// =====================================
// STRELICE ZA NAVIGACIJU NA DESKTOPU
// =====================================

function scrollGallery(button, direction) {
  const wrapper = button.closest('.gallery-slider-wrapper');
  const grid = wrapper.querySelector('.gallery-grid');
  const item = grid.querySelector('.gallery-item');

  if (!item) return;

  const gridStyle = getComputedStyle(grid);
  const gap = parseFloat(gridStyle.gap) || 0;
  const itemWidth = item.offsetWidth + gap;

  grid.scrollBy({
    left: direction * itemWidth,
    behavior: 'smooth'
  });
}

function updateNavVisibility() {
  document.querySelectorAll('.gallery-slider-wrapper').forEach(wrapper => {
    const grid = wrapper.querySelector('.gallery-grid');
    const prev = wrapper.querySelector('.gallery-nav-prev');
    const next = wrapper.querySelector('.gallery-nav-next');

    if (!grid || !prev || !next) return;

    const atStart = grid.scrollLeft <= 0;
    const atEnd = grid.scrollLeft + grid.clientWidth >= grid.scrollWidth - 1;

    prev.style.opacity = atStart ? '0.3' : '1';
    prev.style.pointerEvents = atStart ? 'none' : 'auto';
    next.style.opacity = atEnd ? '0.3' : '1';
    next.style.pointerEvents = atEnd ? 'none' : 'auto';
  });
}

// =====================================
// ONEMOGUĆI DESNI KLIK NA VIDEO (sprečava "Save video as...")
// =====================================

document.querySelectorAll('.gallery-video').forEach(video => {
  video.addEventListener('contextmenu', e => e.preventDefault());
});

document.querySelectorAll('.gallery-grid').forEach(grid => {
  grid.addEventListener('scroll', updateNavVisibility);
});

updateNavVisibility();
// // Galerija - pokretanje i zaustavljanje videa
// function playGalleryVideo(button) {
//   const currentItem = button.closest('.gallery-item');
//   const currentVideo = currentItem.querySelector('.gallery-video');

//   if (!currentVideo) return;

//   // Zaustavi sve druge videe
//   document.querySelectorAll('.gallery-item').forEach(item => {
//     const video = item.querySelector('.gallery-video');
//     if (video && video !== currentVideo) {
//       video.pause();
//       video.currentTime = 0;
//       item.classList.remove('is-playing');
//     }
//   });

//   // Prikaži video
//   currentItem.classList.add('is-playing');

//   requestAnimationFrame(() => {
//     if (currentVideo.readyState === 0) {
//       currentVideo.load();
//     }

//     const playPromise = currentVideo.play();
//     if (playPromise !== undefined) {
//       playPromise.catch((error) => {
//         console.error('Video play error:', error);
//         currentItem.classList.remove('is-playing');
//       });
//     }
//   });
// }

// // Vrati fotografiju kada se video završi
// document.querySelectorAll('.gallery-video').forEach(video => {
//   video.addEventListener('ended', function () {
//     this.pause();
//     this.currentTime = 0;
//     this.closest('.gallery-item').classList.remove('is-playing');
//   });

//   video.addEventListener('error', function () {
//     console.error('Video error:', this.error);
//     this.closest('.gallery-item').classList.remove('is-playing');
//   });
// });

// // Strelice za navigaciju na desktopu
// function scrollGallery(button, direction) {
//   const wrapper = button.closest('.gallery-slider-wrapper');
//   const grid = wrapper.querySelector('.gallery-grid');
//   const item = grid.querySelector('.gallery-item');

//   if (!item) return;

//   const gridStyle = getComputedStyle(grid);
//   const gap = parseFloat(gridStyle.gap) || 0;
//   const itemWidth = item.offsetWidth + gap;

//   grid.scrollBy({
//     left: direction * itemWidth,
//     behavior: 'smooth'
//   });
// }

// function updateNavVisibility() {
//   document.querySelectorAll('.gallery-slider-wrapper').forEach(wrapper => {
//     const grid = wrapper.querySelector('.gallery-grid');
//     const prev = wrapper.querySelector('.gallery-nav-prev');
//     const next = wrapper.querySelector('.gallery-nav-next');

//     if (!grid || !prev || !next) return;

//     const atStart = grid.scrollLeft <= 0;
//     const atEnd = grid.scrollLeft + grid.clientWidth >= grid.scrollWidth - 1;

//     prev.style.opacity = atStart ? '0.3' : '1';
//     prev.style.pointerEvents = atStart ? 'none' : 'auto';
//     next.style.opacity = atEnd ? '0.3' : '1';
//     next.style.pointerEvents = atEnd ? 'none' : 'auto';
//   });
// }

// document.querySelectorAll('.gallery-grid').forEach(grid => {
//   grid.addEventListener('scroll', updateNavVisibility);
// });

// updateNavVisibility();

// // Play video (ako već nije u drugom JS fajlu)
// function playGalleryVideo(button) {
//   const currentItem = button.closest('.gallery-item');
//   const currentVideo = currentItem.querySelector('.gallery-video');

//   if (!currentVideo) return;

//   document.querySelectorAll('.gallery-item').forEach(item => {
//     const video = item.querySelector('.gallery-video');
//     if (video && video !== currentVideo) {
//       video.pause();
//       video.currentTime = 0;
//       item.classList.remove('is-playing');
//     }
//   });

//   currentItem.classList.add('is-playing');

//   requestAnimationFrame(() => {
//     if (currentVideo.readyState === 0) {
//       currentVideo.load();
//     }

//     const playPromise = currentVideo.play();
//     if (playPromise !== undefined) {
//       playPromise.catch((error) => {
//         console.error('Video play error:', error);
//         currentItem.classList.remove('is-playing');
//       });
//     }
//   });
// }

// document.querySelectorAll('.gallery-video').forEach(video => {
//   video.addEventListener('ended', function () {
//     this.pause();
//     this.currentTime = 0;
//     this.closest('.gallery-item').classList.remove('is-playing');
//   });

//   video.addEventListener('error', function () {
//     console.error('Video error:', this.error);
//     this.closest('.gallery-item').classList.remove('is-playing');
//   });
// });


// ------------------ Pick up from Instagram top 6 posts for gallery
// $(document).ready(function() {
//   var profileId = "your-instagram-profile-id";
//   var accessToken = "your-access-token";

//   $.ajax({
//     type: "GET",
//   url: "https://api.instagram.com/v1/users/" + profileId + "/media/recent/?access_token=" + accessToken + "&count=6",
//     dataType: "jsonp",
//     success: function(response) {
//       var images = response.data;
      
//       images.forEach(function(image) {
//         var imageUrl = image.images.standard_resolution.url;
//         var caption = image.caption.text;
        
//         $("#instagram-gallery").append("<img class='instagram-image' src='" + imageUrl + "' alt='" + caption + "'>");
//       });
//     },
//     error: function() {
//       console.log("Error loading Instagram images");
//     }
//   });
// });











