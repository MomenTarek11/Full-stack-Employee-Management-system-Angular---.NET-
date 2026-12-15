using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Employee.api.Model
{
    [Table("designationTbl")]
    public class Designation
    {
        [Key]
        public int designationId { get; set; }
        [Required]
        public int depratmentId { get; set; }
        [Required,MaxLength(100)]
        public string designationName { get; set; } = string.Empty;
    }
}
