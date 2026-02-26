const textarea = document.getElementById("content");
const button = document.getElementById("checkBtn");
const result = document.getElementById("result");

button.addEventListener("click", function () {

    let text = textarea.value;

    let length = text.length;

    result.innerText = `Số ký tự bạn đã nhập là: ${length}`;

});