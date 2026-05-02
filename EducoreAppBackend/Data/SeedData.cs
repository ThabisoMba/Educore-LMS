using EducoreFullStack.Models.Entities;
using Microsoft.AspNetCore.Identity;

namespace EducoreFullStack.Data
{
    public static class SeedData
    {
        public static async Task SeedRolesAndAdminAsync(RoleManager<IdentityRole>roleManager,UserManager<ApplicationUser>userManager)
        {
            string[] roles = { "Admin", "Lecturer", "Student" };
            foreach (var r in roles)
                if (!await roleManager.RoleExistsAsync(r))
                    await roleManager.CreateAsync(new IdentityRole(r));

            var adminEmail = "admin@educore.local";
            var admin = await userManager.FindByEmailAsync(adminEmail);
            if (admin == null)
            {
                admin = new ApplicationUser { UserName = adminEmail, Email = adminEmail, FullName = "System Admin", EmailConfirmed = true };
                await userManager.CreateAsync(admin, "Admin#123");
                await userManager.AddToRoleAsync(admin, "Admin");
            }

            var lecturerEmail = "thabiso.Mbang@mandela.ac.za";
            var lecturer = await userManager.FindByEmailAsync(lecturerEmail);
            if (lecturer == null)
            {
                lecturer = new ApplicationUser
                {
                    UserName = lecturerEmail,
                    Email = lecturerEmail,
                    FullName = "Thabiso Mbang",
                    EmailConfirmed = true
                };
                await userManager.CreateAsync(lecturer, "Lecturer#123");
                await userManager.AddToRoleAsync(lecturer, "Lecturer");
            }

            // 4️⃣ Seed Student
            var studentEmail = "s2289387483@mandela.ac.za";
            var student = await userManager.FindByEmailAsync(studentEmail);
            if (student == null)
            {
                student = new ApplicationUser
                {
                    UserName = studentEmail,
                    Email = studentEmail,
                    FullName = "Student Name",
                    EmailConfirmed = true
                };
                await userManager.CreateAsync(student, "Student#123");
                await userManager.AddToRoleAsync(student, "Student");
            }
        }
    }
}
    

