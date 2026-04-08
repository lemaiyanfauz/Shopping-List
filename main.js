let shoppingList = JSON.parse(localStorage.getItem("shoppingList")) || [];

const listContainer = document.getElementById("shoppingList");
const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
const totalDisplay = document.getElementById("total");

function saveToLocalStorage(){
    localStorage.setItem("shoppingList", JSON.stringify(shoppingList));
}

function renderList(){

    listContainer.innerHTML = "";

    let total = 0;

    shoppingList.forEach((item, index)=>{

        const li = document.createElement("li");

        if(item.purchased){
            li.classList.add("purchased");
            total += Number(item.price);
        }

        li.innerHTML = `
            ${item.name} - $${item.price}
            <div>
                <button onclick="togglePurchased(${index})">Mark Purchased</button>
                <button onclick="editItem(${index})">Edit</button>
                <button onclick="deleteItem(${index})">Delete</button>
            </div>
        `;

        listContainer.appendChild(li);

    });

    totalDisplay.textContent = total;

    saveToLocalStorage();
}

addBtn.addEventListener("click", ()=>{

    const name = document.getElementById("itemName").value;
    const price = document.getElementById("itemPrice").value;

    if(name === "" || price === ""){
        alert("Enter item and price");
        return;
    }

    shoppingList.push({
        name:name,
        price:price,
        purchased:false
    });

    renderList();

});
function togglePurchased(index){

    shoppingList[index].purchased = !shoppingList[index].purchased;

    renderList();
}
function editItem(index){

    const newName = prompt("Edit item name", shoppingList[index].name);
    const newPrice = prompt("Edit item price", shoppingList[index].price);

    if(newName !== null && newPrice !== null){
        shoppingList[index].name = newName;
        shoppingList[index].price = newPrice;
    }

    renderList();
}
function deleteItem(index){

    shoppingList.splice(index,1);

    renderList();
}
clearBtn.addEventListener("click", ()=>{

    shoppingList = [];

    renderList();
});
renderList();
