/* Create a database for your college.
Create a table named Teacher to store (id, name, subject, salary)
insert following data in the table:
23, "ajay", "math", 50,000
47, "bharat", "english", 60,000
18, "chatan", "chemistry", 45,000
9, "divya", "physics", 75,000 */

CREATE DATABASE IF NOT EXISTS college;

USE college;

CREATE TABLE teacher (
id INT,
name VARCHAR(30) NOT NULL,
subject VARCHAR(50) NOT NULL,
salary INT DEFAULT 0,
PRIMARY KEY (id)
);

INSERT into teacher (
id, name, subject, salary)
VALUES
(23, "ajay", "math", 50000),
(47, "bharat", "english", 60000),
(18, "chatan", "chemistry", 45000),
(9, "divya", "physics", 75000);

SELECT * FROM teacher;