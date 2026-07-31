const productsData = {"products":[
  {"id":1,  "title":"iPhone 14 Pro",       "image":"./images/products/iPhone/iphone1.jpeg",  "price":1099, "category":"Special Products"},
  {"id":2,  "title":"Apple iPhone 11",     "image":"./images/products/iPhone/iphone2.jpeg",  "price":300,  "category":"Special Products"},
  {"id":3,  "title":"Samsung Galaxy S21",  "image":"./images/products/sumsung/samsung1.jpeg","price":699,  "category":"Special Products"},
  {"id":4,  "title":"Apple iPhone 11",     "image":"./images/products/iPhone/iphone3.jpeg",  "price":850,  "category":"Special Products"},
  {"id":5,  "title":"Samsung Galaxy A22",  "image":"./images/products/sumsung/samsung2.jpeg","price":349,  "category":"Special Products"},
  {"id":6,  "title":"Apple iPhone 11",     "image":"./images/products/iPhone/iphone4.jpeg",  "price":760,  "category":"Featured Products"},
  {"id":7,  "title":"iPhone SE",           "image":"./images/products/iPhone/iphone5.jpeg",  "price":429,  "category":"Featured Products"},
  {"id":8,  "title":"iPhone 12 Pro",       "image":"./images/products/iPhone/iphone6.jpeg",  "price":999,  "category":"Featured Products"},
  {"id":9,  "title":"iPhone 11 Pro Max",   "image":"./images/products/iPhone/iphone1.jpeg",  "price":1099, "category":"Special Products"},
  {"id":10, "title":"iPhone 13",           "image":"./images/products/iPhone/iphone2.jpeg",  "price":799,  "category":"Special Products"},
  {"id":11, "title":"Samsung Galaxy Note", "image":"./images/products/sumsung/samsung3.jpeg","price":899,  "category":"Special Products"},
  {"id":12, "title":"Samsung Galaxy S22",  "image":"./images/products/sumsung/samsung4.jpeg","price":1099, "category":"Special Products"},
  {"id":13, "title":"iPhone 14",           "image":"./images/products/iPhone/iphone3.jpeg",  "price":1099, "category":"Trending Products"},
  {"id":14, "title":"Samsung Galaxy A12",  "image":"./images/products/sumsung/samsung5.jpeg","price":249,  "category":"Trending Products"},
  {"id":15, "title":"Samsung Galaxy M32",  "image":"./images/products/sumsung/samsung6.jpeg","price":299,  "category":"Trending Products"},
  {"id":16, "title":"iPhone XR",           "image":"./images/products/iPhone/iphone4.jpeg",  "price":599,  "category":"Special Products"},
  {"id":17, "title":"Samsung Galaxy S23",  "image":"./images/products/sumsung/samsung1.jpeg","price":1199, "category":"Trending Products"},
  {"id":18, "title":"Samsung Galaxy A52",  "image":"./images/products/sumsung/samsung2.jpeg","price":499,  "category":"Trending Products"},
  {"id":19, "title":"Samsung Galaxy S21 FE","image":"./images/products/sumsung/samsung3.jpeg","price":749, "category":"Trending Products"},
  {"id":20, "title":"iPhone 12 Mini",      "image":"./images/products/iPhone/iphone5.jpeg",  "price":699,  "category":"Special Products"},
  {"id":21, "title":"iPhone 13 Mini",      "image":"./images/products/iPhone/iphone6.jpeg",  "price":699,  "category":"Trending Products"},
  {"id":22, "title":"Samsung Galaxy S22+", "image":"./images/products/sumsung/samsung4.jpeg","price":999,  "category":"Trending Products"},
  {"id":23, "title":"iPhone 14 Plus",      "image":"./images/products/iPhone/iphone1.jpeg",  "price":899,  "category":"Featured Products"},
  {"id":24, "title":"Samsung Galaxy A72",  "image":"./images/products/sumsung/samsung5.jpeg","price":599,  "category":"Featured Products"},
  
]};

const getProducts = () => {
  return productsData.products;
};

/*
=============
Load Category Products
=============
 */
const categoryCenter = document.querySelector(".category__center");

window.addEventListener("DOMContentLoaded", function () {
  const products = getProducts();
  displayProductItems(products);
});

