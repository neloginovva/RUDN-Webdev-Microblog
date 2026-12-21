INSERT INTO users (email, display_name) VALUES
('anna@example.com', 'Анна'), ('boris@example.com', 'Борис'), ('maria@example.com', 'Мария');
INSERT INTO posts (title, body, author_id) VALUES
('Первый пост', 'Привет, микроблог!', 1),
('Express', 'Мой опыт создания REST API.', 2),
('PostgreSQL', 'Работа с базой данных.', 3),
('TypeScript', 'Проверка типов.', 1),
('Новости', 'Сегодня отличный день.', 2);
INSERT INTO comments (post_id, body, author_id) VALUES
(1, 'Добро пожаловать!', 2),
(1, 'Отличный пост!', 3),
(2, 'Спасибо за пример.', 1),
(3, 'Очень интересно.', 2),
(4, 'Жду продолжения.', 3);
