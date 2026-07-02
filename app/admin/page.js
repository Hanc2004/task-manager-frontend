'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';

export default function AdminPage() {
  const { user, token, loading } = useAuth();
  const router = useRouter();
  const [summary, setSummary] = useState([]);
  const [allTasks, setAllTasks] = useState([]);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    if (!loading && !token) {
      router.push('/login');
      return;
    }
    if (!loading && user?.role !== 'admin') {
      router.push('/dashboard');
    }
  }, [loading, token, user, router]);

  useEffect(() => {
    if (token && user?.role === 'admin') {
      fetchData();
    }
  }, [token, user]);

  const fetchData = async () => {
    const [summaryData, tasksData] = await Promise.all([
      api.authGet('/api/tasks/admin/summary', token),
      api.authGet('/api/tasks', token),
    ]);
    if (summaryData.summary) setSummary(summaryData.summary);
    if (tasksData.tasks) setAllTasks(tasksData.tasks);
    setFetching(false);
  };

  const statusColor = (status) => {
    if (status === 'completed') return 'bg-green-100 text-green-700';
    if (status === 'in-progress') return 'bg-yellow-100 text-yellow-700';
    return 'bg-gray-100 text-gray-600';
  };

  if (loading || fetching) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push('/dashboard')}
            className="text-sm text-gray-500 hover:text-gray-700 transition"
          >
            ← Back
          </button>
          <span className="font-bold text-gray-800 text-lg">Admin Panel</span>
          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">
            Admin
          </span>
        </div>
        <span className="text-sm text-gray-500">{user?.name}</span>
      </nav>

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">

        {/* User Summary Cards */}
        <div>
          <h2 className="text-base font-semibold text-gray-800 mb-4">
            User Overview
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {summary.map((u) => (
              <div key={u.id} className="bg-white rounded-2xl shadow-sm p-5">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-medium text-gray-800 text-sm">{u.name}</p>
                    <p className="text-gray-400 text-xs">{u.email}</p>
                  </div>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                    {u.total_tasks} tasks
                  </span>
                </div>
                <div className="mt-4">
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>Completed</span>
                    <span>{u.completed_tasks} / {u.total_tasks}</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-1.5">
                    <div
                      className="bg-blue-500 h-1.5 rounded-full transition-all"
                      style={{
                        width: u.total_tasks > 0
                          ? `${(u.completed_tasks / u.total_tasks) * 100}%`
                          : '0%',
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* All Tasks Table */}
        <div>
          <h2 className="text-base font-semibold text-gray-800 mb-4">
            All Tasks
          </h2>
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            {allTasks.length === 0 ? (
              <p className="text-center text-gray-400 text-sm py-10">
                No tasks found.
              </p>
            ) : (
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="text-left px-5 py-3 text-xs font-medium text-gray-500">Task</th>
                    <th className="text-left px-5 py-3 text-xs font-medium text-gray-500">Owner</th>
                    <th className="text-left px-5 py-3 text-xs font-medium text-gray-500">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {allTasks.map((task) => (
                    <tr key={task.id} className="hover:bg-gray-50 transition">
                      <td className="px-5 py-3">
                        <p className="font-medium text-gray-800">{task.title}</p>
                        {task.description && (
                          <p className="text-gray-400 text-xs">{task.description}</p>
                        )}
                      </td>
                      <td className="px-5 py-3 text-gray-500 text-xs">
                        {task.owner_name || '—'}
                      </td>
                      <td className="px-5 py-3">
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColor(task.status)}`}>
                          {task.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}