const displayProductItems = items => {
  let displayProduct = items.map(
    product => ` 
                  <div class="product category__products">
                    <div class="product__header">
                      <img src=${product.image} alt="product">
                    </div>
                    <div class="product__footer">
                      <h3>${product.title}</h3>
                      <div class="rating">
                        <svg>
                          <use href="#icon-star-full"></use>
                        </svg>
                        <svg>
                          <use href="#icon-star-full"></use>
                        </svg>
                        <svg>
                          <use href="#icon-star-full"></use>
                        </svg>
                        <svg>
                          <use href="#icon-star-full"></use>
                        </svg>
                        <svg>
                          <use href="#icon-star-empty"></use>
                        </svg>
                      </div>
                      <div class="product__price">
                        <h4>$${product.price}</h4>
                      </div>
                      <a href="#"><button type="submit" class="product__btn">Add To Cart</button></a>
                    </div>
                  <ul>
                      <li>
                        <a data-tip="Quick View" data-place="left" href="#">
                          <svg>
                            <use href="#icon-eye"></use>
                          </svg>
                        </a>
                      </li>
                      <li>
                        <a data-tip="Add To Wishlist" data-place="left" href="#">
                          <svg>
                            <use href="#icon-heart-o"></use>
                          </svg>
                        </a>
                      </li>
                      <li>
                        <a data-tip="Add To Compare" data-place="left" href="#">
                          <svg>
                            <use href="#icon-loop2"></use>
                          </svg>
                        </a>
                      </li>
                  </ul>
                  </div>
                  `
  );

  displayProduct = displayProduct.join("");
  if (categoryCenter) {
    categoryCenter.innerHTML = displayProduct;
  }
};

/*
=============
Filtering
=============
 */

const filterBtn = document.querySelectorAll(".filter-btn");
const categoryContainer = document.getElementById("category");

if (categoryContainer) {
  categoryContainer.addEventListener("click", e => {
    const target = e.target.closest(".section__title");
    if (!target) return;

    const id = target.dataset.id;
    const products = getProducts();

    if (id) {
      // remove active from buttons
      Array.from(filterBtn).forEach(btn => {
        btn.classList.remove("active");
      });
      target.classList.add("active");

      // Load Products
      let menuCategory = products.filter(product => {
        if (product.category === id) {
          return product;
        }
      });

      if (id === "All Products") {
        displayProductItems(products);
      } else {
        displayProductItems(menuCategory);
      }
    }
  });
}

/*
=============
Product Details Left
=============
 */
const pic1 = document.getElementById("pic1");
const pic2 = document.getElementById("pic2");
const pic3 = document.getElementById("pic3");
const pic4 = document.getElementById("pic4");
const pic5 = document.getElementById("pic5");
const picContainer = document.querySelector(".product__pictures");
const zoom = document.getElementById("zoom");
const pic = document.getElementById("pic");

// Picture List
const picList = [pic1, pic2, pic3, pic4, pic5];

// Active Picture
let picActive = 1;

["mouseover", "touchstart"].forEach(event => {
  if (picContainer) {
    picContainer.addEventListener(event, e => {
      const target = e.target.closest("img");
      if (!target) return;
      const id = target.id.slice(3);
      changeImage(`./images/products/iPhone/iphone${id}.jpeg`, id);
    });
  }
});

// change active image
const changeImage = (imgSrc, n) => {
  // change the main image
  pic.src = imgSrc;
  // change the background-image
  zoom.style.backgroundImage = `url(${imgSrc})`;
  //   remove the border from the previous active side image
  picList[picActive - 1].classList.remove("img-active");
  // add to the active image
  picList[n - 1].classList.add("img-active");
  //   update the active side picture
  picActive = n;
};

/*
=============
Product Details Bottom
=============
 */

const btns = document.querySelectorAll(".detail-btn");
const detail = document.querySelector(".product-detail__bottom");
const contents = document.querySelectorAll(".content");

if (detail) {
  detail.addEventListener("click", e => {
    const target = e.target.closest(".detail-btn");
    if (!target) return;

    const id = target.dataset.id;
    if (id) {
      Array.from(btns).forEach(btn => {
        // remove active from all btn
        btn.classList.remove("active");
        e.target.closest(".detail-btn").classList.add("active");
      });
      // hide other active
      Array.from(contents).forEach(content => {
        content.classList.remove("active");
      });
      const element = document.getElementById(id);
      element.classList.add("active");
    }
  });
}
