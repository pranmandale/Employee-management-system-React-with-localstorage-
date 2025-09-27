const employees = [
  {
    "id": 1,
    "email": "employee1@example.com",
    "password": "123",
    "tasks": [
      {
        "taskTitle": "Prepare Report",
        "taskDescription": "Create a quarterly financial report.",
        "taskDate": "2025-01-10",
        "category": "Finance",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "taskTitle": "Team Meeting",
        "taskDescription": "Attend the weekly team meeting.",
        "taskDate": "2025-01-09",
        "category": "Management",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "taskTitle": "Client Call",
        "taskDescription": "Discuss project updates with the client.",
        "taskDate": "2025-01-08",
        "category": "Communication",
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true
      }
    ]
  },
  {
    "id": 2,
    "email": "employee2@example.com",
    "password": "123",
    "tasks": [
      {
        "taskTitle": "Code Review",
        "taskDescription": "Review code for the latest feature branch.",
        "taskDate": "2025-01-09",
        "category": "Development",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "taskTitle": "Bug Fix",
        "taskDescription": "Fix bugs reported by QA team.",
        "taskDate": "2025-01-07",
        "category": "Development",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "taskTitle": "Documentation Update",
        "taskDescription": "Update API documentation.",
        "taskDate": "2025-01-06",
        "category": "Documentation",
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true
      }
    ]
  },
  {
    "id": 3,
    "email": "employee3@example.com",
    "password": "123",
    "tasks": [
      {
        "taskTitle": "Inventory Check",
        "taskDescription": "Perform a monthly inventory check.",
        "taskDate": "2025-01-12",
        "category": "Operations",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "taskTitle": "Vendor Meeting",
        "taskDescription": "Discuss supply chain improvements.",
        "taskDate": "2025-01-11",
        "category": "Supply Chain",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      }
    ]
  },
  {
    "id": 4,
    "email": "employee4@example.com",
    "password": "123",
    "tasks": [
      {
        "taskTitle": "Social Media Post",
        "taskDescription": "Draft and schedule posts for this week.",
        "taskDate": "2025-01-08",
        "category": "Marketing",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "taskTitle": "Campaign Analysis",
        "taskDescription": "Analyze performance of the holiday campaign.",
        "taskDate": "2025-01-07",
        "category": "Marketing",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      }
    ]
  },
  {
    "id": 5,
    "email": "employee5@example.com",
    "password": "123",
    "tasks": [
      {
        "taskTitle": "System Backup",
        "taskDescription": "Perform a backup of all servers.",
        "taskDate": "2025-01-10",
        "category": "IT",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "taskTitle": "User Permissions Audit",
        "taskDescription": "Audit and update user permissions.",
        "taskDate": "2025-01-09",
        "category": "IT",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      }
    ]
  }
];

const admin = [
  {
    "id": 1,
    "email": "admin@example.com",
    "password": "123"
  }
];


export const setLocalstorage = () => {

  localStorage.setItem("employees", JSON.stringify(employees))
  localStorage.setItem("admin", JSON.stringify(admin))
}

export const getLocalstorage = () => {
  const employees = JSON.parse(localStorage.getItem('employees'))
  const admin = JSON.parse(localStorage.getItem('admin'))
  // console.log(employees)
  // console.log(admin)

  return {employees, admin}
}