using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using SampleApp.API.Entities;

namespace SampleApp.API.Data
{
    public class SampleAppContext : DbContext
    {
        public DbSet<User> Users { get; set; }
        public DbSet<Relation> Relations { get; set; }

        public SampleAppContext()
        {
            Database.EnsureCreated();
        }

        public SampleAppContext(DbContextOptions<SampleAppContext> opt)
            : base(opt) { }

        protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        {
            optionsBuilder.UseNpgsql(
                "Host=192.168.4.90;Port=5432;Database=06ip215;Username=06ip215;Password=06ip215"
            );
        }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Relation>(entity =>
            {
                entity.HasKey(e => e.Id);

                // Внешний ключ для Followed (пользователь, на которого подписываются)
                entity
                    .HasOne(e => e.Followed)
                    .WithMany(u => u.FollowerRelations)
                    .HasForeignKey(e => e.FollowedId)
                    .OnDelete(DeleteBehavior.Restrict);

                // Внешний ключ для Follower (пользователь, который подписывается)
                entity
                    .HasOne(e => e.Follower)
                    .WithMany(u => u.FollowedRelations)
                    .HasForeignKey(e => e.FollowerId)
                    .OnDelete(DeleteBehavior.Restrict);

                entity.HasIndex(e => new { e.FollowerId, e.FollowedId }).IsUnique();

                //Check constraint
                entity.ToTable(t =>
                    t.HasCheckConstraint(
                        "CK_Relation_SelfFollow",
                        "\"FollowedId\" != \"FollowerId\""
                    )
                );

                // entity.HasCheckConstraint("CK_Relation_SelfFollow", "FollowedId != FollowerId");

                entity.HasIndex(e => e.FollowerId);
                entity.HasIndex(e => e.FollowedId);
            });
        }
    }
}
