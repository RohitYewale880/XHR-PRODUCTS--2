let cl = console.log;

const productContainer = document.getElementById('productContainer')
const spinner = document.getElementById('spinner')

const productForm = document.getElementById('productForm')
const title = document.getElementById('title')
const brand = document.getElementById('brand')
const category = document.getElementById('category')
const price = document.getElementById('price')
const discount = document.getElementById('discount')
const stock = document.getElementById('stock')
const description = document.getElementById('description')
const image = document.getElementById('image')
const rating = document.getElementById('rating')
const addBtn = document.getElementById('addBtn')
const updateBtn = document.getElementById('updateBtn')

let base_url = `https://dummyjson.com`
let product_url = `${base_url}/products`

function togglespinner() {
    spinner.classList.toggle('d-none')
}

function snakbar(msg, icon) {
    Swal.fire({
        text: msg,
        icon: icon,
        timer: 2500
    });
}

function fetchproduct() {
    togglespinner()
    let xhr = new XMLHttpRequest()
    xhr.open('GET', product_url, true)
    xhr.send(null)
    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status <= 299) {
            let res = JSON.parse(xhr.response)
            cl(res)
            createproducts(res.products)
        }
    }
}

fetchproduct()

//read

function createproducts(arr) {
    let result = ``
    arr.forEach((ele) => {
        result += `
            <div class="col-md-4 mb-4" id = "${ele.id}">
                <div class="card h-100">
                    <img src="${ele.thumbnail}" class="card-img-top">
                    <div class="card-body">
                        <h5 class="card-title">${ele.title}</h5>
                        <p>${ele.description}</p>
                        <p><b>Brand:</b> ${ele.brand}</p>
                        <p><b>Price:</b> $${ele.price}</p>
                        <p><b>Stock:</b> ${ele.stock}</p>
                        <p><b>Rating:</b> ${ele.rating}</p>

                        <div class="card-footer d-flex justify-content-between">
                            <button id="btnedit" class="btn btn-primary btn-sm" onclick="onEdit(this)">
                                Edit
                            </button>
                            <button id="btnremove" class="btn btn-danger btn-sm" onclick="onRemove(this)">
                                Delete
                            </button>
                        </div>

                    </div>
                </div>
            </div>
        `
    })

    productContainer.innerHTML = result;
    togglespinner()
}

//create
function onsubmitproduct(eve) {
    eve.preventDefault()

    let obj = {
        title: title.value,
        brand: brand.value,
        category: category.value,
        price: +price.value,
        discountPercentage: +discount.value,
        stock: +stock.value,
        description: description.value,
        rating: +rating.value,
        thumbnail: image.value
    }
    productForm.reset()

    let post_url = `${base_url}/products/add`

    togglespinner()
    let xhr = new XMLHttpRequest()
    xhr.open('POST', post_url, true)
    xhr.send(JSON.stringify(obj))
    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status <= 299) {
            let res = JSON.parse(xhr.response)
            cl(res)

            let card = document.createElement('div')
            card.id = res.id
            card.className = `col-md-4 mb-4`
            card.innerHTML = `
                <div class="card h-100">
                    <img src="${obj.thumbnail}" class="card-img-top">
                    <div class="card-body">
                        <h5 class="card-title">${obj.title}</h5>
                        <p>${obj.description}</p>
                        <p><b>Brand:</b> ${obj.brand}</p>
                        <p><b>Price:</b> $${obj.price}</p>
                        <p><b>Stock:</b> ${obj.stock}</p>
                        <p><b>Rating:</b> ${obj.rating}</p>

                        <div class="card-footer d-flex justify-content-between">
                            <button id="btnedit" class="btn btn-primary btn-sm" onclick="onEdit(this)">
                                Edit
                            </button>
                            <button id="btnremove" class="btn btn-danger btn-sm" onclick="onRemove(this)">
                                Delete
                            </button>
                        </div>

                    </div>
                </div>
            `
            productContainer.prepend(card)
            togglespinner()
            snakbar(`The product ${obj.title} is added successfylly..`, 'success')
        } else {
            cl(err)
            togglespinner()
            snakbar(`somethig went wrong...`, 'error')
        }
    }
}

