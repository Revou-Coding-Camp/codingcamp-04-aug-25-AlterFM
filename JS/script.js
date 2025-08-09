let tasks = [];
let editId = null;

function addOrUpdateTask() {
    const taskInput = document.getElementById('taskInput');
    const dateInput = document.getElementById('dateInput');

    if (!taskInput.value.trim() || !dateInput.value) {
        alert('Please fill out both fields!');
        return;
    }

    tasks.push({
        id: Date.now(),
        name: taskInput.value.trim(),
        date: dateInput.value,
        status: 'pending',
        isEditing: false
    });

    taskInput.value = '';
    dateInput.value = '';
    renderTasks();
}

function renderTasks() {
    const tbody = document.getElementById('taskTable');
    const filter = document.getElementById('filterStatus').value;

    let filteredTasks = tasks;
    if (filter !== 'all') {
        filteredTasks = tasks.filter(task => task.status === filter);
    }

    if (filteredTasks.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4">No task found</td></tr>`;
        return;
    }

    tbody.innerHTML = filteredTasks.map(task => {
        if (task.isEditing) {
            return `
                <tr>
                    <td colspan="4">
                        <div class="edit-form">
                            <input type="text" id="edit-task-${task.id}" value="${task.name}">
                            <input type="date" id="edit-date-${task.id}" value="${task.date}">
                            <button class="btn-action btn-edit" onclick="saveEdit(${task.id})">Save</button>
                            <button class="btn-action btn-delete" onclick="cancelEdit(${task.id})">Cancel</button>
                        </div>
                    </td>
                </tr>
            `;
        } else {
            return `
                <tr>
                    <td>${task.name}</td>
                    <td>${task.date}</td>
                    <td>
                        <select onchange="changeStatus(${task.id}, this.value)" class="${task.status === 'pending' ? 'status-pending' : 'status-completed'}">
                            <option value="pending" ${task.status === 'pending' ? 'selected' : ''}>Pending</option>
                            <option value="completed" ${task.status === 'completed' ? 'selected' : ''}>Completed</option>
                        </select>
                    </td>
                    <td>
                        <button class="btn-action btn-edit" onclick="editTask(${task.id})">Edit</button>
                        <button class="btn-action btn-delete" onclick="deleteTask(${task.id})">Delete</button>
                    </td>
                </tr>
            `;
        }
    }).join('');
}

function changeStatus(id, status) {
    tasks = tasks.map(task => task.id === id ? {...task, status} : task);
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    renderTasks();
}

function editTask(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return {...task, isEditing: true};
        } else {
            return {...task, isEditing: false};
        }
    });
    renderTasks();
}

function saveEdit(id) {
    const newTaskName = document.getElementById(`edit-task-${id}`).value.trim();
    const newDate = document.getElementById(`edit-date-${id}`).value;

    if (!newTaskName || !newDate) {
        alert('Please fill out both fields!');
        return;
    }

    tasks = tasks.map(task => {
        if (task.id === id) {
            return {...task, name: newTaskName, date: newDate, isEditing: false};
        } else {
            return task;
        }
    });
    renderTasks();
}

function cancelEdit(id) {
    tasks = tasks.map(task => task.id === id ? {...task, isEditing: false} : task);
    renderTasks();
}

renderTasks();
