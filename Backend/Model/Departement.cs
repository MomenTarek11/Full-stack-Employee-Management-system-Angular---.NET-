using Microsoft.EntityFrameworkCore.Metadata.Internal;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Employee.api.Model
{
    [Table("departmentTbl")]
    public class Departement
    {
        [Key]
        public int departmentId { get; set; }
        [Required,MaxLength(50)]
        public string? departmentName { get; set; }
        public bool isActive { get; set; }
        //public ICollection<Employee>? employees { get; set; }
        //   = new List<Employee>();
    }
}
