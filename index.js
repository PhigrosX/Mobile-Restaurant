import menuArray from "./data";

const itemList = document.getElementById("item-list");
const orderList = document.getElementById("order-list");
const totalBox = document.getElementById("total-box");
const completeBtn = document.getElementById("complete-btn");
const formEl = document.getElementById("detail-form");
const successfulInfo = document.getElementById("success-info");

let totalPrice = 0;
let orderArray = [];


//handle add
document.addEventListener("click", (e) => {
    if (e.target.dataset.add) {
        const food = getItemById(menuArray, e.target.dataset.add);
        orderArray.push(food);
        totalPrice += food.price;

        renderOrderList(orderArray);
    }
});

//handle remove
document.addEventListener("click", (e) => {
    if (e.target.dataset.remove) {
        const _index = orderArray.findIndex(food => food.id === Number(e.target.dataset.remove));
        totalPrice -= orderArray[_index].price;
        orderArray.splice(_index, 1);

        renderOrderList(orderArray);
    }
})

//handle complete order
completeBtn.addEventListener("click", () => {
    formEl.style.display = "block";
})

//handle submit form
formEl.addEventListener("submit", (e) => {
    e.preventDefault();
    formEl.style.display = "none";
    successfulInfo.style.display = "flex";

    totalPrice = 0;
    orderArray = [];

    renderOrderList(orderArray);
})

//get item by id
function getItemById(list, id) {
    return list.find((food) => food.id === Number(id))
}

//render order list
function renderOrderList(items) {
    if (items.length > 0) {
        //clear orderlist and price
        orderList.innerHTML = "";
        items.forEach((item) => {
            orderList.innerHTML += `
            <div class="order-item">
                <p class="order-name">${item.name}</p>
                <button class="order-remove" data-remove="${item.id}">remove</button>
                <p class="order-price">$${item.price}</p>
            </div>
        `;
        });

        totalBox.innerHTML =
            `
        <p id="total-price">Total Price:</p>
        <p id="price-number">$${totalPrice}</p>
        `;

        //toogle disdplay
        orderList.style.display = 'block';
        totalBox.style.display = 'flex';
        completeBtn.style.display = "block";
    } else {
        orderList.style.display = 'none';
        totalBox.style.display = 'none';
        completeBtn.style.display = "none";
    }
}

//render
function render(arr) {
    arr.forEach((food) => {
        const emojiPath = getImagePath(food.emoji);
        itemList.innerHTML += `
            <div class="item-box">
                <img class="item-img" src=${emojiPath} />
                <div class="item-des">
                    <p class="item-name">${food.name}</p>
                    <p class="item-ingredients">${food.ingredients}</p>
                    <p class="item-price">$${food.price}</p>
                </div>
                <button class="add-btn"> 
                    <img src="./images/addBtn.png" data-add="${food.id}" /> 
                </button>
            </div>
        `;
    });
}

//get image path
function getImagePath(emoji) {
    switch (emoji) {
        case "🍕":
            return "./images/pizaa.png"
        case "🍔":
            return "./images/ham.png"
        default:
            return "./images/beer.png"
    }
}

render(menuArray);