//remove
function onRemove(eve) {
    let remove_id = eve.closest('.col-md-4').id

    Swal.fire({
        title: "Do you want to save the changes?",
        showCancelButton: true,
        confirmButtonText: "Remove",
    }).then((result) => {
        if (result.isConfirmed) {
            let remove_url = `${base_url}/products/${remove_id}`

            togglespinner()
            let xhr = new XMLHttpRequest()
            xhr.open('DELETE', remove_url, true)
            xhr.send(null)
            xhr.onload = function () {
                if (xhr.status >= 200 && xhr.status <= 299) {
                    let res = JSON.parse(xhr.response)
                    cl(res)

                    eve.closest('.col-md-4').remove()
                    togglespinner()
                    snakbar(`The product is Remove successfylly..`, 'success')
                } else {
                    togglespinner()
                    snakbar(`something went wrong`, 'error')
                }
            }
        }
    });
}

//edit
function onEdit(eve) {
    let edit_id = eve.closest('.col-md-4').id
    localStorage.setItem('edit_id', edit_id)
    let edit_url = `${base_url}/products/${edit_id}`

    togglespinner()
    let xhr = new XMLHttpRequest()
    xhr.open('GET', edit_url, true)
    xhr.send(null)
    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status <= 299) {
            let res = JSON.parse(xhr.response)

            title.value = res.title
            brand.value = res.brand
            category.value = res.category
            price.value = res.price
            discount.value = res.discountPercentage
            stock.value = res.stock
            description.value = res.description
            rating.value = res.rating
            image.value = res.thumbnail

            addBtn.classList.add('d-none')
            updateBtn.classList.remove('d-none')

            togglespinner()
        } else {
            togglespinner()
            cl('somethig went wrong...')
        }
    }
}

function onupdateproduct(eve) {
    let update_id = localStorage.getItem('edit_id')
    localStorage.removeItem('edit_id')

    let updated_obj = {
        title: title.value,
        brand: brand.value,
        category: category.value,
        price: +price.value,
        discountPercentage: +discount.value,
        stock: +stock.value,
        description: description.value,
        rating: +rating.value,
        thumbnail: image.value,
    }

    productForm.reset()

    let update_url = `${base_url}/products/${update_id}`

    togglespinner()
    let xhr = new XMLHttpRequest()
    xhr.open('PATCH', update_url, true)
    xhr.send(JSON.stringify(updated_obj))
    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status <= 299) {
            let res = JSON.parse(xhr.response)

            let card = document.getElementById(update_id)
            card.innerHTML = `
                <div class="card h-100">
                    <img src="${updated_obj.thumbnail}" class="card-img-top">
                    <div class="card-body">
                        <h5 class="card-title">${updated_obj.title}</h5>
                        <p>${updated_obj.description}</p>
                        <p><b>Brand:</b> ${updated_obj.brand}</p>
                        <p><b>Price:</b> $${updated_obj.price}</p>
                        <p><b>Stock:</b> ${updated_obj.stock}</p>
                        <p><b>Rating:</b> ${updated_obj.rating}</p>

                        <div class="card-footer d-flex justify-content-between">
                            <button id="btnedit" class="btn btn-primary btn-sm" onclick="onEdit(this)">
                                Edit
                            </button>
                            <button id="btnremove" class="btn btn-danger btn-sm" onclick="onRemove(this)">
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            `
            addBtn.classList.remove('d-none')
            updateBtn.classList.add('d-none')
            togglespinner()
            snakbar(`The product ${updated_obj.title} is Updated successfylly..`, 'success')
        }
        else {
            togglespinner()
            snakbar(`somethig went wrong`, 'error')
        }
    }
}

productForm.addEventListener('submit', onsubmitproduct)
updateBtn.addEventListener('click', onupdateproduct)
