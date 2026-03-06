// Массив КАТАЛОГА товаров
let catalogArr = [
  {
    title: "iPhone 14 Pro",
    price: 1100,
    desc: "Smartphone Apple iPhone 14 Pro 128GB",
    img: 'img/1.jpg'
  },
  {
    title: "AirPods Pro",
    price: 700,
    desc: "Headphones Apple AirPods Pro (2nd Generation, 2022)",
    img: 'img/2.jpg'
  },
  {
    title: "Case iPhone 14 Pro",
    price: 90,
    desc: "Case for Apple iPhone 14 Pro - yellow",
    img: 'img/3.jpg'
  }
]

let basketArr = []

let totalPrice

function getButton(btnClass) {
  let button = document.createElement("button")
  button.classList.add("btn")
  button.classList.add(btnClass)
  return button
}

function getProductItem(item) {
  let product = document.createElement("li")
  product.classList.add("item")

  let imgDiv = document.createElement("img")
  imgDiv.classList.add("item__img")
  imgDiv.src = item.img

  let titleDiv = document.createElement("div")
  titleDiv.classList.add("item__title")
  titleDiv.textContent = item.title

  let descriptionDiv = document.createElement("div")
  descriptionDiv.classList.add("item__desc")
  descriptionDiv.textContent = item.desc

  let priceDiv = document.createElement("div")
  priceDiv.classList.add("item__price")
  priceDiv.textContent = `${item.price} €`

  let addToBasketBtn = getButton("add_btn")
  addToBasketBtn.textContent = "+ Add to basket"

  addToBasketBtn.onclick = function () {
    basketArr.push(item)
    renderBasketList(basketArr)
  }

  product.append(imgDiv, titleDiv, descriptionDiv, priceDiv, addToBasketBtn)
  return product
}

function renderCatalog(arr) {
  productList.innerHTML = ""
  for (let i = 0; i < arr.length; i++) {
    let productItem = getProductItem(arr[i])
    productList.append(productItem)
  }
}

// Catalog Div
let catalogDiv = document.createElement("div")
catalogDiv.classList.add("catalog__div")

// Title
let title = document.createElement("h2")
title.classList.add("title")
title.textContent = "Catalog"

//Product List
let productList = document.createElement("ul")
productList.classList.add("catalog_list")

renderCatalog(catalogArr)

// Basket Div
let basketDiv = document.createElement("div")
basketDiv.classList.add("basket__div")

// Div for procuts and total sum
let productsDiv = document.createElement("div")
productsDiv.classList.add("basket_products")

// Div with products
let basketItemsDiv = document.createElement("div")
basketItemsDiv.classList.add("basket_items")

let productsBasket = document.createElement("ul")
productsBasket.classList.add("basket")

// Div with total Price
let totalPriceDiv = document.createElement("div")
totalPriceDiv.classList.add("total_price")
totalPriceDiv.textContent = "Total Price: 0 €"

basketItemsDiv.append(productsBasket)
productsDiv.append(basketItemsDiv, totalPriceDiv)
let img1 = document.createElement("img")
img1.classList.add("basket-img")
img1.src = "img/basket.svg"


// Open/Close basket-list on btn-click
let basketBtn = getButton("open_btn")
let basketClosed = true
basketBtn.onclick = function () {
  if (basketClosed) {
    productsDiv.style.display = "block"
    basketClosed = false
    img1.src = "img/close.svg"
  }
  else {
    productsDiv.style.display = "none"
    basketClosed = true
    img1.src = "img/basket.svg"
  }
}

function getBasketItem(index, item) {
  let infoDiv = document.createElement("div")
  infoDiv.classList.add("basket_item__info")

  let basketItem = document.createElement("li")
  basketItem.classList.add("basket-list__item")

  let imgDiv = document.createElement("img")
  imgDiv.classList.add("basket_item__img")
  imgDiv.src = item.img

  let titleDiv = document.createElement("div")
  titleDiv.classList.add("basket_item__title")
  titleDiv.textContent = item.title

  let descriptionDiv = document.createElement("div")
  descriptionDiv.classList.add("basket_item__desc")
  descriptionDiv.textContent = item.desc

  let priceDiv = document.createElement("div")
  priceDiv.classList.add("basket_item__price")
  priceDiv.textContent = `${item.price} €`

  let removeBtn = getButton("remove_btn")
  removeBtn.textContent = "Delete"

  removeBtn.onclick = function () {
    basketArr.splice(index, 1)
    renderBasketList(basketArr)
  }
  infoDiv.append(titleDiv, descriptionDiv, priceDiv)

  basketItem.append(imgDiv, infoDiv, removeBtn)

  return basketItem
}

function emptyListCheck(itemsArr, productsBasket) {
  let emptyItem = document.createElement("li")
  emptyItem.classList.add("empty__item")

  if (itemsArr.length === 0) {
    emptyItem.textContent = "Basket is empty."
    productsBasket.append(emptyItem)
  }

  return emptyItem
}


function renderBasketList(basketArr) {
  productsBasket.innerHTML = ''
  emptyListCheck(basketArr, productsBasket)
  totalPrice = 0
  for (let i = 0; i < basketArr.length; i++) {

    let basketItem = getBasketItem(i, basketArr[i])
    productsBasket.append(basketItem)
    totalPrice += basketArr[i].price
  }
  totalPriceDiv.textContent = `Total Price: ${totalPrice} €`
}

renderBasketList(basketArr)


catalogDiv.append(title, productList)
basketDiv.append(productsDiv, basketBtn)
basketBtn.append(img1)
document.body.append(catalogDiv, basketDiv)


