export class Task {
  constructor(id, title, completed = false) {
    Object.defineProperty(this, 'id', {
      value: id,
      writable: false,
      enumerable: true,
      configurable: false,
    });
    this.title = title;
    this.completed = completed;
  }

  toggle() {
    return new Task(this.id, this.title, !this.completed);
  }
}

export class TaskManager {
  constructor(initialTasks = []) {
    this.tasks = [...initialTasks];
  }

  setTasks(tasks) {
    this.tasks = [...tasks];
    return this;
  }

  addTask(task) {
    this.tasks = [...this.tasks, task];
    return this;
  }

  removeTask(taskId) {
    this.tasks = this.tasks.filter((task) => task.id !== taskId);
    return this;
  }

  toggleTask(taskId) {
    this.tasks = this.tasks.map((task) =>
      task.id === taskId ? task.toggle() : task
    );
    return this;
  }
}
