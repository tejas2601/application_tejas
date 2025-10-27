const { sequelize, Role, User, Enterprise, Employee, Product, Permission } = require('../models');
require('dotenv').config({ path: './config.env' });

const seedData = async () => {
  try {
    console.log('Starting database seeding...');

    // Create roles
    const adminRole = await Role.create({
      name: 'Admin',
      description: 'Full access to all modules',
      isActive: true
    });

    const userRole = await Role.create({
      name: 'User',
      description: 'Limited access based on assigned permissions',
      isActive: true
    });

    const managerRole = await Role.create({
      name: 'Manager',
      description: 'Management level access',
      isActive: true
    });

    // Create permissions for Admin role
    const adminPermissions = [
      { module: 'dashboard', canCreate: true, canRead: true, canUpdate: true, canDelete: true },
      { module: 'users', canCreate: true, canRead: true, canUpdate: true, canDelete: true },
      { module: 'employees', canCreate: true, canRead: true, canUpdate: true, canDelete: true },
      { module: 'products', canCreate: true, canRead: true, canUpdate: true, canDelete: true },
      { module: 'enterprises', canCreate: true, canRead: true, canUpdate: true, canDelete: true },
      { module: 'roles', canCreate: true, canRead: true, canUpdate: true, canDelete: true }
    ];

    for (const permission of adminPermissions) {
      await Permission.create({
        ...permission,
        roleId: adminRole.id
      });
    }

    // Create permissions for User role
    const userPermissions = [
      { module: 'dashboard', canCreate: false, canRead: true, canUpdate: false, canDelete: false },
      { module: 'users', canCreate: false, canRead: true, canUpdate: false, canDelete: false },
      { module: 'employees', canCreate: false, canRead: true, canUpdate: false, canDelete: false },
      { module: 'products', canCreate: false, canRead: true, canUpdate: false, canDelete: false },
      { module: 'enterprises', canCreate: false, canRead: true, canUpdate: false, canDelete: false },
      { module: 'roles', canCreate: false, canRead: false, canUpdate: false, canDelete: false }
    ];

    for (const permission of userPermissions) {
      await Permission.create({
        ...permission,
        roleId: userRole.id
      });
    }

    // Create permissions for Manager role
    const managerPermissions = [
      { module: 'dashboard', canCreate: false, canRead: true, canUpdate: false, canDelete: false },
      { module: 'users', canCreate: false, canRead: true, canUpdate: true, canDelete: false },
      { module: 'employees', canCreate: true, canRead: true, canUpdate: true, canDelete: true },
      { module: 'products', canCreate: true, canRead: true, canUpdate: true, canDelete: true },
      { module: 'enterprises', canCreate: false, canRead: true, canUpdate: true, canDelete: false },
      { module: 'roles', canCreate: false, canRead: true, canUpdate: false, canDelete: false }
    ];

    for (const permission of managerPermissions) {
      await Permission.create({
        ...permission,
        roleId: managerRole.id
      });
    }

    // Create enterprises
    const enterprise1 = await Enterprise.create({
      name: 'TechCorp Solutions',
      location: 'San Francisco, CA',
      contactInfo: 'Contact: John Smith, Phone: +1-555-0123',
      email: 'contact@techcorp.com',
      phone: '+1-555-0123',
      isActive: true
    });

    const enterprise2 = await Enterprise.create({
      name: 'Global Industries Ltd',
      location: 'New York, NY',
      contactInfo: 'Contact: Jane Doe, Phone: +1-555-0456',
      email: 'info@globalindustries.com',
      phone: '+1-555-0456',
      isActive: true
    });

    // Create users
    const adminUser = await User.create({
      username: 'admin',
      email: 'admin@system.com',
      password: 'admin123',
      firstName: 'System',
      lastName: 'Administrator',
      roleId: adminRole.id,
      enterpriseId: enterprise1.id,
      isActive: true
    });

    const managerUser = await User.create({
      username: 'manager1',
      email: 'manager@techcorp.com',
      password: 'manager123',
      firstName: 'John',
      lastName: 'Manager',
      roleId: managerRole.id,
      enterpriseId: enterprise1.id,
      isActive: true
    });

    const regularUser = await User.create({
      username: 'user1',
      email: 'user@techcorp.com',
      password: 'user123',
      firstName: 'Alice',
      lastName: 'User',
      roleId: userRole.id,
      enterpriseId: enterprise1.id,
      isActive: true
    });

    // Create employees
    const employees = [
      {
        name: 'John Smith',
        department: 'Engineering',
        role: 'Senior Developer',
        salary: 95000.00,
        status: 'active',
        email: 'john.smith@techcorp.com',
        phone: '+1-555-0001',
        hireDate: new Date('2022-01-15'),
        enterpriseId: enterprise1.id
      },
      {
        name: 'Sarah Johnson',
        department: 'Marketing',
        role: 'Marketing Manager',
        salary: 75000.00,
        status: 'active',
        email: 'sarah.johnson@techcorp.com',
        phone: '+1-555-0002',
        hireDate: new Date('2022-03-20'),
        enterpriseId: enterprise1.id
      },
      {
        name: 'Mike Wilson',
        department: 'Sales',
        role: 'Sales Representative',
        salary: 65000.00,
        status: 'active',
        email: 'mike.wilson@globalindustries.com',
        phone: '+1-555-0003',
        hireDate: new Date('2022-05-10'),
        enterpriseId: enterprise2.id
      }
    ];

    for (const employee of employees) {
      await Employee.create(employee);
    }

    // Create products
    const products = [
      {
        name: 'Laptop Pro 15"',
        sku: 'LP-001',
        price: 1299.99,
        category: 'Electronics',
        status: 'active',
        description: 'High-performance laptop for professionals',
        stock: 50,
        enterpriseId: enterprise1.id
      },
      {
        name: 'Wireless Mouse',
        sku: 'WM-002',
        price: 29.99,
        category: 'Accessories',
        status: 'active',
        description: 'Ergonomic wireless mouse',
        stock: 200,
        enterpriseId: enterprise1.id
      },
      {
        name: 'Office Chair',
        sku: 'OC-003',
        price: 299.99,
        category: 'Furniture',
        status: 'active',
        description: 'Comfortable office chair',
        stock: 25,
        enterpriseId: enterprise2.id
      }
    ];

    for (const product of products) {
      await Product.create(product);
    }

    console.log('Database seeding completed successfully!');
    console.log('\nSample users created:');
    console.log('Admin: username=admin, password=admin123');
    console.log('Manager: username=manager1, password=manager123');
    console.log('User: username=user1, password=user123');

  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await sequelize.close();
  }
};

seedData();
