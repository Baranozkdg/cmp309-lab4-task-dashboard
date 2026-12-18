import { Task, TaskManager } from './taskManager.js';
import { fetchTasks } from './api.js';

const loadTasksBtn = document.getElementById('loadTasksBtn');
const statusMessage = document.getElementById('statusMessage');
const taskList = document.getElementById('taskList');

const manager = new TaskManager();

function createButton(label, className, onClick) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  button.className = className;
  button.addEventListener('click', onClick);
  return button;
}

function renderTasks() {
  taskList.replaceChildren();

  if (manager.tasks.length === 0) {
    const empty = document.createElement('p');
    empty.textContent = 'No tasks to show.';
    taskList.appendChild(empty);
    return;
  }

  manager.tasks.forEach((task) => {
    const taskElement = document.createElement('div');
    taskElement.className = task.completed ? 'task completed' : 'task';

    const title = document.createElement('span');
    title.textContent = task.title;

    const toggleButton = createButton('Toggle', 'toggle-btn', () => {
      manager.toggleTask(task.id);
      renderTasks();
    });

    const deleteButton = createButton('Delete', 'delete-btn', () => {
      manager.removeTask(task.id);
      renderTasks();
    });

    taskElement.appendChild(title);
    taskElement.appendChild(toggleButton);
    taskElement.appendChild(deleteButton);
    taskList.appendChild(taskElement);
  });
}

async function loadTasks() {
  statusMessage.textContent = 'Loading tasks...';
  loadTasksBtn.disabled = true;

  try {
    const rawTasks = await fetchTasks();
    const json = JSON.stringify(rawTasks);
    const parsedTasks = JSON.parse(json);
    const taskInstances = parsedTasks.map(
      (task) => new Task(task.id, task.title, task.completed)
    );

    manager.setTasks(taskInstances);
    statusMessage.textContent = '';
    renderTasks();
  } catch (error) {
    statusMessage.textContent = `Could not load tasks: ${error.message}`;
  } finally {
    loadTasksBtn.disabled = false;
  }
}

loadTasksBtn.addEventListener('click', loadTasks);
