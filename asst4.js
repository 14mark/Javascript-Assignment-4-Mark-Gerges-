// Mark Gerges Shaker
// satureday 10 - 4 Eng Omnia Khaled / Eng Mostafa

// Assignment 4

// Part1:Simple CRUD Operations Using Express.js:
// ı.For all the following tasks, you must use the fs module to read and write data from a JSON file (e.g.,
// users.json). Do not store or manage data using arrays. (2 Grades)

// 1. Create an API that adds a new user to your users stored in a JSON file. (ensure that the email of the new user doesn’t exist before)(1
// Grades)
// o URL: POST /user

//ans

const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());

const usersFilePath = path.join(__dirname, "users.json");

function getUsers() {
  try {
    if (!fs.existsSync(usersFilePath)) {
      fs.writeFileSync(usersFilePath, JSON.stringify([]));
    }
    const data = fs.readFileSync(usersFilePath, "utf8");
    return JSON.parse(data);
  } catch (error) {
    console.log("Error reading users:", error);
    return [];
  }
}

function saveUsers(users) {
  try {
    fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2));
  } catch (error) {
    console.log("Error saving users:", error);
  }
}

app.post("/user", (req, res) => {
  try {
    const name = "mark";
    const age = 22;
    const email = "mark@gmail.com";

    const users = getUsers();

    const emailExists = users.some((user) => user.email === email);

    if (emailExists) {
      return res.status(400).json({
        message: "Email already exists.",
      });
    }

    const newUser = { name, age, email };
    users.push(newUser);

    saveUsers(users);

    res.status(201).json({
      message: "User added successfully.",
    });
  } catch (error) {
    console.log("Error in POST /user:", error);
    res.status(500).json({
      message: "Internal server error",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

//-------------------------------------------------------------------------
// 2. Create an API that updates an existing user's name, age, or email by their ID. The user ID should be retrieved from the params. (1 Grade)
// Note: Remember to update the corresponding values in the JSON file
// o URL: PATCH /user/:id

//ans

// const express = require("express");
// const fs = require("fs");
// const path = require("path");

// const app = express();
// const PORT = 3000;

// app.use(express.json());

// const usersFilePath = path.join(__dirname, "users.json");

// function getUsers() {
//   try {
//     if (!fs.existsSync(usersFilePath)) {
//       fs.writeFileSync(usersFilePath, JSON.stringify([]));
//     }
//     const data = fs.readFileSync(usersFilePath, "utf8");
//     return JSON.parse(data);
//   } catch (error) {
//     console.log("Error reading users:", error);
//     return [];
//   }
// }

// function saveUsers(users) {
//   try {
//     fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2));
//   } catch (error) {
//     console.log("Error saving users:", error);
//   }
// }

// app.post("/user", (req, res) => {
//   try {
//     const name = "mark";
//     const age = 22;
//     const email = "mark@gmail.com";

//     const users = getUsers();

//     const emailExists = users.some((user) => user.email === email);

//     if (emailExists) {
//       return res.status(400).json({
//         message: "Email already exists.",
//       });
//     }

//     const newUser = { name, age, email };
//     users.push(newUser);

//     saveUsers(users);

//     res.status(201).json({
//       message: "User added successfully.",
//     });
//   } catch (error) {
//     console.log("Error in POST /user:", error);
//     res.status(500).json({
//       message: "Internal server error",
//     });
//   }
// });

// app.patch("/user/:id", (req, res) => {
//   try {
//     const userId = parseInt(req.params.id);
//     const { name, age, email } = req.body;

//     const users = getUsers();

//     if (userId < 0 || userId >= users.length) {
//       return res.status(404).json({
//         message: "User ID not found.",
//       });
//     }

//     if (name) users[userId].name = name;
//     if (age) users[userId].age = age;
//     if (email) users[userId].email = email;

//     saveUsers(users);

//     if (name) {
//       res.status(200).json({
//         message: "User name updated successfully.",
//       });
//     } else if (age) {
//       res.status(200).json({
//         message: "User age updated successfully.",
//       });
//     } else if (email) {
//       res.status(200).json({
//         message: "User email updated successfully.",
//       });
//     }
//   } catch (error) {
//     console.log("Error in PATCH /user/:id:", error);
//     res.status(500).json({
//       message: "Internal server error",
//     });
//   }
// });

// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });

//-------------------------------------------------------------------------
// 3. Create an API that deletes a User by ID. The user id should be retrieved from either the request body or optional params. (1 Grade)
// Note: Remember to delete the user from the file
// o URL: DELETE /user{/:id}

//ans

app.delete("/user/:id", (req, res) => {
  try {
    const userId = parseInt(req.params.id);

    const users = getUsers();

    if (userId < 0 || userId >= users.length) {
      return res.status(404).json({
        message: "User ID not found.",
      });
    }

    users.splice(userId, 1);

    saveUsers(users);

    res.status(200).json({
      message: "User deleted successfully.",
    });
  } catch (error) {
    console.log("Error in DELETE /user/:id:", error);
    res.status(500).json({
      message: "Internal server error",
    });
  }
});

//--------------------------------------------------------------------------
// 4. Create an API that gets a user by their name. The name will be provided as a query parameter. (1 Grade)
// o URL: GET /user/getByName

//ans

app.get("/user/getByName", (req, res) => {
  try {
    const name = req.query.name;

    const users = getUsers();

    const user = users.find((u) => u.name === name);

    if (!user) {
      return res.status(404).json({
        message: "User name not found.",
      });
    }

    const userId = users.indexOf(user);
    res.status(200).json({
      id: userId,
      name: user.name,
      age: user.age,
      email: user.email,
    });
  } catch (error) {
    console.log("Error in GET /user/getByName:", error);
    res.status(500).json({
      message: "Internal server error",
    });
  }
});
//---------------------------------------------------------------------------
// 5. Create an API that gets all users from the JSON file. (1 Grade)
// o URL: GET /user


//ans

app.get('/user', (req, res) => {
  try {

    const users = getUsers();

    const usersWithId = users.map((user, index) => ({
      id: index,
      name: user.name,
      age: user.age,
      email: user.email
    }));

    res.status(200).json(usersWithId);
  } catch (error) {
    console.log('Error in GET /user:', error);
    res.status(500).json({ 
      message: "Internal server error" 
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
//---------------------------------------------------------------------------
// 6. Create an API that filters users by minimum age. (1 Grade)
// o URL: GET /user/filter

//ans 

app.get('/user/filter', (req, res) => {
  try {
    const minAge = parseInt(req.query.minAge);

    const users = getUsers();

    const filteredUsers = users
      .map((user, index) => ({
        id: index,
        name: user.name,
        age: user.age,
        email: user.email
      }))
      .filter(user => user.age >= minAge);

    if (filteredUsers.length === 0) {
      return res.status(404).json({ 
        message: "No user found." 
      });
    }

    res.status(200).json(filteredUsers);
  } catch (error) {
    console.log('Error in GET /user/filter:', error);
    res.status(500).json({ 
      message: "Internal server error" 
    });
  }

});
//-----------------------------------------------------------------------------
// 7. Create an API that gets User by ID. (1 Grade)
// o URL: GET /user/:id
// o Output:

app.get('/user/:id', (req, res) => {
  try {
    const userId = parseInt(req.params.id);

    const users = getUsers();

    if (userId < 0 || userId >= users.length) {
      return res.status(404).json({ 
        message: "User not found." 
      });
    }

    const user = users[userId];

    res.status(200).json({ 
      id: userId,
      name: user.name,
      age: user.age,
      email: user.email
    });
  } catch (error) {
    console.log('Error in GET /user/:id:', error);
    res.status(500).json({ 
      message: "Internal server error" 
    });
  }
});

//---------------------------------------------------------------------------

// Bonus (2 Grades)
// How to deliver the bonus?
// 1- Solve the problem Longest Common Prefix on LeetCode
// 2- Inside your assignment folder, create a SEPARATE FILE and name it“bonus.js”
// 3- Copy the code that you have submitted on the website inside ”bonus.js” file
