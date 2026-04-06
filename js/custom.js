// to get current year
function getYear() {
    var currentDate = new Date();
    var currentYear = currentDate.getFullYear();
    document.querySelector("#displayYear").innerHTML = currentYear;
}

getYear();


// isotope js
$(window).on('load', function () {
    $('.filters_menu li').click(function () {
        $('.filters_menu li').removeClass('active');
        $(this).addClass('active');

        var data = $(this).attr('data-filter');
        $grid.isotope({
            filter: data
        })
    });

    var $grid = $(".grid").isotope({
        itemSelector: ".all",
        percentPosition: false,
        masonry: {
            columnWidth: ".all"
        }
    })
});

// nice select
$(document).ready(function() {
    $('select').niceSelect();
  });

/** google_map js **/
function myMap() {
    var mapProp = {
        center: new google.maps.LatLng(40.712775, -74.005973),
        zoom: 18,
    };
    var map = new google.maps.Map(document.getElementById("googleMap"), mapProp);
}

// client section owl carousel
$(".client_owl-carousel").owlCarousel({
    loop: true,
    margin: 0,
    dots: false,
    nav: true,
    navText: [],
    autoplay: true,
    autoplayHoverPause: true,
    navText: [
        '<i class="fa fa-angle-left" aria-hidden="true"></i>',
        '<i class="fa fa-angle-right" aria-hidden="true"></i>'
    ],
    responsive: {
        0: {
            items: 1
        },
        768: {
            items: 2
        },
        1000: {
            items: 2
        }
    }
});

// ===== Shopping Cart Functionality =====
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function getCartCount() {
  return cart.length;
}

function updateCartBadge() {
  const badges = document.querySelectorAll('.cart-count');
  const count = getCartCount();
  badges.forEach(badge => {
    badge.textContent = count > 99 ? '99+' : count;
    badge.style.display = count === 0 ? 'none' : 'block';
  });
}

function addToCart(product) {
  cart.push(product);
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartBadge();
  // Show toast notification
  const toast = document.createElement('div');
  toast.className = 'cart-toast';
  toast.innerHTML = `¡Agregado: ${product.name}!`;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2000);
}

// Direct add for catalog buttons
$(document).on('click', '.add-cart-btn', function(e) {
  e.preventDefault();
  e.stopPropagation();
  const box = $(this).closest('.box');
  const name = box.data('product-name');
  const img = box.data('product-img');
  const price = box.data('product-price');
  
  if (name && img && price) {
    addToCart({ name, img, price, quantity: 1 });
    $(this).addClass('added');
    setTimeout(() => $(this).removeClass('added'), 500);
  }
});

// Improved header cart - closest box anywhere (fallback to first if no boxes)
$(document).on('click', '.cart_link', function(e) {
  e.preventDefault();
  e.stopPropagation();
  let closestBox = $('.box[data-product-name]').closestToElement(this);
  if (!closestBox || !closestBox.length) {
    closestBox = $('.box[data-product-name]').first();
  }
  if (closestBox.length) {
    const name = closestBox.data('product-name');
    const img = closestBox.data('product-img');
    const price = closestBox.data('product-price');
    addToCart({ name, img, price, quantity: 1 });
    $(this).addClass('added');
    setTimeout(() => $(this).removeClass('added'), 500);
  } else {
    alert('No hay productos en el catálogo.');
  }
});

// jQuery closestToElement extension (simulate nearest by position)
jQuery.fn.closestToElement = function(element) {
  let closest = null;
  let minDist = Infinity;
  const elPos = $(element).offset();
  this.each(function() {
    const boxPos = $(this).offset();
    const dist = Math.sqrt(Math.pow(boxPos.top - elPos.top, 2) + Math.pow(boxPos.left - elPos.left, 2));
    if (dist < minDist) {
      minDist = dist;
      closest = $(this);
    }
  });
  return closest;
};

// Load badge on page ready
$(document).ready(function() {
  updateCartBadge();
});

