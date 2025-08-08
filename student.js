const readline = require("readline");
const mysql = require("mysql2");
const chalk = require("chalk");
const figlet = require("figlet");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "student_management_system_nodejs",
});

db.connect((err) => {
  if (err) {
    console.error(
      chalk.bold.red("Error connecting to the database:"),
      err.stack
    );
    return;
  }
  console.log(
    chalk.bold.green("Notification: Connected to the database."),
    db.threadId
  );
});

figlet("Student Management System", (err, data) => {
  if (err) {
    console.log("Something went wrong...");
    return;
  }
  console.log(data);

  console.log(chalk.green("Created by: @Fuujin"));  
  console.log(chalk.bold.blueBright("Choose an option to proceed:"));
  rl.question("[1] Add Student\n[2] View Students\n[3] Update Student\n[4] Delete Student\n[5] Exit:\n",
    function (choice) {
      if (choice === "1") {
        console.clear();
        console.log(chalk.bold.blue("Adding a new student..."));
        rl.question("Enter student first name: ", function (name) {
          rl.question("Enter student last name: ", function (lastName) {
            rl.question("Enter student age: ", function (age) {
              rl.question(
                "Choose student gender:\n[1] Male\n[2] Female: ",
                function (genderInput) {
                  const gender =
                    genderInput === "1"
                      ? "Male"
                      : genderInput === "2"
                      ? "Female"
                      : "Other";

                  rl.question("Enter student course: ", function (course) {
                    rl.question(
                      "Choose student year:\n[1] First Year\n[2] Second Year\n[3] Third Year\n[4] Fourth Year: ",
                      function (yearInput) {
                        const yearMap = {
                          1: "1st Year",
                          2: "2nd Year",
                          3: "3rd Year",
                          4: "4th Year",
                        };
                        const year = yearMap[yearInput] || "1st Year";

                        console.log(chalk.bold.blue("Inserting student data..."));

                        const query =
                          "INSERT INTO students (first_name, last_name, age, gender, course, year_level) VALUES (?, ?, ?, ?, ?, ?)";
                        db.query(
                          query,
                          [name, lastName, age, gender, course, year],
                          (err, result) => {
                            if (err) {
                              console.error(
                                chalk.bold.red("Error inserting student:"),
                                err.message
                              );
                            } else {
                              console.log(
                                chalk.bold.green(
                                  "✅ Student added successfully!"
                                )
                              );
                            }
                            rl.close();
                            db.end();
                            console.clear();
                          }
                        );
                      }
                    );
                  });
                }
              );
            });
          });
        });
      } else if (choice === "2") {
        console.clear();
        console.log(chalk.bold.blue("Fetching all students..."));
        const query = "SELECT * FROM students";
        db.query(query, (err, results) => {
          if (err) {
            console.error(
              chalk.bold.red("Error fetching students:"),
              err.message
            );
          } else {
            console.log(chalk.bold.green("All students:"));
            console.table(results);
          }
          rl.close();
          db.end();
          console.clear();
        });

      } else if (choice === "3") {
        // Update logic
      } else if (choice === "4") {
        // Delete logic
      } else if (choice === "5") {
        console.log("Exiting the system. Goodbye!");
        rl.close();
        db.end();
      } else {
        console.log("Invalid choice. Please try again.");
      }
    }
  );
});
