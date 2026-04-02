using System;
using System.Collections.Generic;
using System.Data.SqlTypes;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using SampleApp.API.Data;
using SampleApp.API.Entities;
using SampleApp.API.Interfaces;

namespace SampleApp.API.Repositories
{
    public class UsersRepository : IUserRepository
    {
        private readonly SampleAppContext _db;

        public UsersRepository(SampleAppContext db)
        {
            _db = db;
        }

        public User CreateUser(User user)
        {
            try
            {
                _db.Add(user);
                _db.SaveChanges();
                return user;
            }
            catch (Exception ex)
            {
                throw new Exception($"Ошибка при создании пользователя: {ex.Message}");
            }
        }

        public bool DeleteUser(int id)
        {
            var user = FindUserById(id);
            _db.Users.Remove(user);
            _db.SaveChanges();
            return true;
        }

        public User EditUser(User user, int id)
        {
            var existingUser = FindUserById(id);

            // Обновляем только те поля, которые могут быть изменены
            if (!string.IsNullOrEmpty(user.Name))
                existingUser.Name = user.Name;
            if (!string.IsNullOrEmpty(user.Login))
                existingUser.Login = user.Login;

            existingUser.UpdatedAt = DateTime.UtcNow;

            _db.SaveChanges();
            return existingUser;
        }

        public User FindUserById(int id)
        {
            var user = _db.Users.FirstOrDefault(u => u.Id == id);
            if (user == null)
                throw new Exception($"Пользователь с id = {id} не найден");
            return user;
        }

        public User FindUserByLogin(string login)
        {
            var user = _db.Users.FirstOrDefault(u => u.Login == login);
            if (user == null)
                throw new Exception($"Пользователь с логином = {login} не найден");
            return user;
        }

        public List<User> GetUsers()
        {
            return _db.Users.ToList();
        }
    }
}
