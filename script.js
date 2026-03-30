// ===== TASK MANAGER APPLICATION =====

class TaskManager {
    constructor() {
        this.tasks = [];
        this.currentFilter = 'all';
        this.searchQuery = '';
        this.init();
    }

    // Initialize the application
    init() {
        this.loadTasks();
        this.cacheDOMElements();
        this.attachEventListeners();
        this.render();
    }

    // Cache DOM elements for better performance
    cacheDOMElements() {
        this.taskInput = document.getElementById('taskInput');
        this.addTaskBtn = document.getElementById('addTaskBtn');
        this.errorMessage = document.getElementById('errorMessage');
        this.searchInput = document.getElementById('searchInput');
        this.filterSelect = document.getElementById('filterSelect');
        this.taskList = document.getElementById('taskList');
        this.emptyState = document.getElementById('emptyState');
        this.toast = document.getElementById('toast');
    }

    // Attach event listeners
    attachEventListeners() {
        // Add task
        this.addTaskBtn.addEventListener('click', () => this.addTask());
        this.taskInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTask();
        });

        // Search
        this.searchInput.addEventListener('input', (e) => {
            this.searchQuery = e.target.value.toLowerCase();
            this.render();
        });

        // Filter
        this.filterSelect.addEventListener('change', (e) => {
            this.currentFilter = e.target.value;
            this.render();
        });

        // Task list event delegation
        this.taskList.addEventListener('click', (e) => this.handleTaskAction(e));
        this.taskList.addEventListener('change', (e) => this.handleCheckboxChange(e));
    }

    // Add new task
    addTask() {
        const taskName = this.taskInput.value.trim();

        if (!taskName) {
            this.showError('Please enter a task');
            return;
        }

        const task = {
            id: Date.now(),
            name: taskName,
            completed: false,
            createdAt: new Date().toISOString()
        };

        this.tasks.unshift(task);
        this.saveTasks();
        this.taskInput.value = '';
        this.clearError();
        this.render();
        this.showToast('Task added successfully', 'success');
    }

    // Edit task
    editTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (!task) return;

        const newName = prompt('Edit task:', task.name);
        if (newName === null) return;

        const trimmedName = newName.trim();
        if (!trimmedName) {
            this.showToast('Task name cannot be empty', 'error');
            return;
        }

        task.name = trimmedName;
        this.saveTasks();
        this.render();
        this.showToast('Task updated successfully', 'success');
    }

    // Delete task
    deleteTask(id) {
        if (!confirm('Are you sure you want to delete this task?')) return;

        this.tasks = this.tasks.filter(t => t.id !== id);
        this.saveTasks();
        this.render();
        this.showToast('Task deleted successfully', 'success');
    }

    // Toggle task completion
    toggleTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (!task) return;

        task.completed = !task.completed;
        this.saveTasks();
        this.render();
    }

    // Handle task actions (edit, delete)
    handleTaskAction(e) {
        const target = e.target.closest('button');
        if (!target) return;

        const taskItem = target.closest('.task-item');
        if (!taskItem) return;

        const taskId = parseInt(taskItem.dataset.id);

        if (target.classList.contains('btn-edit')) {
            this.editTask(taskId);
        } else if (target.classList.contains('btn-delete')) {
            this.deleteTask(taskId);
        }
    }

    // Handle checkbox change
    handleCheckboxChange(e) {
        if (e.target.classList.contains('task-checkbox')) {
            const taskItem = e.target.closest('.task-item');
            const taskId = parseInt(taskItem.dataset.id);
            this.toggleTask(taskId);
        }
    }

    // Get filtered tasks
    getFilteredTasks() {
        let filtered = this.tasks;

        // Apply filter
        if (this.currentFilter === 'completed') {
            filtered = filtered.filter(t => t.completed);
        } else if (this.currentFilter === 'pending') {
            filtered = filtered.filter(t => !t.completed);
        }

        // Apply search
        if (this.searchQuery) {
            filtered = filtered.filter(t => 
                t.name.toLowerCase().includes(this.searchQuery)
            );
        }

        return filtered;
    }

    // Render tasks
    render() {
        const filteredTasks = this.getFilteredTasks();

        if (filteredTasks.length === 0) {
            this.taskList.innerHTML = '';
            this.emptyState.classList.remove('hidden');
            return;
        }

        this.emptyState.classList.add('hidden');
        this.taskList.innerHTML = filteredTasks.map(task => this.createTaskHTML(task)).join('');
    }

    // Create task HTML
    createTaskHTML(task) {
        const date = new Date(task.createdAt);
        const formattedDate = date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });

        return `
            <div class="task-item" data-id="${task.id}">
                <input 
                    type="checkbox" 
                    class="task-checkbox" 
                    ${task.completed ? 'checked' : ''}
                    aria-label="Mark task as ${task.completed ? 'incomplete' : 'complete'}"
                >
                <div class="task-content">
                    <div class="task-text ${task.completed ? 'completed' : ''}">${this.escapeHTML(task.name)}</div>
                    <div class="task-date">${formattedDate}</div>
                </div>
                <div class="task-actions">
                    <button class="btn-icon btn-edit" aria-label="Edit task">
                        <i class="fas fa-pencil-alt"></i>
                    </button>
                    <button class="btn-icon btn-delete" aria-label="Delete task">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </div>
            </div>
        `;
    }

    // Escape HTML to prevent XSS
    escapeHTML(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    // Show error message
    showError(message) {
        this.errorMessage.textContent = message;
        this.taskInput.classList.add('error');
        setTimeout(() => this.clearError(), 3000);
    }

    // Clear error message
    clearError() {
        this.errorMessage.textContent = '';
        this.taskInput.classList.remove('error');
    }

    // Show toast notification
    showToast(message, type = 'success') {
        this.toast.textContent = message;
        this.toast.className = `toast ${type}`;
        this.toast.classList.add('show');

        setTimeout(() => {
            this.toast.classList.remove('show');
        }, 3000);
    }

    // Save tasks to localStorage
    saveTasks() {
        try {
            localStorage.setItem('tasks', JSON.stringify(this.tasks));
        } catch (error) {
            console.error('Failed to save tasks:', error);
            this.showToast('Failed to save tasks', 'error');
        }
    }

    // Load tasks from localStorage
    loadTasks() {
        try {
            const stored = localStorage.getItem('tasks');
            this.tasks = stored ? JSON.parse(stored) : [];
        } catch (error) {
            console.error('Failed to load tasks:', error);
            this.tasks = [];
            this.showToast('Failed to load tasks', 'error');
        }
    }
}

// Initialize the application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new TaskManager();
});
