CREATE DATABASE IF NOT EXISTS task_07_social_profile_edit;
USE task_07_social_profile_edit;

CREATE TABLE IF NOT EXISTS users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(180) NOT NULL,
  phone VARCHAR(40) NOT NULL
);

INSERT INTO users (name, email, phone) VALUES
('Hamid Khan', 'hamid@example.com', '+92 300 1234567');
