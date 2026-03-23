// src/pages/Users.jsx
import React, { useState, useEffect } from 'react';
import DataTable from '../components/common/DataTable.js';
import Modal from '../components/common/Modal.js';
import UserForm from '../components/users/UserForm.js';
import { userService } from '../services/api.js';

const Users = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [users, setUsers] = useState({ data: [] });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch users on component mount
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await userService.getAll();
      setUsers({ data: response.data });
    } catch (err) {
      setError('Failed to load users');
      console.error('Fetch users error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const columns = [
    { key: 'firstName', header: 'First Name' },
    { key: 'lastName', header: 'Last Name' },
    { key: 'email', header: 'Email' },
    { key: 'roleName', header: 'Role' },
    { key: 'address', header: 'Address' },
    {key: 'phoneNumber', header: 'Phone Number' },
    {key: 'department', header: 'Department' },
    { 
      key: 'isActive', 
      header: 'Status',
      render: (user) => (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
          user.isActive 
            ? 'bg-green-100 text-green-800' 
            : 'bg-red-100 text-red-800'
        }`}>
          {user.isActive ? 'Active' : 'Inactive'}
        </span>
      )
    }
  ];

  const handleEdit = (user) => {
    setEditingUser(user);
    setIsFormOpen(true);
  };

  const handleDelete = (user) => {
    if (window.confirm(`Are you sure you want to deactivate ${user.firstName} ${user.lastName}?`)) {
      userService.deactivate(user.id)
        .then(() => {
          setUsers(prev => ({ data: prev.data.map(u => u.id === user.id ? { ...u, isActive: false } : u) }));
          if (editingUser?.id === user.id) {
            setEditingUser(null);
            setIsFormOpen(false);
          }
        })
        .catch(err => {
          console.error('Deactivate user error:', err);
          setError('Failed to deactivate user');
        });
    }
  };

  const handleFormSuccess = (newUser) => {
    // Refresh users list from backend
    fetchUsers();
    setIsFormOpen(false);
    setEditingUser(null);
  };

  return (
    <div className="space-y-6">
      {error && (
        <div className="bg-red-50 p-4 rounded-md border border-red-200">
          <p className="text-sm text-red-800">{error}</p>
        </div>
      )}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Users</h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage system users and permissions
          </p>
        </div>
        <button
          onClick={() => setIsFormOpen(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700"
        >
          Add User
        </button>
      </div>

      <DataTable
        columns={columns}
        data={users?.data || []}
        isLoading={isLoading}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <Modal
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingUser(null);
        }}
        title={editingUser ? 'Edit User' : 'Add User'}
      >
        <UserForm
          user={editingUser}
          onSuccess={handleFormSuccess}
          onCancel={() => {
            setIsFormOpen(false);
            setEditingUser(null);
          }}
        />
      </Modal>
    </div>
  );
}
export default Users;