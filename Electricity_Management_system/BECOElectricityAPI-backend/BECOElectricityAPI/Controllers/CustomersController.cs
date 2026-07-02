using BECOElectricityAPI.Data;
using BECOElectricityAPI.Model;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;

namespace BECOElectricityAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CustomersController : ControllerBase
    {
        private readonly DatabaseHelper _db;

        public CustomersController(DatabaseHelper db)
        {
            _db = db;
        }

        // GET
        [HttpGet]
        public IActionResult GetCustomers()
        {
            List<Customers> customers = new List<Customers>();

            using (SqlConnection con = _db.GetConnection())
            {
                con.Open();

                SqlCommand cmd = new SqlCommand("SELECT * FROM Customers", con);
                SqlDataReader reader = cmd.ExecuteReader();

                while (reader.Read())
                {
                    customers.Add(new Customers
                    {
                        CustomerId = Convert.ToInt32(reader["CustomerID"]),
                        FullName = reader["FullName"].ToString(),
                        Phone = reader["Phone"].ToString(),
                        Address = reader["Address"].ToString(),
                        Email = reader["Email"].ToString()
                    });
                }
            }

            return Ok(customers);
        }

        // GET BY ID
        [HttpGet("{id}")]
        public IActionResult GetCustomer(int id)
        {
            using (SqlConnection con = _db.GetConnection())
            {
                con.Open();

                SqlCommand cmd = new SqlCommand(
                    "SELECT * FROM Customers WHERE CustomerID=@id", con);

                cmd.Parameters.AddWithValue("@id", id);

                SqlDataReader reader = cmd.ExecuteReader();

                if (reader.Read())
                {
                    Customers customer = new Customers
                    {
                        CustomerId = Convert.ToInt32(reader["CustomerID"]),
                        FullName = reader["FullName"].ToString(),
                        Phone = reader["Phone"].ToString(),
                        Address = reader["Address"].ToString(),
                        Email = reader["Email"].ToString()
                    };

                    return Ok(customer);
                }
            }

            return NotFound();
        }

        // POST
        [HttpPost]
        public IActionResult AddCustomer(Customers customer)
        {
            using (SqlConnection con = _db.GetConnection())
            {
                con.Open();

                SqlCommand cmd = new SqlCommand(
                    @"INSERT INTO Customers
                    (FullName, Phone, Address, Email)
                    VALUES
                    (@FullName, @Phone, @Address, @Email)", con);

                cmd.Parameters.AddWithValue("@FullName", customer.FullName);
                cmd.Parameters.AddWithValue("@Phone", customer.Phone);
                cmd.Parameters.AddWithValue("@Address", customer.Address);
                cmd.Parameters.AddWithValue("@Email", customer.Email);

                cmd.ExecuteNonQuery();
            }

            return Ok("Customer Added Successfully");
        }

        // PUT
        [HttpPut("{id}")]
        public IActionResult UpdateCustomer(int id, Customers customer)
        {
            using (SqlConnection con = _db.GetConnection())
            {
                con.Open();

                SqlCommand cmd = new SqlCommand(
                    @"UPDATE Customers
                    SET FullName=@FullName,
                        Phone=@Phone,
                        Address=@Address,
                        Email=@Email
                    WHERE CustomerID=@CustomerID", con);

                cmd.Parameters.AddWithValue("@CustomerID", id);
                cmd.Parameters.AddWithValue("@FullName", customer.FullName);
                cmd.Parameters.AddWithValue("@Phone", customer.Phone);
                cmd.Parameters.AddWithValue("@Address", customer.Address);
                cmd.Parameters.AddWithValue("@Email", customer.Email);

                cmd.ExecuteNonQuery();
            }

            return Ok("Customer Updated Successfully");
        }

        // DELETE
        [HttpDelete("{id}")]
        public IActionResult DeleteCustomer(int id)
        {
            using (SqlConnection con = _db.GetConnection())
            {
                con.Open();

                SqlCommand cmd = new SqlCommand(
                    "DELETE FROM Customers WHERE CustomerID=@id", con);

                cmd.Parameters.AddWithValue("@id", id);

                cmd.ExecuteNonQuery();
            }

            return Ok("Customer Deleted Successfully");
        }
    }
}
