import React, { useState, useEffect } from 'react';
import { Trash2, Edit2, Check, X, Plus, Filter } from 'lucide-react';

// Main App Component
export default function TodoApp() {
  // State management for tasks, form, editing, and filtering
  const [tasks, setTasks] = useState([]);
  const [formData, setFormData] = useState({ name: '', description: '' });
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});
  const [filter, setFilter] = useState('all'); // all, active, completed
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);

  // Load tasks from memory on component mount
  useEffect(() => {
    // Since localStorage is not supported, we'll use in-memory state only
    // Tasks will be reset when page refreshes
  }, []);

  // Validate form inputs
  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Task name is required';
    }
    if (!formData.description.trim()) {
      newErrors.description = 'Task description is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // Add new task
  const handleAddTask = () => {
    if (!validateForm()) return;

    const newTask = {
      id: Date.now(),
      name: formData.name.trim(),
      description: formData.description.trim(),
      completed: false,
      createdAt: new Date().toISOString()
    };

    const updatedTasks = [...tasks, newTask];
    setTasks(updatedTasks);
    setFormData({ name: '', description: '' });
    setErrors({});
  };

  // Update existing task
  const handleUpdateTask = () => {
    if (!validateForm()) return;

    const updatedTasks = tasks.map(task =>
      task.id === editingId
        ? { ...task, name: formData.name.trim(), description: formData.description.trim() }
        : task
    );

    setTasks(updatedTasks);
    setEditingId(null);
    setFormData({ name: '', description: '' });
    setErrors({});
  };

  // Start editing a task
  const handleEditClick = (task) => {
    setEditingId(task.id);
    setFormData({ name: task.name, description: task.description });
    setErrors({});
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({ name: '', description: '' });
    setErrors({});
  };

  // Toggle task completion status
  const handleToggleComplete = (id) => {
    const updatedTasks = tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
  };

  // Delete task with confirmation
  const handleDeleteTask = (id) => {
    setShowDeleteConfirm(id);
  };

  const confirmDelete = () => {
    const updatedTasks = tasks.filter(task => task.id !== showDeleteConfirm);
    setTasks(updatedTasks);
    setShowDeleteConfirm(null);
  };

  const cancelDelete = () => {
    setShowDeleteConfirm(null);
  };

  // Handle keyboard submit
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (editingId) {
        handleUpdateTask();
      } else {
        handleAddTask();
      }
    }
  };

  // Filter tasks based on completion status
  const getFilteredTasks = () => {
    switch (filter) {
      case 'active':
        return tasks.filter(task => !task.completed);
      case 'completed':
        return tasks.filter(task => task.completed);
      default:
        return tasks;
    }
  };

  const filteredTasks = getFilteredTasks();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">📝 My To-Do List</h1>
          <p className="text-gray-600">Stay organized and productive</p>
        </div>

        {/* Task Form Component */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            {editingId ? '✏️ Edit Task' : '➕ Add New Task'}
          </h2>
          <div className="space-y-4">
            {/* Task Name Input */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                Task Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                onKeyPress={handleKeyPress}
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.name ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Enter task name..."
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name}</p>
              )}
            </div>

            {/* Task Description Input */}
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                Description *
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows="3"
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.description ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Enter task description..."
              />
              {errors.description && (
                <p className="text-red-500 text-sm mt-1">{errors.description}</p>
              )}
            </div>

            {/* Form Action Buttons */}
            <div className="flex gap-2">
              {editingId ? (
                <>
                  <button
                    onClick={handleUpdateTask}
                    className="flex-1 bg-green-500 hover:bg-green-600 text-white font-medium py-2 px-4 rounded-lg transition duration-200 flex items-center justify-center gap-2"
                  >
                    <Check size={18} />
                    Update Task
                  </button>
                  <button
                    onClick={handleCancelEdit}
                    className="flex-1 bg-gray-500 hover:bg-gray-600 text-white font-medium py-2 px-4 rounded-lg transition duration-200 flex items-center justify-center gap-2"
                  >
                    <X size={18} />
                    Cancel
                  </button>
                </>
              ) : (
                <button
                  onClick={handleAddTask}
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-lg transition duration-200 flex items-center justify-center gap-2"
                >
                  <Plus size={18} />
                  Add Task
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Filter Component */}
        <div className="bg-white rounded-lg shadow-lg p-4 mb-6">
          <div className="flex items-center gap-2 flex-wrap">
            <Filter size={20} className="text-gray-600" />
            <span className="font-medium text-gray-700">Filter:</span>
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-1 rounded-full transition ${
                filter === 'all'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              All ({tasks.length})
            </button>
            <button
              onClick={() => setFilter('active')}
              className={`px-4 py-1 rounded-full transition ${
                filter === 'active'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Active ({tasks.filter(t => !t.completed).length})
            </button>
            <button
              onClick={() => setFilter('completed')}
              className={`px-4 py-1 rounded-full transition ${
                filter === 'completed'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Completed ({tasks.filter(t => t.completed).length})
            </button>
          </div>
        </div>

        {/* Task List Component */}
        <div className="space-y-3">
          {filteredTasks.length === 0 ? (
            <div className="bg-white rounded-lg shadow-lg p-8 text-center">
              <p className="text-gray-500 text-lg">
                {tasks.length === 0
                  ? '🎉 No tasks yet! Add your first task above.'
                  : `📭 No ${filter} tasks found.`}
              </p>
            </div>
          ) : (
            filteredTasks.map(task => (
              <TaskItem
                key={task.id}
                task={task}
                onToggleComplete={handleToggleComplete}
                onEdit={handleEditClick}
                onDelete={handleDeleteTask}
                showDeleteConfirm={showDeleteConfirm === task.id}
                onConfirmDelete={confirmDelete}
                onCancelDelete={cancelDelete}
              />
            ))
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-600 text-sm">
          <p>💡 Tip: Tasks are stored in memory. They will reset when you refresh the page.</p>
        </div>
      </div>
    </div>
  );
}

// TaskItem Component - Individual task card
function TaskItem({ task, onToggleComplete, onEdit, onDelete, showDeleteConfirm, onConfirmDelete, onCancelDelete }) {
  return (
    <div
      className={`bg-white rounded-lg shadow-md p-5 transition-all duration-200 hover:shadow-lg ${
        task.completed ? 'opacity-75 border-l-4 border-green-500' : 'border-l-4 border-blue-500'
      }`}
    >
      <div className="flex items-start gap-4">
        {/* Checkbox for completion */}
        <button
          onClick={() => onToggleComplete(task.id)}
          className={`mt-1 flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition ${
            task.completed
              ? 'bg-green-500 border-green-500'
              : 'border-gray-300 hover:border-green-500'
          }`}
        >
          {task.completed && <Check size={16} className="text-white" />}
        </button>

        {/* Task content */}
        <div className="flex-1 min-w-0">
          <h3
            className={`text-lg font-semibold ${
              task.completed ? 'line-through text-gray-500' : 'text-gray-800'
            }`}
          >
            {task.name}
          </h3>
          <p
            className={`mt-1 ${
              task.completed ? 'line-through text-gray-400' : 'text-gray-600'
            }`}
          >
            {task.description}
          </p>
          <p className="text-xs text-gray-400 mt-2">
            Created: {new Date(task.createdAt).toLocaleString()}
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex gap-2 flex-shrink-0">
          <button
            onClick={() => onEdit(task)}
            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
            title="Edit task"
          >
            <Edit2 size={18} />
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
            title="Delete task"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      {/* Delete confirmation dialog */}
      {showDeleteConfirm && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-800 font-medium mb-3">
            ⚠️ Are you sure you want to delete this task?
          </p>
          <div className="flex gap-2">
            <button
              onClick={onConfirmDelete}
              className="flex-1 bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg transition"
            >
              Yes, Delete
            </button>
            <button
              onClick={onCancelDelete}
              className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-medium py-2 px-4 rounded-lg transition"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
