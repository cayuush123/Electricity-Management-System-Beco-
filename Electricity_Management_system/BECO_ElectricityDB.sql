CREATE DATABASE BECO_ElectricityDB;
USE BECO_ElectricityDB;
 


 /*Table 2:Customers*/

CREATE TABLE Customers(
CustomerID INT PRIMARY KEY IDENTITY(1,1),
FullName VARCHAR(100),
Phone VARCHAR(20),
Address VARCHAR(200),
Email VARCHAR(100)
);


 /*Table 3:Employees */

 CREATE TABLE Employees(
EmployeeID INT PRIMARY KEY IDENTITY(1,1),
FullName VARCHAR(100),
Position VARCHAR(50),
Phone VARCHAR(20),
Email VARCHAR(100)
);
 
  /*Table 4:Meters */

  CREATE TABLE Meters(
MeterID INT PRIMARY KEY IDENTITY(1,1),
MeterNumber VARCHAR(20),
CustomerID INT,
InstallationDate DATE,
Status VARCHAR(20),
FOREIGN KEY(CustomerID) REFERENCES Customers(CustomerID)
);


  /*Table 5:Bills */

  CREATE TABLE Bills(
BillID INT PRIMARY KEY IDENTITY(1,1),
CustomerID INT,
MeterID INT,
EmployeeID INT,
UnitsConsumed INT,
Amount DECIMAL(10,2),
BillMonth VARCHAR(20),
DueDate DATE,
FOREIGN KEY(CustomerID) REFERENCES Customers(CustomerID),
FOREIGN KEY(MeterID) REFERENCES Meters(MeterID),
FOREIGN KEY(EmployeeID) REFERENCES Employees(EmployeeID)
);
  

   /*Table 5:Payments */

   CREATE TABLE Payments(
PaymentID INT PRIMARY KEY IDENTITY(1,1),
BillID INT,
Amount DECIMAL(10,2),
PaymentDate DATETIME,
PaymentMethod VARCHAR(30),
FOREIGN KEY(BillID) REFERENCES Bills(BillID)
);


 /*INSERT INTO TABLES*/

 INSERT INTO Users (Username, Password, Role)
VALUES
('admin', 'Admin@123', 'Administrator'),
('manager1', 'Manager@123', 'Manager'),
('cashier1', 'Cashier@123', 'Cashier'),
('operator1', 'Operator@123', 'Operator'),
('staff1', 'Staff@123', 'Staff');

 INSERT INTO Customers VALUES ('Ahmed Ali','061234567','Mogadishu','ahmed@gmail.com');
 INSERT INTO Employees VALUES ('Asha Omar','Manager','061111111','asha@gmail.com');
 INSERT INTO Meters VALUES ('M001',1,'2026-01-01','Active');
 INSERT INTO Bills VALUES (3,2,3,250,50.00,'June','2026-06-30');
 INSERT INTO Payments VALUES (1,50.00,GETDATE(),'EVC Plus');


 select * from Customers
 select * from Users

 select * from Payments
 select * from Bills
 select * from  Meters
 select * from Employees