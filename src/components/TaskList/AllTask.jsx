import React from "react";

const AllTask = ({ employees }) => {
  return (
    <div className="w-full h-[100%] bg-black p-4 space-y-4 rounded-xl">

      {/* Header */}
      <div className="grid grid-cols-5 px-6 py-4 rounded-xl overflow-x-auto
        bg-gradient-to-r from-slate-900 to-slate-800 
        text-white text-lg font-semibold">
        <span>Employee Name</span>
        <span className="text-center">New</span>
        <span className="text-center">Active</span>
        <span className="text-center">Completed</span>
        <span className="text-center">Failed</span>
      </div>

      {/* Rows */}
      {employees.map((emp, idx) => (
        <div
          key={idx}
          className="grid grid-cols-5 items-center px-6 py-4 rounded-xl
          bg-gradient-to-r from-slate-800 to-slate-700
          border border-slate-600 text-white" 
        >
          <span className="font-medium">{emp.username}</span>

          <div className="flex justify-center">
            <span className="w-9 h-9 flex items-center justify-center rounded-full 
              bg-blue-600/80 text-white">
              {emp.tasks.accepted}
            </span>
          </div>

          <div className="flex justify-center">
            <span className="w-9 h-9 flex items-center justify-center rounded-full 
              bg-yellow-600/70 text-white">
              {emp.tasks.active}
            </span>
          </div>

          <div className="flex justify-center">
            <span className="w-9 h-9 flex items-center justify-center rounded-full 
              bg-green-600/80 text-white">
              {emp.tasks.completed}
            </span>
          </div>

          <div className="flex justify-center">
            <span className="w-9 h-9 flex items-center justify-center rounded-full 
              bg-red-600/80 text-white">
              {emp.tasks.failed}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AllTask;
