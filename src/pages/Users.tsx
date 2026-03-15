import React, { useState } from 'react';
import Layout from '../components/Layout/Layout';
import { getUsers, getEvents } from '../utils/storage';
import { paginate } from '../utils/paginate';
import { User } from '../types';

interface UserRow {
  user: User;
  total: number;
  upcoming: number;
  completed: number;
}

const Users: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const users = getUsers();
  const events = getEvents();
  const today = new Date().toISOString().split('T')[0] as string;

  const userRows: UserRow[] = users.map((user) => {
    const userEvents = events.filter((e) => e.createdBy === user.id);
    return {
      user,
      total: userEvents.length,
      upcoming: userEvents.filter((e) => e.date > today).length,
      completed: userEvents.filter((e) => e.date <= today).length,
    };
  });

  const { data, totalPages, currentPage: activePage, totalItems } =
    paginate(userRows, currentPage, pageSize);

  const handlePageSizeChange = (
    e: React.ChangeEvent<HTMLSelectElement>
  ): void => {
    setPageSize(Number(e.target.value));
    setCurrentPage(1);
  };

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  const startItem = totalItems === 0 ? 0 : (activePage - 1) * pageSize + 1;
  const endItem = Math.min(activePage * pageSize, totalItems);

  return (
    <Layout>
      <h2>All Users</h2>

      <div className="table-wrapper">
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Total Events</th>
              <th>Upcoming</th>
              <th>Completed</th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan={5} className="empty-cell">
                  No users found.
                </td>
              </tr>
            ) : (
              data.map(({ user, total, upcoming, completed }) => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    <span className="badge-count">{total}</span>
                  </td>
                  <td>
                    <span className="badge-count badge-upcoming">
                      {upcoming}
                    </span>
                  </td>
                  <td>
                    <span className="badge-count badge-completed">
                      {completed}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="pagination">
        <div className="pagination-info">
          <span>
            {totalItems === 0
              ? 'No results'
              : `Showing ${startItem}–${endItem} of ${totalItems} users`}
          </span>
          <label htmlFor="page-size-select">
            Per page:
            <select
              id="page-size-select"
              value={pageSize}
              onChange={handlePageSizeChange}
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
            </select>
          </label>
        </div>

        <div className="pagination-controls">
          <button
            className="btn btn-sm"
            disabled={activePage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
          >
            Previous
          </button>

          {pageNumbers.map((page) => (
            <button
              key={page}
              className={`btn btn-sm ${activePage === page ? 'btn-active' : 'btn-page'}`}
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </button>
          ))}

          <button
            className="btn btn-sm"
            disabled={activePage === totalPages || totalPages === 0}
            onClick={() => setCurrentPage((p) => p + 1)}
          >
            Next
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default Users;
