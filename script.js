let add = document.querySelector(".add");
let content = document.querySelector(".content");
let tasks = document.querySelector(".tasks");




add.onclick = function () {
  let li = document.createElement("li");
  let span = document.createElement("Span");
  let span2 = document.createElement("span");
  let txt = document.createElement("span");
  let val = document.querySelector(".task-txt");
  span2.classList = "chek";
  txt.classList = "text";
  if (val.value != "") {

      value1 = val.value;
    txt.innerHTML = value1;

    span.classList = "X";
    span.innerHTML = "&times";
    li.appendChild(txt);

    li.appendChild(span);
    li.appendChild(span2);
    li.style.direction = "rtl";
    tasks.appendChild(li);

    val.value = "";
    span.addEventListener("click", (t) => {
      if (t.target.tagName === "SPAN") {
        t.target.parentElement.remove();
      }
    });
  } else {
    window.alert("الحقل فارغ");
  }


span2.onclick=function(){

  span2.classList.toggle("button-check");
  txt.classList.toggle("text-check");
}



};
