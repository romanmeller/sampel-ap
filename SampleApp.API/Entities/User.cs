using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace SampleApp.API.Entities;

public class User : Base
{
    public string Name { get; set; } = string.Empty;
    public required string Login { get; set; } = string.Empty;
    public byte[] PasswordHash { get; set; } = Array.Empty<byte>();
    public byte[] PasswordSalt { get; set; } = Array.Empty<byte>();
    public string Token { get; set; } = string.Empty;
    public IEnumerable<Relation>? FollowedRelations { get; set; } // кого я подписал
    public IEnumerable<Relation>? FollowerRelations { get; set; } // кто подписался на меня
}
