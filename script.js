let nameEl = document.getElementById("name");
let image = document.getElementById("image");
let power = document.getElementById("power");
let strength = document.getElementById("strength");
let speed = document.getElementById("speed");
let level = document.getElementById("level");
let statusEl = document.getElementById("status");
let form = document.getElementById("form");
let main = document.getElementById("main");

let nameElEdit = document.getElementById("name-edit");
let imageEdit = document.getElementById("image-edit");
let powerEdit = document.getElementById("power-edit");
let strengthEdit = document.getElementById("strength-edit");
let speedEdit = document.getElementById("speed-edit");
let levelEdit = document.getElementById("level-edit");
let statusElEdit = document.getElementById("status-edit");
let formEdit = document.getElementById("form-edit");


const API_URL = "https://6b1940ea024dcaf4a4c203ca.mockapi.io/hero-academy";

form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const data = {
        name: nameEl.value,
        image: image.value,
        power: power.value,
        strength: strength.value,
        speed: speed.value,
        level: level.value,
        status: statusEl.value
    };

    try {
        await fetch(API_URL,{
            method:"POST",
            headers:{"Content-Type": "application/json"},
            body: JSON.stringify(data)
        });
        form.reset();

        getData();
    } catch (error) {
        console.log(error);
    }
});


async function getData() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();

        const cardsHtml = data.map((item) => `
            <div class="card">
                <img src="${item.image}" alt="">
                <h3 class="name">${item.name}</h3>
                <p class="power">Power: ${item.power}</p>
                <p class="strength">Strength: ${item.strength}</p>
                <p class="speed">Speed: ${item.speed}</p>
                <p class="level">Level: ${item.level}</p>
                <p class="status">Status: ${item.status}</p>
                <div>
                   <button id = "edit-btn" onclick = "editHero('${item.id}')">Edit</button>
                   <button id = "delete-btn" onclick = "deleteHero(${item.id})">Delete</button>
                </div>
            </div>
        `).join("");

        main.innerHTML = cardsHtml;

    } catch (error) {
        console.log(error);
    }
}

getData();

async function editHero(currentId, currentName, currentImage, currentPower, currentStrength, currentSpeed, currentLevel, currentStatus){
    document.getElementById("modal-edit").style.display = "flex"
    nameElEdit.value = currentName;
    imageEdit.value = currentImage;
    powerEdit.value = currentPower;
    strengthEdit.value = currentStrength;
    speedEdit.value = currentSpeed;
    levelEdit.value = currentLevel;
    statusElEdit.value = currentStatus;


    try {
        document.getElementById("form-edit").addEventListener("submit", async function(event){
        event.preventDefault();
        const newData = {
            name: nameElEdit.value,
            image: imageEdit.value,
            power: powerEdit.value,
            strength: strengthEdit.value,
            speed: speedEdit.value,
            level: levelEdit.value,
            status: statusElEdit.value,  
        };

        await fetch(`${API_URL}/${currentId}`,{
            method: "PUT",
            headers:{"Content-Type": "application/json"},
            body: JSON.stringify(newData)
        });

        getData();
        document.getElementById("modal-edit").style.display = "none"
        });

    } catch (error) {
        console.log(error);
    }
}

async function deleteHero(currentId){
    try {
        await fetch(`${API_URL}/${currentId}`,{
            "method": "DELETE"
        })

        getData()

    } catch (error) {
        console.log("xato:", error);
           
    }
}
