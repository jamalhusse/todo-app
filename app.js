document.getElementById('addBtn').addEventListener('click', addTask);

document.getElementById('taskInput').addEventListener('keypress', function(e) {
  if (e.key === 'Enter') addTask();
});

function addTask() {
  const input = document.getElementById('taskInput');
  const priority = document.getElementById('priority').value;
  const dueDate = document.getElementById('dueDate').value;
  const taskText = input.value.trim();

  if (taskText === '') {
    alert('Please enter a task!');
    return;
  }

  const now = new Date();
  const timeAdded = now.toLocaleString();

  const li = document.createElement('li');
  li.classList.add('priority-' + priority);

  let dueDateHTML = '';

  if (dueDate) {
    const due = new Date(dueDate);
    const diff = due - now;
    const hours = diff / (1000 * 60 * 60);
    let dueClass = '';

    if (diff < 0) {
      dueClass = 'overdue';
    } else if (hours < 24) {
      dueClass = 'due-soon';
    }

    dueDateHTML = '<span class="' + dueClass + '">⏰ Due: ' + due.toLocaleString() + '</span>';

    if (diff > 0) {
      setTimeout(function() {
        alert('⏰ Reminder: "' + taskText + '" is due now!');
      }, diff);
    }
  }

  li.innerHTML =
    '<div class="task-header">' +
      '<span class="task-text">' + taskText + '</span>' +
      '<div class="task-actions">' +
        '<button class="done-btn">✅</button>' +
        '<button class="delete-btn">🗑️</button>' +
      '</div>' +
    '</div>' +
    '<div class="task-meta">' +
      '<span>🕐 Added: ' + timeAdded + '</span> ' +
      dueDateHTML +
    '</div>';

  li.querySelector('.done-btn').addEventListener('click', function() {
    li.classList.toggle('done');
  });

  li.querySelector('.task-text').addEventListener('click', function() {
    li.classList.toggle('done');
  });

  li.querySelector('.delete-btn').addEventListener('click', function() {
    li.remove();
  });

  document.getElementById('taskList').appendChild(li);

  input.value = '';
  document.getElementById('dueDate').value = '';
}