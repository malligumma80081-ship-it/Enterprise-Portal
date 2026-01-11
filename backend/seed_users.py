"""
Seed script to create a test user in the database
"""
import asyncio
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.session import engine, AsyncSessionLocal
from app.models.user import User
from app.core import security
from app.core.config import settings

async def create_test_user():
    """Create a test user if it doesn't exist"""
    async with AsyncSessionLocal() as db:
        from sqlalchemy.future import select
        
        # Check if user exists
        result = await db.execute(select(User).where(User.email == "user@example.com"))
        existing_user = result.scalars().first()
        
        if existing_user:
            print("✅ Test user already exists: user@example.com")
            return
        
        # Create test user
        test_user = User(
            email="user@example.com",
            hashed_password=security.get_password_hash("securepassword123"),
            full_name="Test User",
            is_active=True,
            is_superuser=False,
            role="user"
        )
        
        db.add(test_user)
        await db.commit()
        await db.refresh(test_user)
        
        print("✅ Created test user:")
        print(f"   Email: user@example.com")
        print(f"   Password: securepassword123")
        print(f"   ID: {test_user.id}")

async def create_manager_user():
    """Create a manager user if it doesn't exist"""
    async with AsyncSessionLocal() as db:
        from sqlalchemy.future import select
        
        # Check if user exists
        result = await db.execute(select(User).where(User.email == "manager@gmail.com"))
        existing_user = result.scalars().first()
        
        if existing_user:
            print("✅ Manager user already exists: manager@gmail.com")
            return
        
        # Create manager user
        manager_user = User(
            email="manager@gmail.com",
            hashed_password=security.get_password_hash("manager123"),
            full_name="Manager User",
            is_active=True,
            is_superuser=False,
            role="manager"
        )
        
        db.add(manager_user)
        await db.commit()
        await db.refresh(manager_user)
        
        print("✅ Created manager user:")
        print(f"   Email: manager@gmail.com")
        print(f"   Password: manager123")
        print(f"   ID: {manager_user.id}")

async def create_admin_user():
    """Create an admin user if it doesn't exist"""
    async with AsyncSessionLocal() as db:
        from sqlalchemy.future import select
        
        # Check if user exists
        result = await db.execute(select(User).where(User.email == "admin@enterprise.com"))
        existing_user = result.scalars().first()
        
        if existing_user:
            print("✅ Admin user already exists: admin@enterprise.com")
            return
        
        # Create admin user
        admin_user = User(
            email="admin@enterprise.com",
            hashed_password=security.get_password_hash("admin123"),
            full_name="Admin User",
            is_active=True,
            is_superuser=True,
            role="admin"
        )
        
        db.add(admin_user)
        await db.commit()
        await db.refresh(admin_user)
        
        print("✅ Created admin user:")
        print(f"   Email: admin@enterprise.com")
        print(f"   Password: admin123")
        print(f"   ID: {admin_user.id}")

async def main():
    print("🌱 Seeding database with test users...")
    print("-" * 50)
    
    # Create tables if they don't exist
    from app.db.base import Base
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    
    print("✅ Database tables created/verified")
    print("-" * 50)
    
    # Create test users
    await create_test_user()
    await create_manager_user()
    await create_admin_user()
    
    print("-" * 50)
    print("🎉 Database seeding complete!")
    print("\nYou can now login with:")
    print("  • user@example.com / securepassword123")
    print("  • manager@gmail.com / manager123")
    print("  • admin@enterprise.com / admin123")

if __name__ == "__main__":
    asyncio.run(main())
