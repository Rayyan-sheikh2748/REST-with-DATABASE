-- use db_company;
-- select * from profesors ;
-- use db_company;

-- create table games ( 
--     id int primary key,
--     name varchar(40),
--     genre int not null,
--     release_date date,
--     price int default 1500

-- );

-- insert into games (id, name, genre, release_date, price) values 
-- (1, 'The Witcher 3', 1, '2015-05-19', 2000),
-- (2, 'Cyberpunk 2077', 2, '2020-12-10', 2500),
-- (3, 'Minecraft', 3, '2011-11-18', 1500);

-- select * from games;

-- create table users (
--     user_id varchar(50) primary key,
--     username varchar(50) not null,
--     email varchar(100) not null,
--     password varchar(100) not null
-- );
use db_company;
select * from users;
-- insert into users (user_id, username, email, password) values 
-- ('1', 'john_doe', 'john@example.com', 'password123');

