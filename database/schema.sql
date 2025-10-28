CREATE DATABASE IF NOT EXISTS gestao_escolar;
USE gestao_escolar;

CREATE TABLE alunos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100),
  data_nascimento DATE,
  sexo ENUM('masculino', 'feminino', 'nao_binario', 'outros'),
  curso VARCHAR(100),
  turma VARCHAR(50)
);

CREATE TABLE professores (
  id INT AUTO_INCREMENT PRIMARY KEY,
  codigo VARCHAR(20),
  nome VARCHAR(100),
  data_nascimento DATE,
  sexo ENUM('masculino', 'feminino', 'nao_binario', 'outros'),
  turma VARCHAR(50),
  curso VARCHAR(100)
);

CREATE TABLE cursos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  codigo VARCHAR(20),
  nome VARCHAR(100),
  data_criacao DATE,
  professor_responsavel VARCHAR(100)
);

CREATE TABLE funcionarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100),
  data_nascimento DATE,
  sexo ENUM('masculino', 'feminino', 'nao_binario', 'outros'),
  cargo VARCHAR(100)
);

CREATE TABLE responsaveis (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome_pai VARCHAR(100),
  data_nascimento_pai DATE,
  sexo_pai ENUM('masculino', 'feminino', 'nao_binario', 'outros'),
  nome_mae VARCHAR(100),
  data_nascimento_mae DATE,
  sexo_mae ENUM('masculino', 'feminino', 'nao_binario', 'outros'),
  outro_responsavel VARCHAR(100),
  nome_aluno VARCHAR(100),
  data_matricula DATE
);

CREATE TABLE turma (
  id int NOT NULL AUTO_INCREMENT PRIMARY KEY,
  nome_da_turma varchar(100) DEFAULT NULL,
  turno varchar(50) DEFAULT NULL,
  data_criacao date NOT NULL,
  periodo ENUM('manha','tarde','noite') DEFAULT NULL,
  identificacao_da_turma int NOT NULL
);
