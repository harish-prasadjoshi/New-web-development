CREATE DATABASE college;

create database if not exists instagram;

use instagram;

CREATE TABLE user (
id INT,
age INT,
name VARCHAR(30) NOT NULL,
email VARCHAR(50) UNIQUE,
followers INT DEFAULT 0,
following INT,
CONSTRAINT CHECK ( age >= 13),
PRIMARY KEY (id)
);


CREATE TABLE post (
id INT PRIMARY KEY,
content VARCHAR(100),
user_id INT,
FOREIGN KEY (user_id) REFERENCES user(id)
);

INSERT into user
(id, age, name, email, followers, following)
VALUES
(1, 14, "adam", "adam@yahoo.in", 123, 145),
(2, 15, "bob", "bob123@gmail.com", 200, 200),
(3, 16, "casey", "casey@email.com", 300, 306),
(4, 17, "donald", "donald@gmail.com", 200, 105);

SELECT id, name, email FROM user;
SELECT * FROM user;
SELECT DISTINCT age FROM user;

INSERT into post 
(id, content, user_id)
VALUES
(1, "Hello World", 3),
(2, "I am back!", 4),
(3, "Bye Bye", 1);

SELECT * FROM post;

