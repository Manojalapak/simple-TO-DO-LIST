const taskInput = document.getElementById("taskInput");
    const taskList = document.getElementById("taskList");

    // Load from localStorage
    window.onload = () => {
      const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
      savedTasks.forEach(task => renderTask(task.text, task.completed));
      if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
      }
    };

    function saveTasks() {
      const tasks = [];
      taskList.querySelectorAll("li").forEach(li => {
        const text = li.querySelector("span").innerText;
        const completed = li.classList.contains("completed");
        tasks.push({ text, completed });
      });
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }

    function renderTask(text, completed = false) {
      const li = document.createElement("li");
      const span = document.createElement("span");
      span.textContent = text;
      li.appendChild(span);

      if (completed) li.classList.add("completed");

      span.onclick = () => {
        li.classList.toggle("completed");
        saveTasks();
      };

      const btnGroup = document.createElement("div");
      btnGroup.className = "btn-group";

      // Edit button
      const editBtn = document.createElement("button");
      editBtn.textContent = "Edit";
      editBtn.onclick = () => editTask(li, span);
      btnGroup.appendChild(editBtn);

      // Delete button
      const delBtn = document.createElement("button");
      delBtn.textContent = "Delete";
      delBtn.style.backgroundColor = "#dc3545";
      delBtn.style.color = "white";
      delBtn.onclick = () => {
        li.remove();
        saveTasks();
      };
      btnGroup.appendChild(delBtn);

      li.appendChild(btnGroup);
      taskList.appendChild(li);
      saveTasks();
    }

    function addTask() {
      const text = taskInput.value.trim();
      if (text === "") return alert("Enter a task!");
      renderTask(text);
      taskInput.value = "";
    }

    function editTask(li, span) {
      const currentText = span.textContent;
      const input = document.createElement("input");
      input.type = "text";
      input.value = currentText;
      input.className = "edit-input";

      const saveBtn = document.createElement("button");
      saveBtn.textContent = "Save";
      saveBtn.onclick = () => {
        span.textContent = input.value.trim();
        li.replaceChild(span, input);
        saveBtn.remove();
        saveTasks();
      };

      li.replaceChild(input, span);
      li.querySelector(".btn-group").appendChild(saveBtn);
      input.focus();
    }

    function toggleDarkMode() {
      document.body.classList.toggle("dark");
      const theme = document.body.classList.contains("dark") ? "dark" : "light";
      localStorage.setItem("theme", theme);
    }