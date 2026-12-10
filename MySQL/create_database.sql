CREATE DATABASE college;

create database if not exists instagram;

use instagram;

CREATE TABLE user (
id INT,
name VARCHAR(30),
email VARCHAR(50),
followers INT,
following INT
);
