const input = document.querySelector("input");
const btn = document.querySelector(".add");
const hero = document.querySelector(".hero");

btn.addEventListener("click", () => {
  let value = input.value.trim();
  if (!value) return;

  const list = document.createElement("div");
  list.classList.add("list");

  const heading = document.createElement("h3");
  heading.textContent = value;

  list.innerHTML = `
      <div class="buttons">
        <button class="btn edit">Edit</button>
        <button class="btn delete">Delete</button>
      </div>`;

  const deletebtn = list.querySelector(".delete");

  deletebtn.addEventListener("click", () => {
    const isDelete = confirm("Do you really want to delete this task");
    if (!isDelete) return;

    list.remove();
  });

  const edit = list.querySelector(".edit");

  edit.addEventListener("click", () => {
    const value = prompt("Enter updated task...").trim();
    if (!value) return;

    heading.textContent = value;
  });

  list.prepend(heading);
  hero.append(list);

  input.value = "";
  input.focus();
});
