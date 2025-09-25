        // In-memory storage for tasks (replaces localStorage)
        let tasks = [];
        let taskIdCounter = 1;

        // DOM elements
        const taskInput = document.getElementById('taskInput');
        const addBtn = document.getElementById('addBtn');
        const todoList = document.getElementById('todoList');
        const totalTasks = document.getElementById('totalTasks');
        const completedTasks = document.getElementById('completedTasks');
        const remainingTasks = document.getElementById('remainingTasks');

        // Initialize the app
        function init() {
            loadTasks();
            updateStats();
            
            // Event listeners
            addBtn.addEventListener('click', addTask);
            taskInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    addTask();
                }
            });
        }

        // Add a new task
        function addTask() {
            const taskText = taskInput.value.trim();
            
            if (taskText === '') {
                taskInput.focus();
                return;
            }
            
            const newTask = {
                id: taskIdCounter++,
                text: taskText,
                completed: false,
                timestamp: new Date().toISOString()
            };
            
            tasks.push(newTask);
            saveTasks();
            renderTasks();
            updateStats();
            
            // Clear input and focus
            taskInput.value = '';
            taskInput.focus();
        }

        // Toggle task completion
        function toggleTask(taskId) {
            const task = tasks.find(t => t.id === taskId);
            if (task) {
                task.completed = !task.completed;
                saveTasks();
                renderTasks();
                updateStats();
            }
        }

        // Delete a task
        function deleteTask(taskId) {
            tasks = tasks.filter(t => t.id !== taskId);
            saveTasks();
            renderTasks();
            updateStats();
        }

        // Render all tasks
        function renderTasks() {
            todoList.innerHTML = '';
            
            if (tasks.length === 0) {
                todoList.innerHTML = '<div class="empty-state">No tasks yet. Add one above!</div>';
                return;
            }
            
            tasks.forEach(task => {
                const li = document.createElement('li');
                li.className = `task-item ${task.completed ? 'completed' : ''}`;
                
                li.innerHTML = `
                    <div class="task-checkbox ${task.completed ? 'checked' : ''}" 
                         onclick="toggleTask(${task.id})"></div>
                    <span class="task-text">${escapeHtml(task.text)}</span>
                    <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
                `;
                
                todoList.appendChild(li);
            });
        }

        // Update statistics
        function updateStats() {
            const total = tasks.length;
            const completed = tasks.filter(t => t.completed).length;
            const remaining = total - completed;
            
            totalTasks.textContent = total;
            completedTasks.textContent = completed;
            remainingTasks.textContent = remaining;
        }

        // Save tasks to memory (simulating localStorage)
        function saveTasks() {
            // In a real app, this would be: localStorage.setItem('todoTasks', JSON.stringify(tasks));
            // Here we just keep tasks in memory during the session
            console.log('Tasks saved:', tasks.length);
        }

        // Load tasks from memory (simulating localStorage)
        function loadTasks() {
            // In a real app, this would be: 
            // const saved = localStorage.getItem('todoTasks');
            // if (saved) tasks = JSON.parse(saved);
            
            // For demo purposes, we start with some sample tasks
            if (tasks.length === 0) {
                tasks = [
                    { id: taskIdCounter++, text: "Welcome to your to-do list!", completed: false, timestamp: new Date().toISOString() },
                    { id: taskIdCounter++, text: "Click the circle to mark tasks complete", completed: true, timestamp: new Date().toISOString() },
                    { id: taskIdCounter++, text: "Add your own tasks above", completed: false, timestamp: new Date().toISOString() }
                ];
            }
            
            renderTasks();
        }

        // Utility function to escape HTML
        function escapeHtml(text) {
            const div = document.createElement('div');
            div.textContent = text;
            return div.innerHTML;
        }

        // Start the app
        init();
