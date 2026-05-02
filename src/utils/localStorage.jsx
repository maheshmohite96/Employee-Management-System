const employees = [
  {
    "id": 1,
    "firstName": "Aarav",
    "email": "employee1@example.com",
    "password": "123",
    "task": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Update website",
        "taskDescription": "Revamp the homepage design",
        "taskDate": "2024-10-12",
        "category": "Design"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "client meeting",
        "taskDescription": "Discuss project requirements",
        "taskDate": "2024-10-10",
        "category": "meeting"
      },
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "taskTitle": "Fix Bugs",
        "taskDescription": "Resolve bugs reported in issue tracker",
        "taskDate": "2024-10-14",
        "category": "Development"
      }
    ],
    "taskNumbers": {
      "active": 2,
      "newTask": 1,
      "completed": 1,
      "failed": 0
    }
  },
  {
    "id": 2,
    "firstName": "Ishita",
    "email": "employee2@example.com",
    "password": "123",
    "task": [
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "taskTitle": "Database Optimization",
        "taskDescription": "Optimization for better performance",
        "taskDate": "2024-10-11",
        "category": "database"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Design new features",
        "taskDescription": "create mockups for the new features",
        "taskDate": "2024-10-09",
        "category": "Design"
      }
    ],
    "taskNumbers": {
      "active": 1,
      "newTask": 0,
      "completed": 1,
      "failed": 0
    }
  },
  {
    "id": 3,
    "firstName": "Rohan",
    "email": "employee3@example.com",
    "password": "123",
    "task": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Prepare Presentation",
        "taskDescription": "Prepare slides for upcoming client presentation",
        "taskDate": "2024-10-13",
        "category": "Presentation"
      },
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "taskTitle": "code review",
        "taskDescription": "review the codebase for optimization",
        "taskDate": "2024-10-12",
        "category": "Development"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Testing",
        "taskDescription": "Test the latest build for bugs",
        "taskDate": "2024-10-08",
        "category": "QA"
      }
    ],
    "taskNumbers": {
      "active": 0,
      "newTask": 1,
      "completed": 0,
      "failed": 0
    }
  },
  {
    "id": 4,
    "firstName": "Neha",
    "email": "employee4@example.com",
    "password": "123",
    "task": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "write Documentation",
        "taskDescription": "update the project Documentation",
        "taskDate": "2024-10-13",
        "category": "Documentation"
      },
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "taskTitle": "set up CI/CD",
        "taskDescription": "Implement Continuous integration pipeline",
        "taskDate": "2024-10-11",
        "category": "DevOps"
      }
    ],
    "taskNumbers": {
      "active": 2,
      "newTask": 1,
      "completed": 0,
      "failed": 0
    }
  },
  {
    "id": 5,
    "firstName": "Kavya",
    "email": "employee5@example.com",
    "password": "123",
    "task": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "UI redesign",
        "taskDescription": "Redesign the user interface for better UX",
        "taskDate": "2024-10-14",
        "category": "Design"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Deploy new build",
        "taskDescription": "Deploy the latest build to production",
        "taskDate": "2024-10-09",
        "category": "DevOps"
      },
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "taskTitle": "Client feedback",
        "taskDescription": "Gather feedback from client after product completed",
        "taskDate": "2024-10-12",
        "category": "Support"
      }
    ],
    "taskNumbers": {
      "active": 2,
      "newTask": 1,
      "completed": 2,
      "failed": 0
    }
  }
]



const admin = [{
        "id": 1,
        "email": "admin@example.com",
        "password": "123"
    }
]

export const setLocalStorage = ()=>{
    localStorage.setItem('employees',JSON.stringify(employees))
    localStorage.setItem('admin',JSON.stringify(admin))
}
export const getLocalStorage = ()=>{
    const employees = JSON.parse(localStorage.getItem('employees'))
    const admin = JSON.parse(localStorage.getItem('admin'))

    return {employees, admin}
    
}