const RAW_TASKS = [
  { id: 1, title: 'Study JavaScript', completed: false },
  { id: 2, title: 'Practice DOM', completed: true },
  { id: 3, title: 'Read Async Patterns', completed: false },
];

export function fetchTasks() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(RAW_TASKS.map((task) => ({ ...task })));
    }, 1500);
  });
}
