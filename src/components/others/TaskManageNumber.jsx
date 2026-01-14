import React from "react";
import AcceptTask from "../TaskList/AcceptTask";
import ActiveTask from "../TaskList/ActiveTask";
import CompleteTask from "../TaskList/CompleteTask";
import FailedTask from "../TaskList/FailedTask";

const TaskManageNumber = ({ loginUserId }) => {
  return (
    <>
      <div className="flex justify-between gap-10 p-10 text-2xl">
        <AcceptTask accepted={loginUserId.tasks.accepted} />
        <ActiveTask active={loginUserId.tasks.active} />
        <CompleteTask completed={loginUserId.tasks.completed} />
        <FailedTask failed={loginUserId.tasks.failed} />
      </div>
    </>
  );
};

export default TaskManageNumber;
