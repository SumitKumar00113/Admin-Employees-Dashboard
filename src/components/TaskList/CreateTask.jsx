import React from "react";
import AllTask from "./AllTask";

const CreateTask = ({ data }) => {
  return (
    <>
      <div className=" w-full p-10  flex flex-col items-center">
        <form className="card w-[100%] p-10 rounded-2xl">
          <h1 className="text-4xl px-10 font-medium">Create New Task</h1>
          <div className="flex gap-30  p-10 w-[90%] ">
            <div className=" flex flex-col gap-5 w-full ">
              <div className="flex flex-col gap-2 text-xl ">
                <h1>Task Title</h1>
                <input
                  className="border-2  rounded-lg w-full p-1 text-2xl"
                  type="text"
                  placeholder="Make Ui Design"
                />
              </div>
              <div className="flex flex-col gap-2 text-xl ">
                <h1>Date</h1>
                <input
                  className="border-2 rounded-lg w-full p-1 text-2xl"
                  type="date"
                />
              </div>
              <div className="flex flex-col gap-2 text-xl ">
                <h1>Asign To</h1>
                <input
                  className="border-2 rounded-lg w-full p-1 text-2xl"
                  type="text"
                  placeholder="Employee Name"
                />
              </div>
              <div className="flex flex-col gap-2 text-xl ">
                <h1>Categories</h1>
                <input
                  className="border-2 rounded-lg w-full p-1 text-2xl"
                  type="text"
                  placeholder="design,dev, etc."
                />
              </div>
              <div className="flex flex-col gap-2 text-xl ">
                <h1>Description</h1>
                <textarea
                  className="border-2 rounded-lg w-full p-1 text-2xl"
                  name=""
                  id=""
                  placeholder=""
                ></textarea>
              </div>
              <button className="bg-emerald-500 w-full p-3 rounded-lg text-2xl">
                Create Task
              </button>
            </div>
            <div className=" card w-full flex flex-col rounded-2xl p-10 gap-5 shadow-md shadow-black">
              <h1 className="text-2xl font-medium">Task List</h1>
              <div className="bg-black w-[100%]  h-[50vh] rounded-2xl p-5 flex flex-col gap-2 ">
                <div className="flex justify-between">
                  <h1>Assignee</h1>
                  <h1>Task Title</h1>
                  <h1>Work On</h1>
                </div>
                <div className="border-[1px] "></div>
                <div id="block" className="overflow-x-auto">
                  {data.employees.map((elem, idx) => {
                    return (
                      <div key={idx} className="flex flex-col gap-5">
                        {elem.taskList.map((e, id) => {
                          return (
                            <div
                              key={id}
                              className="grid grid-cols-3 border-1 w-full px-4 py-2 rounded-lg"
                            >
                              <h1 className="text-left">{e.assignedTo}</h1>
                              <h1 className="text-center">{e.title}</h1>
                              <h1 className="text-right">{e.category}</h1>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
      <AllTask employees={data.employees}/>
    </>
  );
};

export default CreateTask;
