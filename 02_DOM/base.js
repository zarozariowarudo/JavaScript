//document.write("<p>Hey</p>");
const tBody = document.getElementById("tBody");

const btnClick = document.getElementById("btnCreate");
btnClick.onclick = createPhoneObj;

const btnClear = document.getElementById("btnClear");
btnClear.onclick = () => {
    phoneArr = [];
    tBody.innerHTML = "";
};

tBody.innerHTML = "";

let phoneArr = [];

const modelInput = document.getElementById("modelInput");
const descInput = document.getElementById("descInput");
const priceInput = document.getElementById("priceInput");

function createPhoneObj()
{
    const phone = {
        ID: phoneArr.length + 1,
        ModelName: modelInput.value,
        Description: descInput.value,
        Price: Number(priceInput.value)
    };

    if (isNaN(phone.Price)) {
        alert("Введіть намбер");
        return;
    }

    tBody.innerHTML += `
    </tr>
        <tr class="table-danger">
        <th scope="row">${phone.ID}</th>
        <td>${phone.ModelName}</td>
        <td>${phone.Description}</td>
        <td>${phone.Price}$</td>
    </tr>
    `;

    phoneArr.push(phone);

    modelInput.value = "";
    descInput.value = "";
    priceInput.value = "";
}

