using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Employee.api.Model
{
    [Table("employeeTbl")]
    public class Employee
    {
        [Key]
        public int employeeId { get; set; }

        [Required, MaxLength(100)]
        public string? name { get; set; }

        [Required, MaxLength(10), MinLength(10)]
        public string? contactNo { get; set; }

        [Required, MaxLength(100)]
        public string? email { get; set; }

        public string? password { get; set; }
        public string? city { get; set; }
        public string? state { get; set; }
        public string? pincode { get; set; }
        public string? altContactNo { get; set; }
        public string? address { get; set; }

        // Foreign Keys
        public int designationId { get; set; }
        public int departmentId { get; set; }

        // Navigation Properties
        [ForeignKey(nameof(designationId))]
        public Designation? designation { get; set; }

        [ForeignKey(nameof(departmentId))]
        public Departement? department { get; set; }

        public DateTime createdDate { get; set; }
        public DateTime modifiedDate { get; set; }
        public string? role { get; set; }
    }
}