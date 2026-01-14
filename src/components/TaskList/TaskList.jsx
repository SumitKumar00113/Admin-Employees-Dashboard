import React from "react";

const TaskList = ({taskDetails}) => {

  return (
    <>
<div id="container" className=" flex w-[100vw] overflow-x-auto px-10 mt-10 ">
    {taskDetails.taskList.map((elem)=>{
    
      return <div
      id={elem.id}
      className="flex w-full bg-20  px-6 "
      >
        <div id="box" style={{backgroundColor:`${[elem.bg]}`}} className="bg-red-600 w-[21vw] h-[50vh] rounded-2xl shrink-0 p-5 overflow-auto ">
          <div className="flex justify-between items-center">
            <h1 className="bg-red-600 font-medium py-2 px-4 rounded">{elem.category}</h1>
            <h5>{elem.date}</h5>
          </div>
          <div className="overflow-hidden flex flex-col gap-4 items-center mt-4">
            <h1 className="font-extrabold text-2xl">{elem.title}</h1>
            <p>{elem.description}
            </p>
          </div>
        </div>
      </div>
    })}
    </div>
    </>
  );
};

export default TaskList;