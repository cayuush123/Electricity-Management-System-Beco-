using BECOElectricityAPI.Data;
using BECOElectricityAPI.Model;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;

namespace BECOElectricityAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class EmployeesController : ControllerBase
    {
        private readonly DatabaseHelper _db;

        public EmployeesController(DatabaseHelper db)
        {
            _db = db;
        }

        // GET ALL
        [HttpGet]
        public IActionResult GetEmployees()
        {
            List<Employees> employees = new List<Employees>();

            using (SqlConnection con = _db.GetConnection())
            {
                con.Open();

                SqlCommand cmd = new SqlCommand("SELECT * FROM Employees", con);
                SqlDataReader reader = cmd.ExecuteReader();

                while (reader.Read())
                {
                    employees.Add(new Employees
                    {
                        EmployeeId = Convert.ToInt32(reader["EmployeeID"]),
                        FullName = reader["FullName"].ToString(),
                        Position = reader["Position"].ToString(),
                        Phone = reader["Phone"].ToString(),
                        Email = reader["Email"].ToString()
                    });
                }
            }

            return Ok(employees);
        }

        // GET BY ID
        [HttpGet("{id}")]
        public IActionResult GetEmployee(int id)
        {
            using (SqlConnection con = _db.GetConnection())
            {
                con.Open();

                SqlCommand cmd = new SqlCommand(
                    "SELECT * FROM Employees WHERE EmployeeID=@id", con);

                cmd.Parameters.AddWithValue("@id", id);

                SqlDataReader reader = cmd.ExecuteReader();

                if (reader.Read())
                {
                    Employees employee = new Employees
                    {
                        EmployeeId = Convert.ToInt32(reader["EmployeeID"]),
                        FullName = reader["FullName"].ToString(),
                        Position = reader["Position"].ToString(),
                        Phone = reader["Phone"].ToString(),
                        Email = reader["Email"].ToString()
                    };

                    return Ok(employee);
                }
            }

            return NotFound();
        }

        // POST
        [HttpPost]
        public IActionResult AddEmployee(Employees employee)
        {
            using (SqlConnection con = _db.GetConnection())
            {
                con.Open();

                SqlCommand cmd = new SqlCommand(
                    @"INSERT INTO Employees
                    (FullName, Position, Phone, Email)
                    VALUES
                    (@FullName, @Position, @Phone, @Email)", con);

                cmd.Parameters.AddWithValue("@FullName", employee.FullName);
                cmd.Parameters.AddWithValue("@Position", employee.Position);
                cmd.Parameters.AddWithValue("@Phone", employee.Phone);
                cmd.Parameters.AddWithValue("@Email", employee.Email);

                cmd.ExecuteNonQuery();
            }

            return Ok("Employee Added Successfully");
        }

        // PUT
        [HttpPut("{id}")]
        public IActionResult UpdateEmployee(int id, Employees employee)
        {
            using (SqlConnection con = _db.GetConnection())
            {
                con.Open();

                SqlCommand cmd = new SqlCommand(
                    @"UPDATE Employees
                      SET FullName=@FullName,
                          Position=@Position,
                          Phone=@Phone,
                          Email=@Email
                      WHERE EmployeeID=@EmployeeID", con);

                cmd.Parameters.AddWithValue("@EmployeeID", id);
                cmd.Parameters.AddWithValue("@FullName", employee.FullName);
                cmd.Parameters.AddWithValue("@Position", employee.Position);
                cmd.Parameters.AddWithValue("@Phone", employee.Phone);
                cmd.Parameters.AddWithValue("@Email", employee.Email);

                cmd.ExecuteNonQuery();
            }

            return Ok("Employee Updated Successfully");
        }

        // DELETE
        [HttpDelete("{id}")]
        public IActionResult DeleteEmployee(int id)
        {
            using (SqlConnection con = _db.GetConnection())
            {
                con.Open();

                SqlCommand cmd = new SqlCommand(
                    "DELETE FROM Employees WHERE EmployeeID=@id", con);

                cmd.Parameters.AddWithValue("@id", id);

                cmd.ExecuteNonQuery();
            }

            return Ok("Employee Deleted Successfully");
        }
    }
}
