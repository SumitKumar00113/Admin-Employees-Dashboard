const employees = [
  {
    id: 1,
    email: "emp1@example.com",
    pass: "emp1pass",
    username: "Sumit Kumar",

    tasks: {
      accepted: 2,
      completed: 2,
      failed: 0,
      active: 2,
    },

    taskList: [
      {
        id: 101,
        title: "Build Login Page",
        description: "Create login UI with validation",
        category: "Frontend",
        assignedTo: "Sumit Kumar",
        date: "2026-01-04",
        status: "completed",
        bg:"#8B5CF6"
      },
      {
        id: 102,
        title: "Fix Auth Bug",
        description: "Resolve context API issue",
        category: "Bug Fix",
        assignedTo: "Sumit Kumar",
        date: "2026-01-09",
        status: "active",
        bg:"#EF4444"
      },
      {
        id: 103,
        title: "Dashboard Layout",
        description: "Create dashboard grid layout",
        category: "UI/UX",
        assignedTo: "Sumit Kumar",
        date: "2026-01-13",
        status: "accepted",
        bg:"#1F7AE0"
      },
      {
        id: 104,
        title: "Optimize Components",
        description: "Improve component reusability",
        category: "Refactor",
        assignedTo: "Sumit Kumar",
        date: "2026-01-17",
        status: "completed",
        bg:"#F59E0B"
      },
    ],
  },

  {
    id: 2,
    email: "emp2@example.com",
    pass: "emp2pass",
    username: "Amit Sharma",

    tasks: {
      accepted: 1,
      completed: 1,
      failed: 0,
      active: 1,
    },

    taskList: [
      {
        id: 201,
        title: "API Integration",
        description: "Integrate user APIs",
        category: "Backend",
        assignedTo: "Amit Sharma",
        date: "2026-01-06",
        status: "accepted",
        bg:"#1F7AE0"
      },
      {
        id: 202,
        title: "Token Handling",
        description: "Handle JWT token storage",
        category: "Security",
        assignedTo: "Amit Sharma",
        date: "2026-01-11",
        status: "completed",
        bg:"#F59E0B"
      },
      {
        id: 203,
        title: "Error Handling",
        description: "Improve API error messages",
        category: "Backend",
        assignedTo: "Amit Sharma",
        date: "2026-01-16",
        status: "active",
        bg:"#10B981"
      },
    ],
  },

  {
    id: 3,
    email: "emp3@example.com",
    pass: "emp3pass",
    username: "Neha Singh",

    tasks: {
      accepted: 1,
      completed: 1,
      failed: 0,
      active: 1,
    },

    taskList: [
      {
        id: 301,
        title: "UI Research",
        description: "Analyze dashboard UI patterns",
        category: "Design",
        assignedTo: "Neha Singh",
        date: "2026-01-03",
        status: "active",
      },
      {
        id: 302,
        title: "Wireframe Creation",
        description: "Create low-fidelity wireframes",
        category: "Design",
        assignedTo: "Neha Singh",
        date: "2026-01-08",
        status: "completed",
      },
      {
        id: 303,
        title: "Color System",
        description: "Define design color tokens",
        category: "UI/UX",
        assignedTo: "Neha Singh",
        date: "2026-01-15",
        status: "accepted",
      },
    ],
  },

  {
    id: 4,
    email: "emp4@example.com",
    pass: "emp4pass",
    username: "Rohit Verma",

    tasks: {
      accepted: 1,
      completed: 0,
      failed: 1,
      active: 1,
    },

    taskList: [
      {
        id: 401,
        title: "Database Schema",
        description: "Design task database schema",
        category: "Database",
        assignedTo: "Rohit Verma",
        date: "2026-01-02",
        status: "accepted",
      },
      {
        id: 402,
        title: "Migration Script",
        description: "Write DB migration script",
        category: "Database",
        assignedTo: "Rohit Verma",
        date: "2026-01-10",
        status: "failed",
      },
      {
        id: 403,
        title: "Query Optimization",
        description: "Optimize slow SQL queries",
        category: "Performance",
        assignedTo: "Rohit Verma",
        date: "2026-01-18",
        status: "active",
      },
    ],
  },

  {
    id: 5,
    email: "emp5@example.com",
    pass: "emp5pass",
    username: "Priya Reddy",

    tasks: {
      accepted: 1,
      completed: 2,
      failed: 0,
      active: 1,
    },

    taskList: [
      {
        id: 501,
        title: "Testing Flow",
        description: "Test login and dashboard flow",
        category: "QA",
        assignedTo: "Priya Reddy",
        date: "2026-01-05",
        status: "completed",
      },
      {
        id: 502,
        title: "Bug Reporting",
        description: "Report UI and API bugs",
        category: "QA",
        assignedTo: "Priya Reddy",
        date: "2026-01-12",
        status: "completed",
      },
      {
        id: 503,
        title: "Regression Testing",
        description: "Perform regression tests",
        category: "QA",
        assignedTo: "Priya Reddy",
        date: "2026-01-19",
        status: "active",
      },
    ],
  },
];


const admin = [
  {
    id: 100,
    email: "admin@example.com",
    pass: "adminpass",
    username: "Sumit Mahaseth" // real admin name
  }
];

// Store in localStorage
export const SetLocalStorage = () => {
  localStorage.setItem("employee", JSON.stringify(employees));
  localStorage.setItem("admin", JSON.stringify(admin));
}

// Get from localStorage
export const GetLocalStorage = () => {
  const employees = JSON.parse(localStorage.getItem("employee"));
  const admin = JSON.parse(localStorage.getItem("admin"));
  return { employees, admin };
}
